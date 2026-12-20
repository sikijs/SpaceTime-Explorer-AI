import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { BETELGEUSE, brightnessRatio, chanceOfSigma, chancePercent, COMPANION, compareWithPublished, distanceToLookThisWideMetres, HAIR_WIDTH_MM, keplerWorking, LIGHT_YEARS_PER_PARSEC, oneInChance, periodAgreementPercent, PLANETS, radiusRangeAU, runBetelgeuseCompanion, separationMismatchPercent, SOLAR_RADII_PER_AU, widthAU, guessSigma, reachRangeAU, DAYS_PER_YEAR, COMPANION_MASS_CLAIMS } from '../physics/betelgeuseCompanion'
import type { Reach, SigmaAnswer } from '../physics/betelgeuseCompanion'
import { WakeArtistsConceptFigure } from './BetelgeuseCompanionFigures'
import { BetelgeuseCompanionFieldGuide } from './BetelgeuseCompanionFieldGuide'
import { ReferencePanel } from './EnergyMomentumExperiment'
import { BetelgeuseCompanionTutor } from './BetelgeuseCompanionTutor'
import { LookForList, ResultsTable } from './WideBinariesExperiment'
import type { LookFor } from './WideBinariesExperiment'
import { EvidenceHookBox } from './EvidenceHookBox'

// Cosmic Horizons, Experiment 12 (docs/experiments/cosmic-horizons/12-betelgeuse-and-its-companion.md).
// Step 8 builds the tutor (BetelgeuseCompanionTutor.tsx) and, in App, the chapter summary.
// Step 7 builds the three controls (the distance, the two masses and the strength of the signal), shown after the run, which add a pink mark to each picture, and Table 4.
// Step 6 builds the five-stage run: Picture 1 fills in at stages 1 and 2, Picture 2 at stage 3 and Picture 3 at stages 4 and 5, each with a guide. The results, the
// controls, the tutor and the chapter summary are later steps.
// Step 5 builds the two predictions (their answer buttons, Run gated on both, and Start over); Run only records the predictions, because the run is a later step.
// Step 4 (the interface skeleton) builds the page's skeleton: the status line, the introduction with its new-word list, its assumptions and its "Want to know more?"
// links, one illustration (how an angle and a distance give a size) with its guide, and the collapsed "Words and formulas" panel. The two predictions, the run, the
// three pictures, the controls, the results and the tutor are later steps. All wording is draft for the owner's line-by-line approval (CLAUDE.md §28.1), written to the
// standard of §29. The introduction does not give the star's size, the period, or the chance of 1.5 sigma (those are what the predictions and the run show, §12). The
// interface only displays numbers from src/physics (CLAUDE.md §9); this step shows none of the results.

const VIEW_WIDTH = 560
const TEXT_COLOR = '#e2e8f0'
const MUTED_COLOR = '#94a3b8'
const STAR_COLOR = '#fb923c' // orange: the star
const YOU_COLOR = '#38bdf8' // sky blue: you, the observer
const ANGLE_COLOR = '#fde047' // yellow: the angle
const SIZE_COLOR = '#4ade80' // green: the star's real size
const DISTANCE_COLOR = '#c084fc' // purple: the distance
const COMPANION_COLOR = '#22d3ee' // cyan: the companion and its orbit
const BAND_COLOR = '#fdba74' // pale orange: the range of sizes the papers allow
const NOISE_COLOR = '#a5b4fc' // lavender: the noise curve
const TAIL_COLOR = '#fde047' // yellow: the tail (the chance of noise alone)
const YOURS_COLOR = '#f472b6' // pink: the learner's own trial settings (the "Now try it yourself" controls)
const GUESS_COLOR = '#ffffff' // white: the learner's guess, and nothing else (CLAUDE.md §14, "Predictions and the Real Results")
const FIVE_SIGMA_COLOR = '#a3e635' // lime: the 5 sigma bar, the usual bar for a discovery
const PLANET_COLORS: Record<string, string> = { Mercury: '#d4d4d8', Venus: '#fcd34d', Earth: '#38bdf8', Mars: '#f87171', Jupiter: '#fdba74' }

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const svgStyle = {
  display: 'block',
  maxWidth: '100%',
  height: 'auto',
  border: '1px solid var(--border-color, #ccc)',
  borderRadius: '8px',
  overflow: 'hidden',
  backgroundColor: '#0b1020',
} as const

const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const

function SvgLines({ x, y, lines, fill, size = 10, bold = false, anchor = 'start' }: { x: number; y: number; lines: string[]; fill: string; size?: number; bold?: boolean; anchor?: 'start' | 'middle' | 'end' }) {
  return (
    <>
      {lines.map((line, i) => (
        <text key={i} x={x} y={y + i * (size + 2)} fill={fill} fontSize={size} fontWeight={bold ? 'bold' : 'normal'} textAnchor={anchor} stroke={fill === '#0b1020' ? 'none' : '#0b1020'} strokeWidth={3} paintOrder="stroke">
          {line}
        </text>
      ))}
    </>
  )
}

// ---- Illustration: how an angle and a distance give a size (not to scale; it shows the idea, not Betelgeuse) ----
function AngleDrawing() {
  const height = 340
  const eyeX = 70
  const eyeY = 190
  const starX = 430
  const radius = 80
  // The two lines run from the eye to the top and bottom edges of the star; the arc between them is the angle.
  const half = Math.atan2(radius, starX - eyeX)
  const arcR = 70
  const ax = eyeX + arcR * Math.cos(half)
  const ay = (sign: number) => eyeY + sign * arcR * Math.sin(half)
  return (
    <svg
      width={VIEW_WIDTH}
      height={height}
      viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
      style={svgStyle}
      role="img"
      aria-label="Illustration, not to scale: an observer on the left looks at a round star on the right. Two yellow lines run from the observer to the top and the bottom edge of the star, and the angle between them is marked. A green bracket beside the star marks its real size across, and a purple arrow underneath marks the distance from the observer to the star"
    >
      <text x={20} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
        Illustration: how an angle and a distance give a size
      </text>

      {/* The star: a round ball seen from far away. */}
      <circle cx={starX} cy={eyeY} r={radius} fill={STAR_COLOR} fillOpacity={0.85} stroke={STAR_COLOR} strokeWidth={2} />
      <SvgLines x={starX} y={eyeY + 4} lines={['a star (a round', 'ball, seen from', 'far away)']} fill="#0b1020" bold anchor="middle" />

      {/* You: the observer. */}
      <circle cx={eyeX - 8} cy={eyeY} r={8} fill={YOU_COLOR} />
      <SvgLines x={eyeX - 8} y={eyeY + 28} lines={['you, looking', 'through a telescope']} fill={YOU_COLOR} bold anchor="middle" />

      {/* The two lines of sight, and the angle between them. */}
      <line x1={eyeX} y1={eyeY} x2={starX} y2={eyeY - radius} stroke={ANGLE_COLOR} strokeWidth={2} />
      <line x1={eyeX} y1={eyeY} x2={starX} y2={eyeY + radius} stroke={ANGLE_COLOR} strokeWidth={2} />
      <path d={`M ${ax} ${ay(-1)} A ${arcR} ${arcR} 0 0 1 ${ax} ${ay(1)}`} fill="none" stroke={ANGLE_COLOR} strokeWidth={3} />
      <SvgLines x={eyeX + 6} y={eyeY - 104} lines={['the angle between the two lines', 'is the star’s “angular size”']} fill={ANGLE_COLOR} bold />
      <line x1={eyeX + 40} y1={eyeY - 76} x2={ax + 2} y2={eyeY - 2} stroke={ANGLE_COLOR} strokeWidth={1} strokeDasharray="2 3" />

      {/* The star's real size across, beside the star. */}
      <line x1={532} y1={eyeY - radius} x2={532} y2={eyeY + radius} stroke={SIZE_COLOR} strokeWidth={2.5} />
      <line x1={526} y1={eyeY - radius} x2={538} y2={eyeY - radius} stroke={SIZE_COLOR} strokeWidth={2.5} />
      <line x1={526} y1={eyeY + radius} x2={538} y2={eyeY + radius} stroke={SIZE_COLOR} strokeWidth={2.5} />
      <SvgLines x={548} y={eyeY - radius - 32} lines={['the star’s real size', 'across (what we want', 'to find out)']} fill={SIZE_COLOR} bold anchor="end" />

      {/* The distance from you to the star. */}
      <line x1={eyeX - 8} y1={304} x2={starX} y2={304} stroke={DISTANCE_COLOR} strokeWidth={2.5} />
      <line x1={eyeX - 8} y1={298} x2={eyeX - 8} y2={310} stroke={DISTANCE_COLOR} strokeWidth={2.5} />
      <line x1={starX} y1={298} x2={starX} y2={310} stroke={DISTANCE_COLOR} strokeWidth={2.5} />
      <SvgLines x={(eyeX + starX) / 2} y={296} lines={['the distance from you to the star']} fill={DISTANCE_COLOR} bold anchor="middle" />

      <SvgLines x={20} y={height - 6} lines={['Not to scale. A real star is so far away that the angle is far too small to draw.']} fill={MUTED_COLOR} />
    </svg>
  )
}

const lookForDrawing: LookFor[] = [
  {
    look: 'the two yellow lines from you to the top and the bottom of the star, and the arc between them.',
    means: 'the arc is the angle the star takes up in your view, its angular size. A bigger star, or a nearer one, takes up a bigger angle.',
    matters: 'an angle is something a telescope can measure, even when the star is far too far away for anyone to measure its size directly. It is the first of the two things we need.',
  },
  {
    look: 'the purple arrow underneath, from you to the star.',
    means: 'the distance to the star. For the same angle, a star twice as far away must be twice as big across.',
    matters: 'an angle alone does not give a size. We also need the distance, and that is harder to measure, so the size is only as sure as the distance is.',
  },
  {
    look: 'the green bracket beside the star.',
    means: 'the star’s real size across, which no telescope can see directly. It is worked out from the angle and the distance.',
    matters: 'this is how astronomers can say how big a star is, and it is why you will be asked, in a moment, to guess how big Betelgeuse is before you are shown.',
  },
]

const REFERENCE_ENTRIES: { term: string; meaning: string }[] = [
  { term: 'Fusion', meaning: 'the way a star makes its energy. Inside a star it is so hot, and the weight pressing in is so great, that the centres of atoms (nuclei) are squeezed together until they stick and make one bigger nucleus. Each joining gives off energy as heat and light. In most of a star’s life, hydrogen nuclei fuse into helium. Later, helium nuclei can fuse into heavier ones, such as carbon, nitrogen and oxygen.' },
  { term: 'Core and shell', meaning: 'the core is a star’s very centre, the hottest, densest part, where fusion starts. A shell is a layer of the star’s material that lies round the core, like the flesh of a peach round its stone. When the core runs out of hydrogen, hydrogen in the shell round it can fuse instead.' },
  { term: 'Red giant', meaning: 'a star that has used up the hydrogen in its core and has swollen to many times its old size. NASA describes how: the core shrinks and heats up, helium starts to fuse there, hydrogen fuses in a shell around it, and the extra heat makes the star’s outer layer of gas puff up. Its surface is cooler than before, so it looks redder. The Sun will become one, NASA says some 6 billion years from now.' },
  { term: 'Red supergiant', meaning: 'the same kind of swelling in a star much heavier than the Sun. It ends up far larger than a red giant. Betelgeuse is one.' },
  { term: 'Companion star', meaning: 'a second star that goes round a first one, the two held together by gravity. The pair orbit their common centre. A companion much smaller than the star it orbits is hard to see in its glare.' },
  { term: 'Angular size, and the milliarcsecond', meaning: 'how much of your view an object takes up, measured as an angle. A circle is 360 degrees; one degree is 60 arcminutes; one arcminute is 60 arcseconds; so one degree is 3,600 arcseconds. A milliarcsecond (mas) is a thousandth of an arcsecond, which is a very small angle indeed: the smallest details telescopes can pick out.' },
  { term: 'Radian', meaning: 'another unit for angles. One radian is about 57.3 degrees. It has a useful property: for a small angle in radians, the size of an object is its distance times the angle (size = angle × distance), as in the worked moment under the illustration.' },
  { term: 'Parsec (pc)', meaning: 'a unit of distance used by astronomers: about 3.26 light-years, or about 206,265 times the Earth’s distance from the Sun. It is defined so that one thousandth of an arcsecond (one milliarcsecond) at one parsec is a size of one thousandth of an astronomical unit.' },
  { term: 'Astronomical unit (AU)', meaning: 'the average distance from the Earth to the Sun, about 150 million kilometres. It is a handy ruler for sizes and distances in the solar system: Mars is about 1.5 AU from the Sun and Jupiter about 5.2.' },
  { term: 'Light-year', meaning: 'the distance light travels in a year, about 9.5 million million kilometres.' },
  { term: 'Solar mass and solar radius', meaning: 'the Sun’s mass and the Sun’s radius, used as rulers for other stars. “17.5 solar masses” means 17.5 times as heavy as the Sun.' },
    { term: 'Noise and background', meaning: 'noise is the random, unwanted wobble in a measurement that has nothing to do with the thing you are trying to measure. Every instrument has some, and it can be made smaller but never removed completely. In a photograph it shows up as grain: tiny random differences in brightness from one spot to the next. The background is the ordinary level of the picture in the places where there is nothing special to find, and the noise is the random wobble around that level. Everyday example: you try to hear a whisper in a room with a fan running. The steady hum of the fan is the background, the random little changes in its sound are the noise, and the whisper is the signal. A whisper louder than the usual changes in the hum is easy to notice; a whisper no louder than those changes might be nothing at all. This is why a faint spot in a picture cannot be trusted just because it is there: the question is always how it compares with the noise around it. The next entry, “Sigma and noise”, gives the ruler for that comparison.' },
  { term: 'Sigma and noise', meaning: 'no measurement is perfectly clean. Take a photograph of a dark, empty patch of sky: it is not perfectly black and smooth. Its brightness wobbles a little from place to place, at random, because of things like the blurring air, the electronics of the detector and stray light. That random wobble is the “noise”, and the ordinary level of the picture in the places where there is nothing to find is the “background”. Think of a radio between stations: the steady hiss is the background noise, and its crackles are the random wobbles. Now suppose a faint spot shows up. Is it a real object, or just one of the random wobbles being bigger than usual? To judge, we need a ruler for “how big is a typical wobble?”. That ruler is sigma, the size of a typical wobble, which we call a “give-or-take”. A worked example, in made-up units: if a typical wobble in the picture is 10 units, a spot 15 units above the average background is 15 ÷ 10 = 1.5 give-or-takes bright, which is 1.5 sigma. A spot 50 units above it would be 5 sigma. The bigger the number of sigma, the more rarely noise alone makes a spot that strong, and so the less likely it is that the spot is only noise. (Noise makes small wobbles often and big ones very seldom, as in Picture 3’s curve.) In many sciences, 5 sigma is the usual bar for calling something a discovery. See also Experiment 1 of this group.' },
  { term: 'Speckle imaging', meaning: 'a way to take sharper pictures from the ground. The air blurs a star’s image and keeps changing, so the team takes many thousands of extremely short exposures, each too quick to be blurred, and combines them with careful processing.' },
  { term: 'Elongation', meaning: 'how far apart two objects look in the sky. A companion’s “greatest elongation” is the moment in its orbit when it looks farthest from the star it orbits, which makes it the easiest time to see.' },
  { term: 'Orbital period', meaning: 'the time an object takes to go once round its orbit.' },
  { term: 'Kepler’s third law', meaning: 'the rule that links an orbit’s size, its period and the masses of the two bodies: the farther apart they are, the longer the orbit takes; the heavier they are, the shorter. The experiment shows it with numbers after the run.' },
]


// ---- Number formats (every value comes from the physics module) ----
const millionsText = (value: number) => `${(value / 1e6).toFixed(2)} million`
// A small number in the form 2.87 × 10⁻⁷.
const SUPERSCRIPT: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
function sciTextShort(value: number): string {
  const [mantissa, exponent] = value.toExponential(2).split('e')
  return `${mantissa} × 10${String(Number(exponent)).split('').map((c) => SUPERSCRIPT[c]).join('')}`
}

// ---- The run: five named stages. The timer only paces the display; no number depends on it (CLAUDE.md §11). ----
const STAGE_MS = 2600
const LAST_STAGE = 5
const STAGE_NAMES = ['', 'Betelgeuse in the Solar System', 'How sure is the size?', 'The companion’s orbit', 'How strong is the hint?', 'Predicted in advance']

// The learner's guess, drawn as a white box labelled "YOUR GUESS" joined by a line to the mark it is about. It shows the guess only: nothing says right or wrong (CLAUDE.md §12, §13).
const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1)
function GuessBox({ x, y, width, answer, fromX, fromY, toX, toY }: { x: number; y: number; width: number; answer: string; fromX: number; fromY: number; toX: number; toY: number }) {
  return (
    <g>
      <line x1={fromX} y1={fromY} x2={toX} y2={toY} stroke={GUESS_COLOR} strokeWidth={1.5} />
      <rect x={x} y={y} width={width} height={34} rx={4} fill="#0b1020" stroke={GUESS_COLOR} strokeWidth={2.5} />
      <text x={x + width / 2} y={y + 14} fill={GUESS_COLOR} fontSize="11" fontWeight="bold" textAnchor="middle">
        YOUR GUESS
      </text>
      <text x={x + width / 2} y={y + 27} fill={GUESS_COLOR} fontSize="9" fontWeight="bold" textAnchor="middle">
        {answer}
      </text>
    </g>
  )
}

// The learner's own choices after the run (every value comes from the physics module).
interface Yours {
  distancePc: number
  radiusAU: number
  radiusSolarRadii: number
  betelgeuseMass: number
  companionMass: number
  periodYears: number
  periodDays: number
  ratio: number
  sigma: number
  oneIn: number
}

// ---- Picture 1: Betelgeuse next to the Solar System (drawn to scale). Stage 1: the star and the orbits; stage 2: the range the papers allow ----
const P1_PX_PER_AU = 40
const P1_X = 280
const P1_Y = 284

function PictureOne({ stage, yours, guessReach }: { stage: number; yours: Yours | null; guessReach: Reach | null }) {
  const height = 546
  const result = runBetelgeuseCompanion()
  const range = radiusRangeAU()
  const px = (au: number) => au * P1_PX_PER_AU
  const labelY = [192, 218, 244, 270] // the left-hand labels of Mercury, Venus, Earth and Mars
  const inner = PLANETS.slice(0, 4)
  // The learner's guess is a range of radius, so it is drawn as a zone between two circles (open-ended for "past Jupiter"), from stage 1 when the real disc appears.
  const guessRange = guessReach ? reachRangeAU(guessReach) : null
  const guessOuter = guessRange ? (guessRange.maxAU === null ? 420 : px(guessRange.maxAU)) : 0
  const guessInner = guessRange ? px(guessRange.minAU) : 0
  const guessMid = guessRange ? (guessRange.maxAU === null ? guessInner + 22 : (guessInner + guessOuter) / 2) : 0
  const guessAnchor = { x: P1_X + guessMid * Math.cos(Math.PI * (50 / 180)), y: P1_Y - guessMid * Math.sin(Math.PI * (50 / 180)) }
  const zonePath = (outer: number, inner: number) =>
    `M ${P1_X - outer} ${P1_Y} a ${outer} ${outer} 0 1 0 ${2 * outer} 0 a ${outer} ${outer} 0 1 0 ${-2 * outer} 0 Z` +
    (inner > 0 ? ` M ${P1_X - inner} ${P1_Y} a ${inner} ${inner} 0 1 0 ${2 * inner} 0 a ${inner} ${inner} 0 1 0 ${-2 * inner} 0 Z` : '')
  return (
    <svg
      width={VIEW_WIDTH}
      height={height}
      viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
      style={svgStyle}
      role="img"
      aria-label={`Picture 1, to scale: the Sun at the centre with the orbits of Mercury, Venus, Earth, Mars and Jupiter as circles round it. A large orange disc, Betelgeuse's surface if its centre were at the Sun, covers the orbits of Mercury, Venus, Earth and Mars and stops short of Jupiter's orbit. Its radius is ${result.radiusAU.toFixed(2)} astronomical units${stage >= 2 ? `, and a paler band marks the range of radius the papers allow, ${range.min.toFixed(1)} to ${range.max.toFixed(1)} astronomical units, which also stops short of Jupiter's orbit` : ''}${yours ? `. A white outline shows the radius for the learner's chosen distance of ${yours.distancePc} parsecs, ${yours.radiusAU.toFixed(2)} astronomical units` : ''}${guessReach ? ` A white dashed zone labelled YOUR GUESS shows your guess, ${lowerFirst(REACH_CHOICES.find((c) => c.value === guessReach)?.label ?? guessReach)}.` : ''}`}
    >
      <text x={20} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
        Picture 1: Betelgeuse next to the Solar System
      </text>
      <SvgLines x={20} y={38} lines={['If Betelgeuse took the Sun’s place, seen from above, to scale']} fill={MUTED_COLOR} />

      {/* Stage 2: the range of radius the papers allow, as a paler band (drawn first, under the star). */}
      {stage >= 2 && (
        <g>
          <circle cx={P1_X} cy={P1_Y} r={px(range.max)} fill={BAND_COLOR} fillOpacity={0.22} stroke={BAND_COLOR} strokeWidth={1.2} strokeDasharray="4 3" />
          <circle cx={P1_X} cy={P1_Y} r={px(range.min)} fill="#0b1020" fillOpacity={0.0} stroke={BAND_COLOR} strokeWidth={1.2} strokeDasharray="4 3" />
          <SvgLines x={P1_X} y={P1_Y + px(range.max) + 14} lines={['the paler band: the range of radius', `the papers allow (${range.min.toFixed(1)} to ${range.max.toFixed(1)} AU)`]} fill={BAND_COLOR} bold anchor="middle" size={9} />
        </g>
      )}

      {/* Stage 1: Betelgeuse's surface, a large orange disc centred on the Sun. */}
      {stage >= 1 && (
        <g>
          <circle cx={P1_X} cy={P1_Y} r={px(result.radiusAU)} fill={STAR_COLOR} fillOpacity={0.55} stroke={STAR_COLOR} strokeWidth={2.5} />
          <line x1={P1_X} y1={P1_Y} x2={P1_X + px(result.radiusAU)} y2={P1_Y} stroke={TEXT_COLOR} strokeWidth={1.5} />
          <SvgLines x={P1_X + 70} y={P1_Y - 8} lines={[`radius ${result.radiusAU.toFixed(2)} AU`, `(${Math.round(result.radiusSolarRadii)} solar radii)`]} fill={TEXT_COLOR} bold anchor="start" size={10} />
          <SvgLines x={P1_X} y={P1_Y + px(result.radiusAU) - 34} lines={['Betelgeuse’s surface, if its', 'centre were where the Sun is']} fill={TEXT_COLOR} bold anchor="middle" size={10} />
        </g>
      )}

      {/* The learner's guess (Prediction 1): a white zone between the circles that bound the range they chose. Drawn with the real disc, from stage 1. */}
      {guessRange && stage >= 1 && (
        <g>
          <path d={zonePath(guessOuter, guessInner)} fill={GUESS_COLOR} fillOpacity={0.12} fillRule="evenodd" stroke="none" />
          {guessInner > 0 && <circle cx={P1_X} cy={P1_Y} r={guessInner} fill="none" stroke={GUESS_COLOR} strokeWidth={2.5} strokeDasharray="7 4" />}
          {guessRange.maxAU !== null && <circle cx={P1_X} cy={P1_Y} r={guessOuter} fill="none" stroke={GUESS_COLOR} strokeWidth={2.5} strokeDasharray="7 4" />}
        </g>
      )}

      {/* The learner's own distance: a pink outline of the radius at that distance. */}
      {yours && (
        <g>
          <circle cx={P1_X} cy={P1_Y} r={px(yours.radiusAU)} fill="none" stroke={YOURS_COLOR} strokeWidth={2.5} strokeDasharray="7 4" />
          <SvgLines x={P1_X} y={P1_Y - px(yours.radiusAU) + 20} lines={[`your distance: ${yours.distancePc} parsecs,`, `radius ${yours.radiusAU.toFixed(2)} AU`]} fill={YOURS_COLOR} bold anchor="middle" size={10} />
        </g>
      )}

      {/* The five orbits (rings), and the planets on them. */}
      {PLANETS.map((planet) => (
        <circle key={planet.name} cx={P1_X} cy={P1_Y} r={px(planet.orbitAU)} fill="none" stroke={PLANET_COLORS[planet.name]} strokeWidth={1.2} strokeDasharray={planet.name === 'Jupiter' ? '' : '3 3'} />
      ))}
      <SvgLines x={P1_X} y={P1_Y - px(PLANETS[4].orbitAU) - 6} lines={[`Jupiter’s orbit (${PLANETS[4].orbitAU} AU)`]} fill={PLANET_COLORS.Jupiter} bold anchor="middle" />
      {inner.map((planet, i) => {
        const dotX = P1_X - px(planet.orbitAU)
        return (
          <g key={planet.name}>
            <circle cx={dotX} cy={P1_Y} r={3.5} fill={PLANET_COLORS[planet.name]} stroke="#0b1020" strokeWidth={1} />
            <line x1={118} y1={labelY[i] - 4} x2={dotX} y2={P1_Y} stroke={PLANET_COLORS[planet.name]} strokeWidth={0.8} />
            <SvgLines x={116} y={labelY[i]} lines={[`${planet.name} (${planet.orbitAU} AU)`]} fill={PLANET_COLORS[planet.name]} bold anchor="end" size={10} />
          </g>
        )
      })}
      <circle cx={P1_X + px(PLANETS[4].orbitAU)} cy={P1_Y} r={4} fill={PLANET_COLORS.Jupiter} stroke="#0b1020" strokeWidth={1} />
      <SvgLines x={P1_X + px(PLANETS[4].orbitAU) + 7} y={P1_Y + 4} lines={['Jupiter']} fill={PLANET_COLORS.Jupiter} bold anchor="start" size={10} />

      {/* The Sun, at the centre, drawn larger than it is. */}
      <circle cx={P1_X} cy={P1_Y} r={3} fill="#fbbf24" />
      <SvgLines x={P1_X + 6} y={P1_Y + 14} lines={['Sun']} fill="#fbbf24" bold anchor="start" size={10} />

      {/* The box for the guess, joined to the zone by a line. */}
      {guessRange && guessReach && stage >= 1 && (
        <GuessBox x={352} y={46} width={194} answer={lowerFirst(REACH_CHOICES.find((c) => c.value === guessReach)?.label ?? guessReach)} fromX={449} fromY={80} toX={guessAnchor.x} toY={guessAnchor.y} />
      )}

      {/* The scale bar. */}
      <line x1={20} y1={height - 24} x2={20 + P1_PX_PER_AU} y2={height - 24} stroke={TEXT_COLOR} strokeWidth={2} />
      <SvgLines x={20 + P1_PX_PER_AU + 8} y={height - 20} lines={['= 1 AU, the Earth’s distance from the Sun (about 150 million km)']} fill={MUTED_COLOR} />
    </svg>
  )
}

// ---- Picture 2: the companion's orbit (drawn to scale, seen from above for clarity) ----
const P2_PX_PER_AU = 21
const P2_X = 280
const P2_Y = 300

function PictureTwo({ yours }: { yours: Yours | null }) {
  const height = 566
  const result = runBetelgeuseCompanion()
  const px = (au: number) => au * P2_PX_PER_AU
  const orbit = px(result.modelSeparationAU)
  const disc = px(result.radiusAU)
  return (
    <svg
      width={VIEW_WIDTH}
      height={height}
      viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
      style={svgStyle}
      role="img"
      aria-label={`Picture 2, to scale, seen from above: Betelgeuse as an orange disc at the centre, a cyan circle round it for the companion's orbit, ${result.modelSeparationAU.toFixed(1)} astronomical units in radius, which is ${result.separationInBetelgeuseRadii.toFixed(1)} times the star's radius, and a dashed grey circle for Jupiter's orbit for comparison. The companion is marked at four places: behind the star, in front of it, and at its two farthest points to the sides, on 6 December 2024 and on 26 November 2027. An arrow at the bottom shows the direction of the Earth${yours ? `. In white, the learner's choice: Betelgeuse ${yours.betelgeuseMass} and the companion ${yours.companionMass} solar masses give an orbit time of ${yours.periodYears.toFixed(2)} years, and at ${yours.distancePc} parsecs the orbit's radius is ${yours.ratio.toFixed(1)} times the star's radius` : ''}`}
    >
      <text x={20} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
        Picture 2: the companion’s orbit
      </text>
      <SvgLines x={20} y={38} lines={['Seen from above, to scale (from the Earth the orbit is seen nearly edge-on)']} fill={MUTED_COLOR} />

      <circle cx={P2_X} cy={P2_Y} r={px(PLANETS[4].orbitAU)} fill="none" stroke={PLANET_COLORS.Jupiter} strokeWidth={1.2} strokeDasharray="4 4" />
      <SvgLines x={P2_X} y={P2_Y + px(PLANETS[4].orbitAU) + 14} lines={[`Jupiter’s orbit, for comparison (${PLANETS[4].orbitAU} AU)`]} fill={PLANET_COLORS.Jupiter} bold anchor="middle" size={9} />

      <circle cx={P2_X} cy={P2_Y} r={disc} fill={STAR_COLOR} fillOpacity={0.6} stroke={STAR_COLOR} strokeWidth={2.5} />
      <SvgLines x={P2_X} y={P2_Y - 4} lines={['Betelgeuse', `(radius ${result.radiusAU.toFixed(2)} AU)`]} fill={TEXT_COLOR} bold anchor="middle" size={10} />

      {yours && <circle cx={P2_X} cy={P2_Y} r={px(yours.radiusAU)} fill="none" stroke={YOURS_COLOR} strokeWidth={2.5} strokeDasharray="7 4" />}

      <circle cx={P2_X} cy={P2_Y} r={orbit} fill="none" stroke={COMPANION_COLOR} strokeWidth={2.5} />
      <SvgLines x={548} y={74} lines={[`the companion’s orbit: radius ${result.modelSeparationAU.toFixed(1)} AU,`, `${result.separationInBetelgeuseRadii.toFixed(1)} times Betelgeuse’s radius`]} fill={COMPANION_COLOR} bold anchor="end" size={10} />
      <line x1={470} y1={98} x2={P2_X + orbit * 0.71} y2={P2_Y - orbit * 0.71} stroke={COMPANION_COLOR} strokeWidth={1} strokeDasharray="2 3" />

      {/* Four places on the orbit. The top is behind the star, the bottom in front, the two sides are the points of greatest elongation. */}
      <circle cx={P2_X} cy={P2_Y - orbit} r={5} fill={COMPANION_COLOR} stroke={TEXT_COLOR} strokeWidth={1} />
      <SvgLines x={P2_X + 12} y={P2_Y - orbit + 36} lines={['behind Betelgeuse:', 'the 2020 pictures,', 'no spot (as predicted)']} fill={TEXT_COLOR} anchor="start" size={9} />
      <circle cx={P2_X} cy={P2_Y + orbit} r={5} fill={COMPANION_COLOR} stroke={TEXT_COLOR} strokeWidth={1} />
      <SvgLines x={P2_X + 12} y={P2_Y + orbit + 18} lines={['in front of Betelgeuse:', 'crossing its face']} fill={TEXT_COLOR} anchor="start" size={9} />
      <circle cx={P2_X + orbit} cy={P2_Y} r={5} fill={COMPANION_COLOR} stroke={TEXT_COLOR} strokeWidth={1} />
      <SvgLines x={P2_X + orbit + 8} y={P2_Y + 20} lines={['greatest', 'elongation,', 'one side:', '6 Dec 2024 (the', '2024 pictures:', 'a faint spot)']} fill={TEXT_COLOR} anchor="start" size={9} />
      <circle cx={P2_X - orbit} cy={P2_Y} r={5} fill={COMPANION_COLOR} stroke={TEXT_COLOR} strokeWidth={1} />
      <SvgLines x={8} y={P2_Y + 20} lines={['greatest', 'elongation,', 'other side:', '26 Nov 2027', '(the next', 'good chance)']} fill={TEXT_COLOR} anchor="start" size={9} />

      {/* The learner's own choices. */}
      {yours && (
        <SvgLines
          x={12}
          y={height - 56}
          lines={[`your choice (pink): Betelgeuse ${yours.betelgeuseMass}`, `and the companion ${yours.companionMass} solar masses`, `time for one orbit: ${yours.periodYears.toFixed(2)} years (${Math.round(yours.periodDays).toLocaleString('en-US')} days)`, `at ${yours.distancePc} parsecs the orbit is ${yours.ratio.toFixed(2)} stellar radii`]}
          fill={YOURS_COLOR}
          bold
          size={9}
        />
      )}

      {/* The direction of the Earth. */}
      <line x1={P2_X} y1={height - 8} x2={P2_X} y2={height - 44} stroke={YOU_COLOR} strokeWidth={2} />
      <path d={`M ${P2_X - 6} ${height - 38} L ${P2_X} ${height - 48} L ${P2_X + 6} ${height - 38}`} fill="none" stroke={YOU_COLOR} strokeWidth={2} />
      <SvgLines x={P2_X + 12} y={height - 24} lines={['toward the Earth (where we look from)']} fill={YOU_COLOR} bold anchor="start" size={10} />

      {/* The period. */}
      <SvgLines
        x={12}
        y={62}
        lines={[`Time for one orbit, from Kepler’s third law`, `(Betelgeuse ${BETELGEUSE.massSolar} and the companion ${COMPANION.massSolar} solar masses):`, `${result.periodYears.toFixed(2)} years = ${Math.round(result.periodDays).toLocaleString('en-US')} days`, `The long cycle that was observed: ${COMPANION.observedPeriodRangeDays[0].toLocaleString('en-US')} to ${COMPANION.observedPeriodRangeDays[1].toLocaleString('en-US')} days, depending on the paper`]}
        fill={TEXT_COLOR}
        bold
        size={10}
      />
    </svg>
  )
}

// ---- Picture 3: how strong is the hint? Stage 4: the noise curve and its tail; stage 5: the five predictions that matched ----
const P3_LEFT = 40
const P3_PX_PER_SIGMA = 480 / 9
const P3_BASE = 232
const P3_PEAK = 150 // the height of the curve's peak
const sigmaToX = (z: number) => P3_LEFT + (z + 3.5) * P3_PX_PER_SIGMA
const bell = (z: number) => Math.exp((-z * z) / 2) / Math.sqrt(2 * Math.PI)
const sigmaToY = (z: number) => P3_BASE - (bell(z) / bell(0)) * P3_PEAK

const FIVE_MATCHES: { name: string; found: string }[] = [
  { name: '1. When it appears', found: 'no spot in the 2020 pictures, when the companion was predicted to be behind Betelgeuse, and a faint spot in December 2024, at its greatest elongation' },
  { name: '2. Separation', found: `${COMPANION.separationMas} milliarcseconds, as predicted` },
  { name: '3. Direction', found: `${COMPANION.positionAngleDegrees}° east of north, as predicted` },
  { name: '4. Brightness', found: `about ${COMPANION.magnitudeDifference} magnitudes fainter than Betelgeuse (about ${Math.round(brightnessRatio(COMPANION.magnitudeDifference))} times fainter), as predicted` },
  { name: '5. Mass', found: 'between 1.4 and 2.0 solar masses, likeliest 1.6, as predicted' },
]

// Breaks a sentence into lines of at most `width` characters, at spaces (for text inside a drawing).
function wrapText(text: string, width: number): string[] {
  const lines: string[] = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line && `${line} ${word}`.length > width) {
      lines.push(line)
      line = word
    } else {
      line = line ? `${line} ${word}` : word
    }
  }
  if (line) lines.push(line)
  return lines
}

function PictureThree({ stage, yours, guessAnswer }: { stage: number; yours: Yours | null; guessAnswer: SigmaAnswer | null }) {
  const height = stage >= 5 ? 566 : 300
  const z = COMPANION.reportedSigma
  const points: string[] = []
  for (let i = 0; i <= 180; i++) {
    const v = -3.5 + (i * 9) / 180
    points.push(`${sigmaToX(v).toFixed(1)},${sigmaToY(v).toFixed(1)}`)
  }
  const tail: string[] = [`${sigmaToX(z).toFixed(1)},${P3_BASE}`]
  for (let i = 0; i <= 80; i++) {
    const v = z + (i * (5.5 - z)) / 80
    tail.push(`${sigmaToX(v).toFixed(1)},${sigmaToY(v).toFixed(1)}`)
  }
  tail.push(`${sigmaToX(5.5).toFixed(1)},${P3_BASE}`)
  return (
    <svg
      width={VIEW_WIDTH}
      height={height}
      viewBox={`0 0 ${VIEW_WIDTH} ${height}`}
      style={svgStyle}
      role="img"
      aria-label={`Picture 3: a bell curve showing how large a spot random noise alone makes, measured in sigma, with the middle most common. The part of the curve beyond ${z} sigma is shaded yellow: noise alone makes a spot at least that strong about 1 time in ${Math.round(oneInChance(z))}. A marker at 5 sigma shows the usual bar for a discovery, about 1 time in ${millionsText(oneInChance(5))}${stage >= 5 ? '. Below the curve, five boxes list the five things the team predicted in advance and found: when the companion appears, its distance from Betelgeuse, its direction, its brightness and its mass' : ''}${guessAnswer && stage >= 4 ? ` A white ring labelled YOUR GUESS marks your guess on the curve, at ${guessSigma(guessAnswer).toFixed(1)} sigma, the spot size whose chance would be ${lowerFirst(SIGMA_CHOICES.find((c) => c.value === guessAnswer)?.label ?? guessAnswer)}.` : ''}`}
    >
      <text x={20} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
        Picture 3: how strong is the hint?
      </text>
      <SvgLines x={20} y={38} lines={['The curve: how big a spot random noise alone would make, with no companion at all']} fill={MUTED_COLOR} />

      {/* Stage 4: the curve (noise alone), the tail beyond the reported spot and the 5 sigma marker. */}
      {stage >= 4 && (
        <g>
          <polygon points={tail.join(' ')} fill={TAIL_COLOR} fillOpacity={0.75} />
          <polyline points={points.join(' ')} fill="none" stroke={NOISE_COLOR} strokeWidth={2.5} />
          <line x1={P3_LEFT} y1={P3_BASE} x2={P3_LEFT + 480} y2={P3_BASE} stroke={MUTED_COLOR} />
          {[-3, -2, -1, 0, 1, 2, 3, 4, 5].map((t) => (
            <g key={t}>
              <line x1={sigmaToX(t)} y1={P3_BASE} x2={sigmaToX(t)} y2={P3_BASE + 5} stroke={MUTED_COLOR} />
              <text x={sigmaToX(t)} y={P3_BASE + 17} fill={MUTED_COLOR} fontSize="10" textAnchor="middle">
                {t < 0 ? `−${-t}` : t}
              </text>
            </g>
          ))}
          <SvgLines x={sigmaToX(1)} y={P3_BASE + 32} lines={['size of the spot, in sigma (give-or-takes above the average noise)']} fill={MUTED_COLOR} anchor="middle" />
          <SvgLines x={sigmaToX(-3.5) + 10} y={78} lines={['noise alone makes spots', 'of all sizes. The middle', '(0) is the most common']} fill={NOISE_COLOR} bold size={10} />
          <line x1={sigmaToX(z)} y1={P3_BASE} x2={sigmaToX(z)} y2={sigmaToY(z) - 28} stroke={TAIL_COLOR} strokeWidth={2} />
          <SvgLines x={sigmaToX(z) + 8} y={92} lines={[`the reported spot: ${z} sigma`, `shaded: the chance that noise alone makes`, `a spot at least this strong, 1 time in ${Math.round(oneInChance(z))}`]} fill={TAIL_COLOR} bold size={10} />
          <line x1={sigmaToX(z) + 6} y1={118} x2={sigmaToX(z) + 14} y2={sigmaToY(z) + 10} stroke={TAIL_COLOR} strokeWidth={1} strokeDasharray="2 3" />
          <line x1={sigmaToX(5)} y1={P3_BASE} x2={sigmaToX(5)} y2={P3_BASE - 36} stroke={FIVE_SIGMA_COLOR} strokeWidth={2} />
          <SvgLines x={548} y={P3_BASE - 66} lines={['5 sigma, the usual bar for a', `discovery: 1 time in ${millionsText(oneInChance(5))}`]} fill={FIVE_SIGMA_COLOR} bold anchor="end" size={10} />
        </g>
      )}

      {/* The learner's guess (Prediction 2): a white ring on the curve at the spot size whose tail would be the chance they chose, with a white box joined to it. Drawn with the reported spot, from stage 4. */}
      {guessAnswer && stage >= 4 && (() => {
        const g = guessSigma(guessAnswer)
        const gx = sigmaToX(g)
        const gy = sigmaToY(g)
        const lineLength = Math.hypot(gx - 166, gy - 127) // the line from the box to the ring stops at the ring's edge (radius 7)
        return (
          <g>
            <line x1={gx} y1={P3_BASE} x2={gx} y2={gy + 8} stroke={GUESS_COLOR} strokeWidth={1.5} strokeDasharray="2 3" />
            <circle cx={gx} cy={gy} r={7} fill="none" stroke={GUESS_COLOR} strokeWidth={2.5} />
            <GuessBox x={10} y={110} width={156} answer={lowerFirst(SIGMA_CHOICES.find((c) => c.value === guessAnswer)?.label ?? guessAnswer)} fromX={166} fromY={127} toX={gx - (7 * (gx - 166)) / lineLength} toY={gy - (7 * (gy - 127)) / lineLength} />
          </g>
        )
      })()}

      {/* The learner's own setting: a pink marker on the curve and a label. */}
      {yours && stage >= 4 && (
        <g>
          <line x1={sigmaToX(yours.sigma)} y1={P3_BASE} x2={sigmaToX(yours.sigma)} y2={sigmaToY(yours.sigma) - 6} stroke={YOURS_COLOR} strokeWidth={2.5} />
          <path d={`M ${sigmaToX(yours.sigma) - 6} ${sigmaToY(yours.sigma) - 16} L ${sigmaToX(yours.sigma) + 6} ${sigmaToY(yours.sigma) - 16} L ${sigmaToX(yours.sigma)} ${sigmaToY(yours.sigma) - 5} Z`} fill={YOURS_COLOR} />
          <SvgLines x={548} y={56} lines={[`your setting (the pink marker): ${yours.sigma} sigma,`, `1 time in ${yours.oneIn < 1000 ? Math.round(yours.oneIn) : millionsText(yours.oneIn)}`]} fill={YOURS_COLOR} bold anchor="end" size={10} />
        </g>
      )}

      {/* Stage 5: the five things the paper says the team predicted, and found. */}
      {stage >= 5 && (
        <g>
          <line x1={20} y1={286} x2={540} y2={286} stroke={MUTED_COLOR} strokeWidth={0.5} />
          <SvgLines x={20} y={306} lines={['Predicted in advance, and found, in the 2024 pictures (the paper lists these five)']} fill={TEXT_COLOR} bold size={11} />
          {FIVE_MATCHES.map((row, i) => (
            <g key={row.name}>
              <rect x={20} y={320 + i * 46} width={520} height={40} rx={4} fill="none" stroke={COMPANION_COLOR} strokeWidth={1.2} />
              <SvgLines x={28} y={344 + i * 46} lines={[row.name]} fill={COMPANION_COLOR} bold size={10} />
              <SvgLines x={150} y={337 + i * 46} lines={wrapText(row.found, 80)} fill={TEXT_COLOR} size={9} />
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}

// The two prediction questions' answers (the specification's "Prediction Activity"). The labels do not say which answer is right. The first question has three buttons
// (the physics module's `Reach` also has "past Earth", which has no button).
const REACH_CHOICES: ReadonlyArray<{ value: Reach; label: string }> = [
  { value: 'inside Earth', label: 'Inside Earth’s orbit' },
  { value: 'past Mars', label: 'Past Mars but not as far as Jupiter' },
  { value: 'past Jupiter', label: 'Past Jupiter’s orbit' },
]
const SIGMA_CHOICES: ReadonlyArray<{ value: SigmaAnswer; label: string }> = [
  { value: '1 in 2', label: 'About 1 time in 2' },
  { value: '1 in 15', label: 'About 1 time in 15' },
  { value: '1 in 3.5 million', label: 'About 1 time in 3.5 million' },
]

// A row of choice buttons for one control.
function ChoiceButtons<T extends number>({ options, value, onChange, format }: { options: ReadonlyArray<T>; value: number; onChange: (v: T) => void; format: (v: T) => string }) {
  return (
    <div>
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          className={`toggle-button${value === option ? ' is-selected' : ''}`}
          style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
        >
          {format(option)}
        </button>
      ))}
    </div>
  )
}

const DISTANCE_CHOICES = [153, 168, 195] as const
const BETELGEUSE_MASS_CHOICES = BETELGEUSE.massChoicesSolar
const COMPANION_MASS_CHOICES = COMPANION.massChoicesSolar
const SIGMA_WHAT_IFS = [1.5, 2, 3, 5] as const

// ---- Drawing A, in "Now try it yourself": three number lines, each directly under the control that moves it. On each line the real value hangs below the line and the
// learner's trial value (pink) stands above it, so a change moves only the pink mark. The guesses (white) do not move. Every value comes from the physics module; only the
// pixel scale is worked out here, as in Picture 1. ----
const DA_X0 = 30
const DA_X1 = 530
const DA_TITLE = 'Drawing A: your trial values beside the real ones'
const upTriangle = (x: number, tipY: number) => `${x - 6},${tipY + 9} ${x + 6},${tipY + 9} ${x},${tipY}` // points up, below the line
const downTriangle = (x: number, tipY: number) => `${x - 6},${tipY - 10} ${x + 6},${tipY - 10} ${x},${tipY}` // points down, above the line

function DrawingNumbers({ lineY, values, x, format }: { lineY: number; values: number[]; x: (v: number) => number; format: (v: number) => string }) {
  return (
    <g>
      {values.map((v) => (
        <g key={v}>
          <line x1={x(v)} y1={lineY - 3} x2={x(v)} y2={lineY + 3} stroke={MUTED_COLOR} />
          <text x={x(v)} y={lineY + 28} fill={MUTED_COLOR} fontSize="9" textAnchor="middle">
            {format(v)}
          </text>
        </g>
      ))}
    </g>
  )
}

// Strip 1: the star's radius, in AU. Follows the distance control. Carries the Prediction 1 guess as a white band.
function DrawingStripRadius({ yours, guessReach }: { yours: Yours; guessReach: Reach | null }) {
  const real = runBetelgeuseCompanion()
  const LINE = 104
  const x = (au: number) => Math.min(DA_X1, Math.max(DA_X0, DA_X0 + (au / 6) * (DA_X1 - DA_X0)))
  const range = guessReach ? reachRangeAU(guessReach) : null
  const bandX1 = range ? x(range.minAU) : 0
  const bandX2 = range ? (range.maxAU === null ? DA_X1 : x(range.maxAU)) : 0
  const target = range ? (range.maxAU === null ? 515 : (bandX1 + bandX2) / 2) : 0
  const guessText = guessReach ? lowerFirst(REACH_CHOICES.find((c) => c.value === guessReach)?.label ?? guessReach) : ''
  return (
    <svg
      width={VIEW_WIDTH}
      height={168}
      viewBox={`0 0 ${VIEW_WIDTH} 168`}
      style={svgStyle}
      role="img"
      aria-label={`${DA_TITLE}. The star’s radius on a line from 0 to 6 AU, with ticks for the planets’ orbits. The real radius, ${real.radiusAU.toFixed(2)} AU, hangs below the line; your trial radius, ${yours.radiusAU.toFixed(2)} AU at ${yours.distancePc} parsecs, stands above it in pink.${guessReach ? ` A white band labelled YOUR GUESS marks your guess, ${guessText}.` : ''}`}
    >
      <text x={20} y={18} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
        {DA_TITLE}
      </text>
      <SvgLines x={20} y={36} lines={['The star’s radius, in AU (1 AU = the Earth’s distance from the Sun)']} fill={MUTED_COLOR} />
      <text x={20} y={64} fill={STAR_COLOR} fontSize="10" fontWeight="bold">
        {`▲ real: ${real.radiusAU.toFixed(2)} AU`}
      </text>
      <text x={150} y={64} fill={YOURS_COLOR} fontSize="10" fontWeight="bold">
        {`▼ yours: ${yours.radiusAU.toFixed(2)} AU`}
      </text>
      <line x1={DA_X0} y1={LINE} x2={DA_X1} y2={LINE} stroke={MUTED_COLOR} strokeWidth={1.5} />
      <DrawingNumbers lineY={LINE} values={[0, 1, 2, 3, 4, 5, 6]} x={x} format={(v) => String(v)} />
      {range && <rect x={bandX1} y={LINE - 6} width={bandX2 - bandX1} height={12} fill={GUESS_COLOR} fillOpacity={0.35} stroke={GUESS_COLOR} strokeWidth={2} strokeDasharray="5 3" />}
      {PLANETS.map((planet, i) => (
        <g key={planet.name}>
          <line x1={x(planet.orbitAU)} y1={LINE - 6} x2={x(planet.orbitAU)} y2={LINE + 6} stroke={PLANET_COLORS[planet.name]} strokeWidth={2.5} />
          <SvgLines x={x(planet.orbitAU)} y={LINE + 44 + (i % 2) * 12} lines={[planet.name]} fill={PLANET_COLORS[planet.name]} bold anchor="middle" size={9} />
        </g>
      ))}
      <polygon points={upTriangle(x(real.radiusAU), LINE + 3)} fill={STAR_COLOR} />
      <polygon points={downTriangle(x(yours.radiusAU), LINE - 3)} fill={YOURS_COLOR} />
      {range && guessReach && <GuessBox x={352} y={44} width={194} answer={guessText} fromX={449} fromY={78} toX={target} toY={LINE - 7} />}
    </svg>
  )
}

// Strip 2: the companion's orbit time, in years. Follows the two mass controls. It has no guess, because no prediction is about the orbit time. The line starts at 5 years, not 0.
function DrawingStripOrbit({ yours }: { yours: Yours }) {
  const real = runBetelgeuseCompanion()
  const LINE = 76
  const x = (years: number) => Math.min(DA_X1, Math.max(DA_X0, DA_X0 + ((years - 5) / 1.5) * (DA_X1 - DA_X0)))
  const [lowDays, highDays] = COMPANION.observedPeriodRangeDays
  const daysText = `${lowDays.toLocaleString('en-US')} to ${highDays.toLocaleString('en-US')} days`
  return (
    <svg
      width={VIEW_WIDTH}
      height={134}
      viewBox={`0 0 ${VIEW_WIDTH} 134`}
      style={svgStyle}
      role="img"
      aria-label={`The companion’s orbit time on a line from 5 to 6.5 years. A pale band marks the observed long cycle, ${daysText}. The orbit time for the published masses, ${real.periodYears.toFixed(2)} years, hangs below the line; your trial orbit time, ${yours.periodYears.toFixed(2)} years, stands above it in pink.`}
    >
      <SvgLines x={20} y={18} lines={['The companion’s orbit time, in years (this line starts at 5, not 0)']} fill={MUTED_COLOR} />
      <text x={20} y={44} fill={COMPANION_COLOR} fontSize="10" fontWeight="bold">
        {`▲ published values: ${real.periodYears.toFixed(2)} years`}
      </text>
      <text x={250} y={44} fill={YOURS_COLOR} fontSize="10" fontWeight="bold">
        {`▼ yours: ${yours.periodYears.toFixed(2)} years`}
      </text>
      <line x1={DA_X0} y1={LINE} x2={DA_X1} y2={LINE} stroke={MUTED_COLOR} strokeWidth={1.5} />
      <DrawingNumbers lineY={LINE} values={[5, 5.5, 6, 6.5]} x={x} format={(v) => v.toFixed(1)} />
      <rect
        x={x(lowDays / DAYS_PER_YEAR)}
        y={LINE - 6}
        width={x(highDays / DAYS_PER_YEAR) - x(lowDays / DAYS_PER_YEAR)}
        height={12}
        fill={BAND_COLOR}
        fillOpacity={0.45}
        stroke={BAND_COLOR}
        strokeWidth={1.5}
        strokeDasharray="4 3"
      />
      <polygon points={upTriangle(x(real.periodYears), LINE + 3)} fill={COMPANION_COLOR} />
      <polygon points={downTriangle(x(yours.periodYears), LINE - 3)} fill={YOURS_COLOR} />
      <SvgLines x={20} y={LINE + 48} lines={[`observed long cycle: ${daysText}`]} fill={BAND_COLOR} bold size={10} />
    </svg>
  )
}

// Strip 3: how strong the hint is, in sigma. Follows the signal-strength control. Carries the Prediction 2 guess as a white ring.
function DrawingStripSigma({ yours, guessAnswer }: { yours: Yours; guessAnswer: SigmaAnswer | null }) {
  const LINE = 104
  const x = (sigma: number) => DA_X0 + (sigma / 5.5) * (DA_X1 - DA_X0)
  const g = guessAnswer ? guessSigma(guessAnswer) : 0
  const guessText = guessAnswer ? lowerFirst(SIGMA_CHOICES.find((c) => c.value === guessAnswer)?.label ?? guessAnswer) : ''
  return (
    <svg
      width={VIEW_WIDTH}
      height={160}
      viewBox={`0 0 ${VIEW_WIDTH} 160`}
      style={svgStyle}
      role="img"
      aria-label={`How strong the hint is, in sigma, on a line from 0 to 5.5. The reported spot, ${COMPANION.reportedSigma} sigma, hangs below the line; your trial strength, ${yours.sigma} sigma, stands above it in pink. A lime tick marks 5 sigma, the usual bar for a discovery.${guessAnswer ? ` A white ring labelled YOUR GUESS marks your guess, ${guessText}, at ${g.toFixed(1)} sigma.` : ''}`}
    >
      <SvgLines x={20} y={18} lines={['How strong the hint is, in sigma']} fill={MUTED_COLOR} />
      <text x={20} y={50} fill={TAIL_COLOR} fontSize="10" fontWeight="bold">
        {`▲ reported: ${COMPANION.reportedSigma} sigma`}
      </text>
      <text x={170} y={50} fill={YOURS_COLOR} fontSize="10" fontWeight="bold">
        {`▼ yours: ${yours.sigma} sigma`}
      </text>
      <line x1={DA_X0} y1={LINE} x2={DA_X1} y2={LINE} stroke={MUTED_COLOR} strokeWidth={1.5} />
      <DrawingNumbers lineY={LINE} values={[0, 1, 2, 3, 4, 5]} x={x} format={(v) => String(v)} />
      <line x1={x(5)} y1={LINE - 8} x2={x(5)} y2={LINE + 8} stroke={FIVE_SIGMA_COLOR} strokeWidth={3} />
      <SvgLines x={DA_X1} y={LINE + 48} lines={['5 sigma: the usual bar for a discovery']} fill={FIVE_SIGMA_COLOR} bold anchor="end" size={10} />
      <polygon points={upTriangle(x(COMPANION.reportedSigma), LINE + 3)} fill={TAIL_COLOR} />
      <polygon points={downTriangle(x(yours.sigma), LINE - 3)} fill={YOURS_COLOR} />
      {guessAnswer && (
        <g>
          <circle cx={x(g)} cy={LINE} r={7} fill="none" stroke={GUESS_COLOR} strokeWidth={2.5} />
          <GuessBox x={352} y={30} width={194} answer={guessText} fromX={449} fromY={64} toX={x(g)} toY={LINE - 7} />
        </g>
      )}
    </svg>
  )
}

interface BetelgeuseCompanionExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

const pct = (n: number): string => {
  const a = Math.abs(n)
  return a < 10 ? a.toFixed(1) : String(Math.round(a))
}
const isSame = (n: number): boolean => Math.abs(n) < 1e-9
const massWord = (m: -1 | 0 | 1): string => (m === 0 ? 'the same as' : m < 0 ? 'lighter than' : 'heavier than')

export function BetelgeuseCompanionExperiment({ onComplete, onTutorComplete }: BetelgeuseCompanionExperimentProps) {
  const [reachPrediction, setReachPrediction] = useState<Reach | null>(null)
  const [sigmaPrediction, setSigmaPrediction] = useState<SigmaAnswer | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const [explained, setExplained] = useState(false)
  // The controls that appear after the run.
  const [distanceChoice, setDistanceChoice] = useState<number>(BETELGEUSE.distancePc)
  const [betelgeuseMassChoice, setBetelgeuseMassChoice] = useState<number>(BETELGEUSE.massSolar)
  const [companionMassChoice, setCompanionMassChoice] = useState<number>(COMPANION.massSolar)
  const [sigmaChoice, setSigmaChoice] = useState<number>(COMPANION.reportedSigma)
  const hasRun = status !== 'idle'
  const bothPredicted = reachPrediction !== null && sigmaPrediction !== null

  // Presentation only: advances one stage at a time. The numbers do not depend on this timer (CLAUDE.md §11).
  useEffect(() => {
    if (status !== 'running') return
    const timer = window.setTimeout(() => {
      if (stage < LAST_STAGE) {
        setStage(stage + 1)
      } else {
        setStatus('complete')
        onComplete?.()
      }
    }, STAGE_MS)
    return () => window.clearTimeout(timer)
  }, [status, stage, onComplete])

  function startOver() {
    setExplained(false)
    setReachPrediction(null)
    setSigmaPrediction(null)
    setStatus('idle')
    setStage(0)
    setDistanceChoice(BETELGEUSE.distancePc)
    setBetelgeuseMassChoice(BETELGEUSE.massSolar)
    setCompanionMassChoice(COMPANION.massSolar)
    setSigmaChoice(COMPANION.reportedSigma)
  }
  function run() {
    setStage(1)
    setStatus('running')
  }

  // Every number below comes from the physics module (CLAUDE.md §9).
  const result = runBetelgeuseCompanion()
  const range = radiusRangeAU()
  const sigma = COMPANION.reportedSigma
  const mine = runBetelgeuseCompanion({ distancePc: distanceChoice, betelgeuseMassSolar: betelgeuseMassChoice, companionMassSolar: companionMassChoice, sigma: sigmaChoice })
  const yoursFor: Yours = {
    distancePc: distanceChoice,
    radiusAU: mine.radiusAU,
    radiusSolarRadii: mine.radiusSolarRadii,
    betelgeuseMass: betelgeuseMassChoice,
    companionMass: companionMassChoice,
    periodYears: mine.periodYears,
    periodDays: mine.periodDays,
    ratio: mine.separationInBetelgeuseRadii,
    sigma: sigmaChoice,
    oneIn: mine.oneIn,
  }
  const mismatch = separationMismatchPercent(distanceChoice)
  const cmp = compareWithPublished({ distancePc: distanceChoice, betelgeuseMassSolar: betelgeuseMassChoice, companionMassSolar: companionMassChoice, sigma: sigmaChoice })
  const publishedDays = Math.round(result.periodDays).toLocaleString('en-US')
  const publishedOneIn = Math.round(cmp.oneInPublished)
  const oneInText = (x: number): string => (x < 1000 ? String(Math.round(x)) : millionsText(x))
  const rangeText = `${COMPANION.observedPeriodRangeDays[0].toLocaleString('en-US')} to ${COMPANION.observedPeriodRangeDays[1].toLocaleString('en-US')} days`
  const allPublished = isSame(cmp.distancePercent) && cmp.betelgeuseMass === 0 && cmp.companionMass === 0 && cmp.sigmaSame
  const massesChanged = cmp.betelgeuseMass !== 0 || cmp.companionMass !== 0
  const lightYears = distanceChoice * LIGHT_YEARS_PER_PARSEC
  const lookForDrawingA: LookFor[] = [
    {
      look: 'the pink mark on the radius line, against the planets’ ticks.',
      means: 'how far out the star would reach at the distance you chose, and which orbits it would cover.',
      matters: 'the star’s size depends on how far away it is, so a size is only as good as the distance behind it.',
    },
    {
      look: 'the pink mark against the pale band on the orbit-time line.',
      means: 'whether the orbit time for the masses you chose falls inside the cycle seen in the star’s light.',
      matters: 'a companion is a reason to take the idea seriously only if its orbit matches that cycle.',
    },
    {
      look: 'the pink mark against the lime tick on the sigma line.',
      means: 'how far your chosen strength is from the usual bar for a discovery.',
      matters: 'the same faint spot is a hint at 1.5 sigma and would count as a discovery at 5 sigma.',
    },
  ]
  const lookForPictureOne: LookFor[] = [
    {
      look: 'the large orange disc, and the five rings (the orbits of Mercury, Venus, Earth, Mars and Jupiter), with Jupiter’s ring outside the disc.',
      means: `Betelgeuse’s surface would be ${result.radiusAU.toFixed(2)} AU from its centre, which is ${Math.round(result.radiusSolarRadii)} times the Sun’s radius. The orbits of ${result.planetsInside.slice(0, -1).join(', ')} and ${result.planetsInside[result.planetsInside.length - 1]} all lie inside it, and Jupiter’s (${PLANETS[4].orbitAU} AU) lies outside it.`,
      matters: 'a red supergiant is not just a bigger star. If Betelgeuse were at the centre of our Solar System, the Earth and Mars would be inside it. This is what “red supergiant” means in kilometres.',
    },
    {
      look: 'the white line from the centre to the edge of the disc, and its label.',
      means: `the radius, ${result.radiusAU.toFixed(2)} AU, comes from the star’s angular size (${BETELGEUSE.angularDiameterMas} milliarcseconds) and its distance (${BETELGEUSE.distancePc} parsecs), as in the illustration above: radius = ½ × angle × distance.`,
      matters: 'nobody can measure the star’s size directly. The size is only as sure as the angle and the distance are, and the paler band, which appears in stage 2, shows how much that matters.',
    },
    {
      look: 'the paler orange band round the disc’s edge, and the dashed rings that mark its inner and outer edges.',
      means: `the papers allow a distance from about ${BETELGEUSE.distanceRangePc[0]} to ${BETELGEUSE.distanceRangePc[1]} parsecs and an angular size from ${BETELGEUSE.angularDiameterRangeMas[0]} to ${BETELGEUSE.angularDiameterRangeMas[1]} milliarcseconds, so the radius could be anywhere from ${range.min.toFixed(1)} to ${range.max.toFixed(1)} AU.`,
      matters: `even at the largest size the papers allow, Betelgeuse’s surface stops short of Jupiter’s orbit (${PLANETS[4].orbitAU} AU), and even at the smallest it reaches past Mars (${PLANETS[3].orbitAU} AU). The answer to the question “how far out would it reach?” is firm, even though the exact size is not.`,
    },
  ]
  const lookForPictureTwo: LookFor[] = [
    {
      look: 'the cyan circle, the companion’s orbit, compared with the orange disc and with Jupiter’s dashed orbit.',
      means: `the orbit’s radius is ${result.modelSeparationAU.toFixed(1)} AU, which is ${result.separationInBetelgeuseRadii.toFixed(1)} times Betelgeuse’s radius. The companion goes round outside the star’s surface. It is also farther from the centre than Jupiter is from the Sun (${PLANETS[4].orbitAU} AU), which is why Jupiter’s dashed circle in the picture lies inside the cyan orbit.`,
      matters: 'a companion this close must move through the thin outer gas of the swollen star, which is why astronomers talk about its “wake”, and it is why the star’s glare makes it so hard to see.',
    },
    {
      look: 'the four marked places on the orbit: behind, in front, and the two greatest-elongation points on the sides.',
      means: 'when the companion is behind Betelgeuse, or in front of it, we cannot tell it apart from the star. The 2020 pictures were taken when the companion was predicted to be behind the star, and they showed no spot, which fits that. When it is at the side, as in December 2024, it is as far from the star on the sky as it ever gets, and the next time is 26 November 2027.',
      matters: 'the 2024 pictures were taken within days of the date when the orbit said the companion would be farthest from the star, so the spot, if real, had to be at a certain place on a certain date. That is what makes the test fair (Picture 3).',
    },
    {
      look: 'the two numbers at the top left: the time for one orbit worked out with Kepler’s third law, and the long cycle that was observed.',
      means: `the orbit of radius ${result.modelSeparationAU.toFixed(1)} AU, with the two stars’ masses, takes ${result.periodYears.toFixed(2)} years, or ${Math.round(result.periodDays).toLocaleString('en-US')} days; the long cycle measured in Betelgeuse’s light is quoted as ${COMPANION.observedPeriodRangeDays[0].toLocaleString('en-US')} to ${COMPANION.observedPeriodRangeDays[1].toLocaleString('en-US')} days, depending on the paper. The orbit time is within about ${Math.ceil(periodAgreementPercent(result.periodDays))} percent of every one of those values.`,
      matters: 'if the companion is real and has this orbit, its orbit time should match the star’s long cycle, and it is close. This is a reason to take the idea seriously, but it is not a detection of the companion, because the idea was built to explain that cycle.',
    },
  ]
  const lookForPictureThree: LookFor[] = [
    {
      look: 'the yellow shaded tail beyond the 1.5 mark.',
      means: `noise alone, with no companion at all, would make a spot at least ${sigma} sigma strong about ${chancePercent(sigma).toFixed(1)} percent of the time, which is 1 time in ${Math.round(oneInChance(sigma))}, counting only spots that are too strong, not too weak.`,
      matters: 'a result that noise makes 1 time in 15 is not rare. By itself this spot cannot be called a discovery, and the team calls it a probable detection.',
    },
    {
      look: 'the lime marker at 5 sigma, far out on the right of the curve.',
      means: `5 sigma is the usual bar for calling something a discovery. Noise alone makes a spot that strong only 1 time in ${millionsText(oneInChance(5))}. The tail beyond it is far too thin to see on the curve.`,
      matters: 'the reported spot is a long way from that bar, which is why the next step in the picture matters: what else points the same way.',
    },
    {
      look: 'the five boxes below the curve.',
      means: 'the paper lists five things that were worked out before looking at the pictures, and found: when the companion appears, how far from Betelgeuse, in which direction, how bright and how heavy.',
      matters: 'a spot found where it was predicted, on the predicted date, is much less likely to be a trick of the noise than a spot found by searching the whole picture. The paper does not combine these into one number, and neither does this experiment; they are a reason to wait for more evidence, not a confirmation.',
    },
  ]
  const done = status === 'complete'
  const width = widthAU(BETELGEUSE.angularDiameterMas, BETELGEUSE.distancePc)
  const working = keplerWorking(result.modelSeparationAU, BETELGEUSE.massSolar, COMPANION.massSolar)
  const formulaEntries: { term: string; meaning: string }[] = [
    {
      term: 'The size of a star from its angle and distance (formula)',
      meaning: `radius = ½ × angular size × distance, with the angle in radians. In the units astronomers use, one milliarcsecond at one parsec is 0.001 AU, so the width in AU is the angle in milliarcseconds times the distance in parsecs times 0.001. Betelgeuse: ${BETELGEUSE.angularDiameterMas} × ${BETELGEUSE.distancePc} × 0.001 = ${width.toFixed(2)} AU across, so the radius is ${result.radiusAU.toFixed(2)} AU, which is ${result.radiusAU.toFixed(2)} × ${SOLAR_RADII_PER_AU.toFixed(1)} = ${Math.round(result.radiusSolarRadii)} solar radii.`,
    },
    {
      term: 'A separation from an angle (formula)',
      meaning: `the same working turns the companion’s separation on the sky into a length: ${COMPANION.separationMas} milliarcseconds × ${BETELGEUSE.distancePc} parsecs × 0.001 = ${result.separationFromAngleAU.toFixed(2)} AU. The model orbit’s separation, ${COMPANION.modelSeparationSolarRadii} solar radii, is ${result.modelSeparationAU.toFixed(2)} AU. The two agree to within ${Math.abs(separationMismatchPercent(BETELGEUSE.distancePc)).toFixed(1)} percent.`,
    },
    {
      term: 'Kepler’s third law (formula)',
      meaning: `(time for one orbit in years)² = (distance in AU)³ ÷ (the two masses added, in solar masses). Here ${result.modelSeparationAU.toFixed(2)}³ ÷ (${BETELGEUSE.massSolar} + ${COMPANION.massSolar}) = ${working.cubed.toFixed(1)} ÷ ${working.totalMass.toFixed(1)} = ${working.periodSquared.toFixed(2)}, and the square root is ${result.periodYears.toFixed(2)} years, which is ${Math.round(result.periodDays).toLocaleString('en-US')} days (one year taken as ${365.25} days). Because Betelgeuse’s mass is so much larger than the companion’s, the sum hardly changes when the companion’s mass changes, so the period cannot weigh the companion.`,
    },
    {
      term: 'The chance of noise alone (formula)',
      meaning: `for a result of z sigma, the chance that noise alone makes a result at least that strong, counting only one direction, is the area of the bell curve beyond z. For z = ${sigma} it is ${chanceOfSigma(sigma).toFixed(4)}, so 1 ÷ ${chanceOfSigma(sigma).toFixed(4)} = ${oneInChance(sigma).toFixed(1)}: about 1 time in ${Math.round(oneInChance(sigma))}. For z = 5 it is ${sciTextShort(chanceOfSigma(5))}, which is 1 time in ${millionsText(oneInChance(5))}.`,
    },
    {
      term: 'Magnitudes (formula)',
      meaning: `a difference of m magnitudes is a brightness ratio of 10 raised to the power of 0.4 × m. Five magnitudes is exactly 100 times; ${COMPANION.magnitudeDifference} magnitudes is 10^(0.4 × ${COMPANION.magnitudeDifference}) = ${brightnessRatio(COMPANION.magnitudeDifference).toFixed(0)} times. A larger magnitude means a fainter object.`,
    },
  ]
  return (
    <div>
      <h2>Experiment 12 — A Star Near the End of Its Life: What Is Betelgeuse, and Does It Have a Companion?</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox testId="betelgeuse-hook" title="A second star in the glare?" source="NASA JPL&rsquo;s release of 23 July 2025 on the probable companion (Howell and others, Astrophysical Journal Letters, 2025) and the 2026 reports described on this page."><p style={{ ...paragraph, fontSize: '1.125rem' }}>
            <strong>Hidden in the glare of one of the brightest stars in the sky, there may be a second star.</strong>
          </p>
          <p style={paragraph}>
            Betelgeuse is the orange-red star on Orion’s shoulder, a red supergiant near the end of its life. For years astronomers have suspected that something small circles it, so
            close that it moves through the star’s outer atmosphere. In 2025 a team announced that they had probably seen it, and in 2026 more teams reported signs of it. We are about
            to ask you two questions about the star, and then show you how sure anyone can be.
          </p></EvidenceHookBox>
        </div>
        <p style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '0.875rem' }}>
          <strong>
            Where this stands (as of December 2026): Betelgeuse is a red supergiant, near the end of its life. Whether it has a companion star is still being tested, with
            reports in 2025 and 2026 and the next good chance for a direct look on 26 November 2027 (the date comes from a 2025 paper). What the evidence adds up to is shown
            after you press Run, so that you can guess first.
          </strong>
        </p>

        <div style={{ marginBottom: '1.5rem' }}>
          <p style={paragraph}>
            <strong>The question.</strong> Betelgeuse is one of the brightest stars in the winter sky, an orange-red star at the shoulder of the constellation Orion. It is
            a very large star, near the end of its life. Two questions come up about it. How big is it, really, compared with our own solar system? And does it have a smaller star
            circling it, hidden in its glare, as some astronomers have suspected for years?
          </p>

          <WakeArtistsConceptFigure />

          <p style={paragraph}>
            <strong>Where we left off.</strong> In Experiment 1 of this group you learned what “sigma” means, how many give-or-takes bigger than the noise a result is. In
            Gravity Experiment 6 you saw how orbits work, and in Black Holes Experiment 9 you saw that what happens at the end of a star’s life depends on how heavy it
            is. This experiment starts a new part of the group, on how stars live and die, with a star near the end of its life.
          </p>

          <p style={paragraph}>
            <strong>What a star does for most of its life.</strong> A star shines because of <strong>fusion</strong>. Deep inside, the star is crushed by its own
            weight and is extremely hot. The tiny particles there, the centres of atoms (called nuclei), are squeezed together so hard that they stick and join into one
            bigger nucleus, a bit like two small drops of water running together into one bigger drop. Each joining gives off energy as heat and light, and that energy
            is what makes the star shine. For most of a star’s life, the nuclei of hydrogen, the lightest atom, fuse together into helium, the next lightest. This
            happens in the star’s <strong>core</strong>, its very centre. A star’s mass decides how fast it uses up its fuel, and the heavier a star is, the faster it
            goes through it (NASA’s page on stars says so).
          </p>

          <p style={paragraph}>
            <strong>What changes at the end.</strong> Think of a peach: the hard stone in the middle is the core, and the soft flesh round it is a <strong>shell</strong>{' '}
            of the star’s material. When the core has used up its hydrogen, NASA explains, it shrinks and heats up, until it is hot enough for the helium nuclei to
            fuse together as well, into heavier ones such as carbon, nitrogen and oxygen. Meanwhile the hydrogen that is left in the shell round the core gets hot
            enough to fuse too. All this extra heat makes the star’s outer layer of gas <strong>puff up</strong>, a little as warming the air in a balloon makes it
            swell. The star becomes far larger, and its surface cooler and redder. A star like the Sun becomes a <strong>red giant</strong>; a much heavier star becomes a{' '}
            <strong>red supergiant</strong>. NASA writes that the Sun will do this some 6 billion years from now, and that it is confident the Sun will swallow Mercury
            and Venus, and not Mars, while the Earth’s fate is less clear.
          </p>

          <p style={paragraph}>
            <strong>Betelgeuse.</strong> Betelgeuse is a red supergiant, and NASA’s release on the companion calls it the closest red supergiant star to the Earth. Its distance is not known very
            exactly: estimates run from about 550 light-years to about 700. It is not steady. NASA says it has a cycle of about 400 days and a longer one of about 5
            years (the team that looked for a companion says about 6), and in 2019 and early 2020 it dimmed sharply, which NASA describes as the star blowing off a giant
            piece of its surface into space. It will eventually explode as a supernova, but NASA says that is not likely for about another 100,000 years, and this
            experiment is not about when. (Experiment 13 of this group is about a supernova.)
          </p>

          <p style={paragraph}>
            <strong>Why a companion was suggested.</strong> Betelgeuse’s long cycle of about six years is the puzzle. A team writing in 2025 says it cannot be explained
            by the star’s own pulsations (its regular swelling and shrinking). One explanation is a <strong>companion star</strong>: a smaller star going round Betelgeuse,
            so close that it moves through the supergiant’s outer atmosphere. In the glare of such a huge, bright star, a small star would be extremely hard to see.
          </p>

          <p style={paragraph}>
            <strong>What was found.</strong> In July 2025 a team led by NASA’s Steve Howell, using the Gemini North telescope in Hawai‘i, reported a faint spot beside
            Betelgeuse in pictures taken in December 2024, at the place and time where a companion was predicted to appear. They took the pictures with{' '}
            <strong>speckle imaging</strong>, which freezes out the blurring caused by the air. Pictures taken in 2020, when the companion was predicted to be behind
            Betelgeuse, showed no spot. The spot is only about <strong>1.5 sigma</strong>, which the team calls a probable detection. In 2026 other teams reported
            other signs that follow the same cycle: a trail of denser gas in Betelgeuse’s atmosphere, seen with the Hubble Space Telescope and ground telescopes, and a
            slight change in Betelgeuse’s shape in radio waves. The next time the companion is expected to look farthest from Betelgeuse, and so easiest to see, is 26
            November 2027.
          </p>

          <div style={{ marginBottom: '0.75rem' }}>
            <AngleDrawing />
          </div>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            <p style={paragraph}>
              <strong>How to read this illustration.</strong> It shows the idea behind the first question, how big Betelgeuse is. It is a sketch of any round object seen
              from far away, not of Betelgeuse itself, and it is not to scale.
            </p>
            <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
              <li>
                <strong>The orange ball</strong> on the right is a star.
              </li>
              <li>
                <strong>The blue dot</strong> on the left is you, looking at it through a telescope.
              </li>
              <li>
                <strong>The two yellow lines</strong> run from you to the top and bottom of the star. <strong>The yellow arc</strong> between them is the angle the star
                takes up in your view, its <strong>angular size</strong>.
              </li>
              <li>
                <strong>The purple arrow</strong> is the distance from you to the star.
              </li>
              <li>
                <strong>The green bracket</strong> is the star’s real size across, the thing we want to find out.
              </li>
            </ul>
            <p style={paragraph}>
              <strong>A worked moment, with a coin.</strong> Hold up a coin 2.4 metres away and it takes up an angle of about 0.01 radians (about half a degree): its
              width, 0.024 metres, divided by the distance, 2.4 metres, gives 0.01. Turn it round: if you know the angle (0.01 radians) and the distance (2.4 metres),
              the width is the angle times the distance, 0.01 × 2.4 = 0.024 metres, about 2.4 centimetres. This works for any small angle, the “radian” in the box
              below. Astronomers do exactly this with a star, with the angle measured in thousandths of an arcsecond and the distance in parsecs.
            </p>
            <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
              <strong>What to look for.</strong>
            </p>
            <LookForList items={lookForDrawing} />
          </div>

          <p style={paragraph}>
            <strong>Where the question stands (December 2026).</strong> That Betelgeuse is a red supergiant near the end of its life is well established. Whether it has a
            companion is not yet settled, and how the evidence stands, and how heavy the companion would be, is shown after the run, with each source’s own words.
          </p>

          <div style={{ marginBottom: '0.75rem' }}>
            <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
              <strong>Some new words.</strong> The “Words and formulas” box below has each one, with a few from earlier experiments.
            </p>
            <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
              <li>
                <strong>Fusion</strong>, <strong>core</strong> and <strong>shell</strong>: how a star makes its energy, its centre, and the layer round the centre.
              </li>
              <li>
                <strong>Red giant</strong> and <strong>red supergiant</strong>: a star that has used up its core’s hydrogen and swollen, and the much heavier kind.
              </li>
              <li>
                <strong>Companion star</strong>: a second star that goes round a first.
              </li>
              <li>
                <strong>Angular size</strong>, <strong>milliarcsecond</strong> and <strong>radian</strong>: how much of your view something takes up, and two units for it.
              </li>
              <li>
                <strong>Parsec</strong> and <strong>astronomical unit</strong>: two rulers for distances in space.
              </li>
              <li>
                <strong>Sigma</strong>: how many give-or-takes bigger than the noise a signal is.
              </li>
              <li>
                <strong>Speckle imaging</strong> and <strong>elongation</strong>: how the team took the pictures, and when a companion looks farthest from its star.
              </li>
            </ul>
          </div>

          <p style={paragraph}>
            <strong>What you will do.</strong> You will make two predictions, press Run to watch the pictures build up one stage at a time, and then try other values
            for the distance, the masses and the strength of the signal. Nothing here is graded. Your predictions are your own guesses, made before you see anything: they do
            not change the pictures or the tables, which come from the physics and the published numbers. Each guess is drawn on the picture it is about, as a white mark in a box labelled “YOUR GUESS”, so you can compare it with the real picture, and it is shown again beside the results. What does change the pictures and Table 4 is the “Now try it yourself” controls, which appear after the run finishes. Their marks are pink, never white.
          </p>

          <p style={paragraph}>
            <strong>What we assume.</strong> This experiment is a simple model. It treats Betelgeuse as a perfect ball with a sharp edge (the real star has a fuzzy edge,
            pulsates and changes size), uses published values for its angle and distance, and draws the companion’s orbit as a circle. It does not model the inside of
            the star, its pulsations or the 2019 dimming, and it does not combine the different lines of evidence into one number, because the papers give none.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was written as of December 2026.
          </p>
          <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://jpl.nasa.gov/news/nasa-scientist-finds-predicted-companion-star-to-betelgeuse/">
                NASA: NASA scientist finds predicted companion star to Betelgeuse
              </ExternalLink>
              : NASA’s account of the July 2025 announcement, with a plain explanation of the speckle imaging.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/universe/what-is-betelgeuse-inside-the-strange-volatile-star">
                NASA: What is Betelgeuse? Inside the strange, volatile star
              </ExternalLink>
              : a plain account of the star, its size, its dimming and its future.
            </li>
            <li>
              <ExternalLink href="https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question13.html">NASA StarChild: What makes stars shine</ExternalLink>: a plain account of nuclear
              fusion in a star’s core.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/exoplanets/resources/life-and-death/chapter-6/">NASA: Aging into gianthood</ExternalLink>: how a star becomes a red giant,
              including the Sun’s future.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/universe/stars/">NASA: Stars</ExternalLink>: how a star’s mass decides how it lives and ends.
            </li>
            <li>
              <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Gaia/Parallax">ESA: Parallax</ExternalLink>: how astronomers measure how far away a star is, from the
              shift in its position as the Earth goes round the Sun.
            </li>
            <li>
              <ExternalLink href="https://esahubble.org/images/heic2014a/">ESA/Hubble: Betelgeuse’s dust cloud</ExternalLink>: ESA’s and NASA’s account of the dimming of 2019 to 2020, with
              an artist’s picture.
            </li>
            <li>
              <ExternalLink href="https://www.cfa.harvard.edu/news/cfa-scientists-detect-wake-betelgeuses-elusive-companion-star">
                Center for Astrophysics | Harvard &amp; Smithsonian: scientists detect the “wake” of Betelgeuse’s elusive companion
              </ExternalLink>
              : the January 2026 report of the trail of denser gas.
            </li>
            <li>
              <ExternalLink href="https://esahubble.org/images/opo2602/">ESA/Hubble: Betelgeuse and wake of its companion star (artist’s concept)</ExternalLink>: the picture above, with
              ESA/Hubble’s own description of it.
            </li>
          </ul>
        </div>

        <ReferencePanel entries={done ? [...REFERENCE_ENTRIES, ...formulaEntries] : REFERENCE_ENTRIES} />

        {/* The two predictions: draft wording for the owner's review (CLAUDE.md §28.1), from the specification's "Prediction Activity". Neither says which answer is
            right, and neither gives the star's size or the chance. */}
        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> This part is the experiment itself. You make your two predictions and press Run. The pictures that the run draws show fixed things: a size worked out from the star’s angle and distance, an orbit worked out for the companion, and the chance that noise alone makes a spot as strong as the reported one. They are the same for everyone. When they are drawn, your guesses appear on them in white, so you can see how each guess compares with the real result. The real pictures stay the same whatever you guess.
          </p>
        {(
          [
            {
              title: 'Prediction 1: how big?',
              text: (
                <>
                  Betelgeuse is a red supergiant. Imagine it replaced the Sun, with its centre where the Sun is. Mercury, Venus, Earth, Mars and Jupiter would be at their
                  usual distances. How far out would its surface reach?
                </>
              ),
              choices: REACH_CHOICES,
              value: reachPrediction,
              set: (v: Reach) => setReachPrediction(v),
            },
            {
              title: 'Prediction 2: how strong is the hint?',
              text: (
                <>
                  The team’s picture shows a faint spot, at the place and time where a companion was predicted, that is <strong>1.5 sigma</strong>. Here is what that
                  means. Even where there is nothing to see, a picture is never perfectly smooth: its brightness wobbles a little from place to place, at random. That
                  random wobble is the <strong>background noise</strong> (it comes from things like the blurring air, the detector and the star’s glare, not from a
                  companion). The “give-or-take” is how big a typical wobble is. “1.5 sigma” says the spot is 1.5 of those typical wobbles brighter than the average
                  background. For example (made-up units, only to show the idea): if a typical wobble is 10 units, a spot 15 units above the average is 15 ÷ 10 = 1.5
                  sigma. The “Sigma and noise” entry under “Some new words” explains this in more detail. If there were really nothing there, and noise alone were responsible, how often would noise make
                  a spot at least this strong in that place? Count only spots that are too strong, not too weak, as in Experiment 1.
                </>
              ),
              choices: SIGMA_CHOICES,
              value: sigmaPrediction,
              set: (v: SigmaAnswer) => setSigmaPrediction(v),
            },
          ] as const
        ).map((question) => (
          <div key={question.title} style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>{question.title}</label>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              {question.text} You are not graded, and a guess is fine.
            </p>
            <div>
              {(question.choices as ReadonlyArray<{ value: string; label: string }>).map((choice) => (
                <button
                  key={choice.value}
                  type="button"
                  onClick={() => (question.set as (v: never) => void)(choice.value as never)}
                  disabled={hasRun}
                  className={`toggle-button${question.value === choice.value ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }}>
              {question.value !== null
                ? `Your prediction: ${(question.choices as ReadonlyArray<{ value: string; label: string }>).find((c) => c.value === question.value)?.label.toLowerCase()}.`
                : 'Choose an option to continue'}
            </p>
          </div>
        ))}

        <button type="button" className="action-button" onClick={run} disabled={!bothPredicted || hasRun} style={{ padding: '0.6rem 1.5rem' }}>
          Run
        </button>
        <button
          type="button"
          className="secondary-button"
          onClick={startOver}
          disabled={status === 'running' || (status === 'idle' && reachPrediction === null && sigmaPrediction === null)}
          style={{ marginLeft: '0.75rem', padding: '0.6rem 1.25rem' }}
        >
          Start over
        </button>
        {hasRun && (
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>
            Your predictions are locked while you try other settings. To change them, press Start over.
          </p>
        )}
        {!bothPredicted && !hasRun && (
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Answer both predictions above to run the experiment.</p>
        )}
        {/* The run's stage, named (CLAUDE.md §14): what the learner is looking at now. */}
        <p style={{ fontSize: '0.875rem', margin: '1.5rem 0 0.75rem', minHeight: '1.5rem' }}>
          {status === 'idle' && <span style={{ color: 'var(--text-muted)' }}>The pictures fill in, one stage at a time, after you press Run.</span>}
          {status !== 'idle' && (
            <>
              <strong>{status === 'complete' ? 'Run complete' : `Stage ${stage} of ${LAST_STAGE}: ${STAGE_NAMES[stage]}`}</strong>
              {status === 'complete' && (
                <span style={{ color: 'var(--text-muted)' }}> (all {LAST_STAGE} stages shown). Your predictions are recorded and not marked here.</span>
              )}
            </>
          )}
        </p>
        {status === 'running' && (
          <p style={{ fontSize: '0.875rem', marginTop: 0, color: 'var(--text-muted)' }}>
            {stage === 1 && `Picture 1 shows Betelgeuse’s surface, as if its centre were where the Sun is, with the orbits of the planets drawn to the same scale. Its radius, worked out from its angle and distance, is ${result.radiusAU.toFixed(2)} AU.`}
            {stage === 2 && `A paler band is added: the range of radius the papers allow, from ${range.min.toFixed(1)} to ${range.max.toFixed(1)} AU, because the distance and the angle are not known exactly.`}
            {stage === 3 && `Picture 2 appears below Picture 1. It shows the companion’s orbit, ${result.modelSeparationAU.toFixed(1)} AU in radius, and the time one orbit takes, ${result.periodYears.toFixed(2)} years.`}
            {stage === 4 && `Picture 3 appears below Picture 2. It shows how often noise alone would make a spot as strong as the reported ${sigma} sigma: 1 time in ${Math.round(oneInChance(sigma))}.`}
            {stage === 5 && 'Five boxes are added to Picture 3: the five things that were predicted in advance and found.'}
          </p>
        )}

        {/* Picture 1: the star and the orbits from stage 1, the range from stage 2. */}
        {hasRun && (
          <div style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>
            <PictureOne stage={stage} yours={done ? yoursFor : null} guessReach={reachPrediction} />
          </div>
        )}
        {hasRun && (
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            <p style={paragraph}>
              <strong>How to read Picture 1.</strong> You are looking down on the Solar System from above, and everything is drawn to the same scale: the bar at the
              bottom left is 1 AU. The tiny amber dot in the middle is the Sun. The five rings are the orbits of Mercury, Venus, Earth, Mars and Jupiter, each with a
              dot for the planet and its distance from the Sun in AU. The large orange disc is Betelgeuse’s surface, drawn as if the star’s centre were at the Sun’s
              place, as in Prediction 1.
            </p>
            {stage >= 2 && (
              <p style={paragraph}>
                <strong>The paler band</strong> (stage 2) is the range of radius that the papers’ uncertainty allows: its inner dashed ring is the smallest radius, {range.min.toFixed(1)}{' '}
                AU, and its outer ring the largest, {range.max.toFixed(1)} AU.
              </p>
            )}
            <p style={paragraph}>
              <strong>A worked moment.</strong> The star’s angle is {BETELGEUSE.angularDiameterMas} milliarcseconds across, and it is {BETELGEUSE.distancePc} parsecs away. One milliarcsecond at one
              parsec is 0.001 AU, so the width is {BETELGEUSE.angularDiameterMas} × {BETELGEUSE.distancePc} × 0.001 = {width.toFixed(2)} AU, and the radius, half of
              that, is {result.radiusAU.toFixed(2)} AU. One AU is {SOLAR_RADII_PER_AU.toFixed(0)} solar radii, so that is {Math.round(result.radiusSolarRadii)} solar radii.
            </p>
            {reachPrediction !== null && (
              <p style={paragraph}>
                <strong>Your guess.</strong> The white dashed zone is your guess from before the run. You guessed a range (inside Earth’s orbit, past Mars but not as far as
                Jupiter, or past Jupiter’s orbit), so it is drawn as a zone between orbits, not as one circle. It only marks where you guessed. It does not change the star,
                which comes from the measurements.
              </p>
            )}
            <p style={paragraph}>
              <strong>Where the real picture comes from.</strong> <em>Measured:</em> the star’s angle across, {BETELGEUSE.angularDiameterMas} milliarcseconds (Howell and others
              2025), and its distance, {BETELGEUSE.distancePc} parsecs (Joyce and others 2020); the paler band comes from the ranges of angle and distance the papers give.{' '}
              <em>Calculated here:</em> the radius, half the angle times the distance (Table 1), and the five orbits as circles at the planets’ standard distances (standard
              values, not taken from a paper). <em>Imagined for the question:</em> Betelgeuse in the Sun’s place. It is not there; the question asks what it would cover if it
              were. <em>Your guess:</em> the white zone, drawn from your answer only.
            </p>
            <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
              <strong>What to look for.</strong>
            </p>
            <LookForList items={lookForPictureOne.slice(0, stage >= 2 ? 3 : 2)} />
          </div>
        )}

        {stage >= 3 && (
          <div style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>
            <PictureTwo yours={done ? yoursFor : null} />
          </div>
        )}
        {stage >= 3 && (
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            <p style={paragraph}>
              <strong>How to read Picture 2.</strong> The orange disc is Betelgeuse, the cyan circle is the companion’s orbit and the cyan dots are the companion at four
              places on it; the companion itself is far too small to draw to scale. The picture looks down on the orbit from above, to the same scale as Picture 1 (the
              grey dashed circle is Jupiter’s orbit again, for comparison). From the Earth, shown by the blue arrow, the orbit is seen nearly edge-on, so the
              companion looks as if it moves from one side of the star to the other and back, passing behind and in front of it. <strong>Elongation</strong> is how far
              apart the two look on the sky, and it is greatest when the companion is at the side.
            </p>
            <p style={paragraph}>
              <strong>A worked moment.</strong> Kepler’s third law: the time for one orbit in years squared equals the distance in AU cubed, divided by the two masses added
              together in solar masses. Here {result.modelSeparationAU.toFixed(2)}³ ÷ ({BETELGEUSE.massSolar} + {COMPANION.massSolar}) = {working.periodSquared.toFixed(2)}, and the square root
              of that is {result.periodYears.toFixed(2)} years, which is {Math.round(result.periodDays).toLocaleString('en-US')} days.
            </p>
            <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
              <strong>What to look for.</strong>
            </p>
            <LookForList items={lookForPictureTwo} />
          </div>
        )}

        {stage >= 4 && (
          <div style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>
            <PictureThree stage={stage} yours={done ? yoursFor : null} guessAnswer={sigmaPrediction} />
          </div>
        )}
        {stage >= 4 && (
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
            <p style={paragraph}>
              <strong>How to read Picture 3.</strong> The <strong>lavender curve</strong> shows what noise alone does when there is nothing there to find: spots of many
              sizes, the small ones most often and the big ones rarely. The scale along the bottom is in <strong>sigma</strong>, how many give-or-takes bigger than the
              average noise a spot is. The <strong>yellow shaded tail</strong> is all the spots at least as strong as the reported one ({sigma} sigma), and its size
              compared with the whole curve is the chance that noise alone makes one: {chancePercent(sigma).toFixed(1)} percent, 1 time in {Math.round(oneInChance(sigma))}. This counts only spots that are too strong, not too weak, as in
              Experiment 1. The <strong>lime marker</strong> at 5 sigma is the usual bar for a discovery.
            </p>
            {stage >= 5 && (
              <p style={paragraph}>
                <strong>The five boxes</strong> (stage 5) are the five things the paper says were worked out beforehand and then found in the 2024 pictures. The{' '}
                <strong>brightness</strong> is given in <strong>magnitudes</strong>, the astronomers’ scale: five magnitudes fainter is exactly 100 times fainter, so {COMPANION.magnitudeDifference} magnitudes is about{' '}
                {Math.round(brightnessRatio(COMPANION.magnitudeDifference))} times fainter, the {Math.round(brightnessRatio(COMPANION.magnitudeDifference))} coming from 10 raised to the power of 0.4 × {COMPANION.magnitudeDifference}. A
                <strong> milliarcsecond</strong> is a thousandth of an arcsecond; 52 of them is the angle between the star and the companion on the sky.
              </p>
            )}
            <p style={paragraph}>
              <strong>A worked moment.</strong> The reported spot is {sigma} sigma. The chance of noise alone making a spot at least that strong is the area of the shaded
              tail, {chanceOfSigma(sigma).toFixed(4)}, and 1 ÷ {chanceOfSigma(sigma).toFixed(4)} = {oneInChance(sigma).toFixed(1)}, so about 1 time in {Math.round(oneInChance(sigma))}. At 5 sigma the same working gives 1 time in {millionsText(oneInChance(5))}.
            </p>
            {sigmaPrediction !== null && (
              <p style={paragraph}>
                <strong>Your guess.</strong> The white ring is your guess from before the run. A guess about “how often” has no place on this picture by itself, so it is drawn
                where on the curve a spot that often would sit: 0 sigma for 1 time in 2, about 1.5 sigma for 1 time in 15, about 5 sigma for 1 time in 3.5 million. It is only a
                marker for your guess. It does not change the curve.
              </p>
            )}
            <p style={paragraph}>
              <strong>Where the real picture comes from.</strong> <em>Measured:</em> the size of the reported spot, {sigma} sigma (Howell and others 2025). <em>Calculated here:</em>{' '}
              the bell curve, the shaded tail (the chance that noise alone makes a spot at least that strong, counting one direction only) and the chance at 5 sigma.{' '}
              <em>Imagined for the question:</em> “noise alone”: the curve asks what spots would look like if nothing were there. <em>Your guess:</em> the white ring, drawn from
              your answer only.
            </p>
            <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
              <strong>What to look for.</strong>
            </p>
            <LookForList items={lookForPictureThree.slice(0, stage >= 5 ? 3 : 2)} />
          </div>
        )}

        </div>

        {/* The controls (after the run): the distance, the two masses and the strength of the signal. They add a pink mark to each picture and fill Table 4. */}
        {done && (
          <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }}>
            <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
            <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> Above, you saw the published values. Here you can try other values for the distance, the two masses and the strength of the signal, and see each one beside the real value.
          </p>
            <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              Your predictions do not change the pictures or Table 4, because the results come from the physics, not from your guesses. These settings do: change one and watch the pink marks in the three pictures above, and Table 4 below, follow it. While every setting is on its published value, Table 4 says “the same” in every row, so change a setting to see it move. Each choice is a trial value: it shows what would
              happen with that number, and does not say that the real star or signal is like that. Drawing A, in this panel, shows each setting next to the real value, so you can see what a change does without scrolling up. The distance and the masses are values that the papers allow or report.
            </p>

            <p style={{ ...paragraph, fontWeight: 'bold' }}>How far away is Betelgeuse?</p>
            <ChoiceButtons options={DISTANCE_CHOICES} value={distanceChoice} onChange={setDistanceChoice} format={(v) => `${v} parsecs${v === BETELGEUSE.distancePc ? ' (the paper’s value)' : ''}`} />
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0 }}>
              At {distanceChoice} parsecs (about {Math.round(lightYears)} light-years) Betelgeuse’s radius is {mine.radiusAU.toFixed(2)} AU, and the planets inside it are{' '}
              {mine.planetsInside.join(', ')}. Jupiter’s orbit ({PLANETS[4].orbitAU} AU) is still outside. The size changes with the distance, and the answer to Prediction 1
              does not.
            </p>
            <div style={{ marginBottom: '1.25rem' }}>
              <DrawingStripRadius yours={yoursFor} guessReach={reachPrediction} />
            </div>

            <p style={{ ...paragraph, fontWeight: 'bold' }}>How heavy is Betelgeuse? (solar masses)</p>
            <ChoiceButtons options={BETELGEUSE_MASS_CHOICES} value={betelgeuseMassChoice} onChange={setBetelgeuseMassChoice} format={(v) => `${v}`} />
            <p style={{ ...paragraph, fontWeight: 'bold' }}>How heavy is the companion? (solar masses)</p>
            <ChoiceButtons
              options={COMPANION_MASS_CHOICES}
              value={companionMassChoice}
              onChange={setCompanionMassChoice}
              format={(v) => `${v}${v === 1.17 ? ' (Goldberg and others)' : v === COMPANION.massSolar ? ' (Howell and others)' : ''}`}
            />
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0 }}>
              With Betelgeuse at {betelgeuseMassChoice} and the companion at {companionMassChoice} solar masses, one orbit of radius {mine.modelSeparationAU.toFixed(2)} AU takes{' '}
              {mine.periodYears.toFixed(2)} years ({Math.round(mine.periodDays).toLocaleString('en-US')} days). Try the lightest and the heaviest companion with the same Betelgeuse:
              the time hardly changes. The masses are the papers’ estimates, and this experiment does not choose among them.
            </p>
            <div style={{ marginBottom: '1.25rem' }}>
              <DrawingStripOrbit yours={yoursFor} />
            </div>

            <p style={{ ...paragraph, fontWeight: 'bold' }}>How strong is the spot? (sigma)</p>
            <ChoiceButtons options={SIGMA_WHAT_IFS} value={sigmaChoice} onChange={setSigmaChoice} format={(v) => `${v} sigma${v === COMPANION.reportedSigma ? ' (as reported)' : ''}`} />
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: 0 }}>
              A spot of {sigmaChoice} sigma is made by noise alone about 1 time in {mine.oneIn < 1000 ? Math.round(mine.oneIn) : millionsText(mine.oneIn)} (counting one direction). This is a trial value:
              the real spot is {sigma} sigma.
            </p>
            <div style={{ margin: '1rem 0' }}>
              <DrawingStripSigma yours={yoursFor} guessAnswer={sigmaPrediction} />
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              <p style={paragraph}>
                <strong>How to read Drawing A.</strong> <strong>What it shows.</strong> Three short lines, one for each thing you can change above. On each line, the real value hangs below
                the line and your trial value stands above it, in pink. While every setting is on its published value, each pink mark sits straight above its real mark. Change a
                setting and only the pink mark moves.
              </p>
              <p style={paragraph}>
                <strong>The three lines.</strong>
              </p>
              <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
                <li>
                  <em>Radius, in AU.</em> How far out the star’s surface reaches. The five small ticks are the planets’ orbits, so you can see which orbits fall inside the star. It
                  follows “How far away is Betelgeuse?”.
                </li>
                <li>
                  <em>Orbit time, in years.</em> How long the companion would take to go round once. The pale band is the long cycle seen in Betelgeuse’s light,{' '}
                  {COMPANION.observedPeriodRangeDays[0].toLocaleString('en-US')} to {COMPANION.observedPeriodRangeDays[1].toLocaleString('en-US')} days (about{' '}
                  {(COMPANION.observedPeriodRangeDays[0] / DAYS_PER_YEAR).toFixed(1)} to {(COMPANION.observedPeriodRangeDays[1] / DAYS_PER_YEAR).toFixed(1)} years). It follows the two
                  mass controls. This line starts at 5 years, not 0, so that small differences can be seen.
                </li>
                <li>
                  <em>Sigma.</em> How strong the faint spot is, measured in give-or-takes above the noise. It follows “How strong is the spot?”. The lime tick at 5 sigma is the usual bar
                  for a discovery.
                </li>
              </ul>
              <p style={paragraph}>
                <strong>Your guesses.</strong> Your two guesses from before the run are drawn in white: Prediction 1 as a band on the radius line, Prediction 2 as a ring on the sigma line,
                as on Pictures 1 and 3. They do not move when you change a setting, because a guess is not a setting.
              </p>
              <p style={paragraph}>
                <strong>A worked moment.</strong> At {DISTANCE_CHOICES[2]} parsecs the star’s radius is half the angle times the distance: ½ × {BETELGEUSE.angularDiameterMas} ×{' '}
                {DISTANCE_CHOICES[2]} × 0.001 = {runBetelgeuseCompanion({ distancePc: DISTANCE_CHOICES[2] }).radiusAU.toFixed(2)} AU. On the radius line the pink mark moves from{' '}
                {result.radiusAU.toFixed(2)} AU to {runBetelgeuseCompanion({ distancePc: DISTANCE_CHOICES[2] }).radiusAU.toFixed(2)} AU, while the orange mark stays at{' '}
                {result.radiusAU.toFixed(2)} AU.
              </p>
              <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
                <strong>What to look for.</strong>
              </p>
              <LookForList items={lookForDrawingA} />
              <p style={paragraph}>
                These are trial values. They show what would happen with that number. They do not say that the real star or signal is like that.
              </p>
              <p style={{ ...paragraph, marginBottom: 0 }}>
                <strong>Where the real picture comes from.</strong> <em>Measured:</em> the star’s angle across, {BETELGEUSE.angularDiameterMas} milliarcseconds (Howell and others 2025), its
                distance, {BETELGEUSE.distancePc} parsecs (Joyce and others 2020), the reported spot, {COMPANION.reportedSigma} sigma, and the long cycle,{' '}
                {COMPANION.observedPeriodRangeDays[0].toLocaleString('en-US')} to {COMPANION.observedPeriodRangeDays[1].toLocaleString('en-US')} days (Dupree and others 2026; Goldberg and
                others 2024). <em>Calculated here:</em> the radius, the orbit time (from the model separation and the two masses) and the chance for each sigma. <em>Imagined for the
                question:</em> your trial values, and the star in the Sun’s place. <em>Your guess:</em> the white marks, drawn from your answers only.
              </p>
            </div>
          </div>
        )}

        {/* The results, shown only after the run completes: the status label, three tables, and the links kept back until now. Table 4, the learner's own numbers, comes
            with the controls, a later step. */}
        {done && (
          <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }}>
            <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
            <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> Here are the numbers behind the pictures, set out in tables, each with a short guide to reading it. Tables 1 to 3 and the check-up are the real numbers, so they never change with your guesses or with your settings in Part 2. Table 4 follows your settings in Part 2, and never your guesses.
          </p>
            <p style={{ ...paragraph, padding: '0.75rem 1rem', border: '2px solid var(--border-color, #ccc)', borderRadius: '8px', fontSize: '0.875rem' }}>
              <strong>Where this stands (as of December 2026).</strong> <strong>Settled:</strong> Betelgeuse is a red supergiant, near the end of its life.{' '}
              <strong>Strong evidence:</strong> it has a companion. Several independent signs agree with an orbit of about 6 years, and a new image from ESO’s Very Large
              Telescope (July 2026) is described by ESO as the strongest evidence yet. No view has yet been confirmed by a second look. <strong>Open:</strong> the companion’s
              mass and its exact nature. Estimates differ: about 1.2 solar masses (Goldberg and others 2024, a minimum from the star’s wobble), about 1.4 to 2.0 (Howell and
              others 2025) and about two to three (ESO’s announcement of 28 July 2026). One analysis of ultraviolet light excludes masses above about 1.5 (Goldberg and others
              2025), so the newest claim and that limit sit uneasily together, and we did not find a paper that sets them side by side. ESO says a second look, about a year
              later and on the other side of the star, is still needed. The next good chance to see the companion directly is 26 November 2027 (from Howell and others 2025).
            </p>
            <div style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              <p style={{ margin: '0 0 0.5rem' }}>
                <strong>Your predictions, beside the results.</strong> Before the run you made two predictions. Here they are again, each with the place on this page where its
                number appears. Compare them yourself. The tutor will go through them with you after the tables.
              </p>
              <p style={{ margin: '0 0 0.5rem' }}>
                <strong>Prediction 1: how big?</strong> You predicted: <strong>{REACH_CHOICES.find((c) => c.value === reachPrediction)?.label}</strong>. The question was how far out
                Betelgeuse’s surface would reach if it replaced the Sun. Its number is in Table 1, in the rows “Radius” and “Planets inside the star”.
              </p>
              <p style={{ margin: 0 }}>
                <strong>Prediction 2: how strong is the hint?</strong> You predicted: <strong>{SIGMA_CHOICES.find((c) => c.value === sigmaPrediction)?.label}</strong>. The question was
                how often noise alone would make a spot at least as strong as the reported one. Its number is in the check-up table, in the row “How clear the faint spot is”, and in
                Picture 3.
              </p>
            </div>
            <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              <strong>How to read these results.</strong> Think of these tables as a set of test results, and this section as the doctor explaining them. Betelgeuse is a
              very large, aging star. Some astronomers think a smaller star orbits inside its outer layers. We cannot photograph that star clearly, so the evidence comes as
              numbers. None of the numbers is a picture of the companion. Each is one clue. The question to keep in mind is:{' '}
              <strong>do the clues agree with each other, and how strong is each one?</strong>
            </p>
            <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              First comes a short check-up that sets what we would expect beside what was found. Then each table has a plain-words note under it. The experiment explains what
              each number means. It does not decide for you what the evidence adds up to. The tutor will help you with that, after the tables. The “Words and formulas” box
              now has the formulas worked with these numbers.
            </p>

            <p style={{ marginBottom: '0.25rem' }}>
              <strong>The check-up: what we would expect, and what was found</strong>
            </p>
            <ResultsTable
              head={['What was checked', 'What we would expect', 'What was found', 'What this tells us']}
              minWidth={640}
              rows={[
                [
                  'How long one orbit takes',
                  `${result.periodYears.toFixed(2)} years (${Math.round(result.periodDays).toLocaleString('en-US')} days), worked out here from the size of the orbit and the stars’ weight with Kepler’s third law`,
                  `A long cycle in Betelgeuse’s brightness and motion of about ${COMPANION.observedPeriodRangeDays[0].toLocaleString('en-US')} to ${COMPANION.observedPeriodRangeDays[1].toLocaleString('en-US')} days`,
                  `Close: within ${Math.ceil(periodAgreementPercent(result.periodDays))} percent of every value quoted. The orbit and the cycle fit together.`,
                ],
                [
                  'How big the orbit is',
                  `${result.modelSeparationAU.toFixed(2)} AU, from the orbit model`,
                  `${result.separationFromAngleAU.toFixed(2)} AU, from the angle between the two stars on the sky`,
                  `Close: only ${Math.abs(separationMismatchPercent(BETELGEUSE.distancePc)).toFixed(1)} percent apart. Two different routes give almost the same length.`,
                ],
                [
                  'How clear the faint spot is (the row for Prediction 2)',
                  'A detection that stands well clear of the noise',
                  `A spot at ${COMPANION.reportedSigma} sigma. Noise alone would make one this strong about 1 time in ${Math.round(oneInChance(COMPANION.reportedSigma))}`,
                  'Weak on its own. It is a hint, not a clear picture.',
                ],
                [
                  'How heavy the companion is',
                  'One agreed value',
                  `Four claims from different methods: ${COMPANION_MASS_CLAIMS.goldberg2024MSini}, about ${COMPANION_MASS_CLAIMS.howell2025.likeliest}, “not above about ${COMPANION_MASS_CLAIMS.goldberg2025UpperLimit}” and “${COMPANION_MASS_CLAIMS.eso2026.range[0]} to ${COMPANION_MASS_CLAIMS.eso2026.range[1]}” solar masses`,
                  'Not settled. The methods have not been reconciled.',
                ],
              ]}
            />
            <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              A doctor reads each result against a reference. Here the reference is what the same physics predicts. Two rows agree, one is weak and one is unsettled. That is
              why the status label says “Strong evidence” for the companion, but “Open” for its mass.
            </p>

            <p style={{ marginBottom: '0.25rem' }}>
              <strong>Table 1: how big is Betelgeuse?</strong>
            </p>
            <ResultsTable
              head={['Quantity', 'Value', 'Where it comes from']}
              minWidth={560}
              rows={[
                ['Angular size across', `${BETELGEUSE.angularDiameterMas} milliarcseconds`, 'Howell and others 2025: 40 ± 1.4 (2020) and 41 ± 1.2 (2024); the 2024 value is used'],
                ['Distance', `${BETELGEUSE.distancePc} parsecs (about ${Math.round(BETELGEUSE.distancePc * LIGHT_YEARS_PER_PARSEC)} light-years)`, `Joyce and others 2020: 168 (+27, −15); the range ${BETELGEUSE.distanceRangePc[0]} to ${BETELGEUSE.distanceRangePc[1]} parsecs is used. NASA’s page says about 700 light-years, so estimates differ`],
                ['Radius (the row for Prediction 1)', `${result.radiusAU.toFixed(2)} AU = ${Math.round(result.radiusSolarRadii)} solar radii`, 'worked out here: ½ × angle × distance'],
                ['Joyce and others’ own radius', `${BETELGEUSE.joyceRadiusSolarRadii} solar radii (+116, −62)`, 'Joyce and others 2020, for comparison'],
                ['Range of radius the papers allow', `${range.min.toFixed(2)} to ${range.max.toFixed(2)} AU`, 'smallest angle at the smallest distance to largest angle at the largest'],
                ['Planets inside the star (centre at the Sun) (the row for Prediction 1)', result.planetsInside.join(', '), `Jupiter’s orbit (${PLANETS[4].orbitAU} AU) is outside it, even at the largest radius`],
              ]}
            />

            <div style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              <strong>What this table tells us.</strong>
              <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
                <li>
                  <strong>Where the size comes from.</strong> We can’t hold a ruler to a star, so we use its angle and its distance. Betelgeuse looks{' '}
                  {BETELGEUSE.angularDiameterMas} milliarcseconds wide. That is about the width of a human hair seen from about{' '}
                  {(Math.round(distanceToLookThisWideMetres(HAIR_WIDTH_MM, BETELGEUSE.angularDiameterMas) / 10) * 10).toLocaleString('en-US')} metres away, roughly three and a half
                  football pitches. It is {BETELGEUSE.distancePc} parsecs, about {Math.round(BETELGEUSE.distancePc * LIGHT_YEARS_PER_PARSEC)} light-years, away.
                </li>
                <li>
                  <strong>What it means.</strong> Radius = ½ × angle × distance = {result.radiusAU.toFixed(2)} AU, or about{' '}
                  {(Math.round(result.radiusSolarRadii / 10) * 10).toLocaleString('en-US')} times the Sun’s radius. If Betelgeuse were placed where our Sun is, its surface
                  would reach past Mercury, Venus, Earth and Mars. Jupiter, at {PLANETS[4].orbitAU} AU, would still be outside it.
                </li>
                <li>
                  <strong>Why it matters.</strong> The size sets the scale for everything else in the experiment. An orbit of about {result.modelSeparationAU.toFixed(1)} AU means
                  the companion would be circling at about {result.separationInBetelgeuseRadii.toFixed(1)} star-radii from the centre. That is outside the surface of the simple ball we draw, but a real supergiant’s thin outer atmosphere reaches far beyond its visible edge, so the companion would still be moving through it.
                </li>
                <li>
                  <strong>How sure is it?</strong> The distance is the weakest number. The papers allow {BETELGEUSE.distanceRangePc[0]} to {BETELGEUSE.distanceRangePc[1]} parsecs,
                  which puts the radius anywhere from about {range.min.toFixed(1)} to {range.max.toFixed(1)} AU. Across that whole range, Jupiter stays outside.
                </li>
              </ul>
            </div>

            <p style={{ margin: '1.5rem 0 0.25rem' }}>
              <strong>Table 2: the companion’s orbit.</strong>
            </p>
            <ResultsTable
              head={['Quantity', 'Value', 'Where it comes from']}
              minWidth={560}
              rows={[
                ['Separation from the angle', `${COMPANION.separationMas} milliarcseconds = ${result.separationFromAngleAU.toFixed(2)} AU`, 'Howell and others 2025 (angle), worked out here (× distance)'],
                ['Model separation', `${COMPANION.modelSeparationSolarRadii} solar radii = ${result.modelSeparationAU.toFixed(2)} AU = ${result.separationInBetelgeuseRadii.toFixed(2)} Betelgeuse radii`, 'Goldberg and others 2024: 1850 ± 70 solar radii; Dupree and others 2026: 2.3 radii'],
                ['Time for one orbit (Kepler)', `${result.periodYears.toFixed(2)} years = ${Math.round(result.periodDays).toLocaleString('en-US')} days`, `worked out here with Betelgeuse ${BETELGEUSE.massSolar} and the companion ${COMPANION.massSolar} solar masses`],
                ['The long cycle that was observed', `${COMPANION.observedPeriodRangeDays[0].toLocaleString('en-US')} to ${COMPANION.observedPeriodRangeDays[1].toLocaleString('en-US')} days (about 6 years)`, 'about 2,000 (Dupree and others 2026), about 2,100 (the CfA release), 2,170 (Goldberg and others 2024), “about 6 years” (Howell and others 2025)'],
                ['Orbit time against the observed cycle', `within ${Math.ceil(periodAgreementPercent(result.periodDays))} percent of every value quoted`, 'worked out here'],
                ['Companion mass, estimate 1', '1.17 solar masses (M sin i), with an uncertainty of ± 0.7', 'Goldberg and others 2024, from the long cycle and the star’s velocities (M sin i is the mass times the sine of the tilt of the orbit; it is the least the mass can be)'],
                ['Companion mass, estimate 2', `between 1.4 and 2.0, likeliest ${COMPANION.massSolar} solar masses`, 'Howell and others 2025, from a star-model (isochrone) analysis, assuming a 10-million-year age'],
                ['Companion mass, a limit', 'masses above about 1.5 solar masses excluded', 'Goldberg and others 2025, far-ultraviolet Hubble spectra'],
                ['Companion mass, estimate 3', 'around two to three times the mass of the Sun', 'ESO, 28 July 2026 (the release for Montargès and others, VLT/SPHERE; the paper was not read)'],
              ]}
            />

            <div style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              <strong>What this table tells us.</strong>
              <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
                <li>
                  <strong>Two routes to one length.</strong> The angle on the sky gives a separation of {result.separationFromAngleAU.toFixed(2)} AU. The orbit model gives{' '}
                  {result.modelSeparationAU.toFixed(2)} AU. Different methods, nearly the same answer.
                </li>
                <li>
                  <strong>What the orbit time means.</strong> Kepler’s third law links the size of an orbit to how long it takes. For {result.modelSeparationAU.toFixed(2)} AU around
                  stars weighing about {(BETELGEUSE.massSolar + COMPANION.massSolar).toFixed(1)} Suns together, one lap takes {result.periodYears.toFixed(2)} years. Astronomers saw a
                  long cycle of about {COMPANION.observedPeriodRangeDays[0].toLocaleString('en-US')} to {COMPANION.observedPeriodRangeDays[1].toLocaleString('en-US')} days (roughly 6
                  years). Think of a pendulum clock whose swing and a second clock’s tick land on nearly the same beat.
                </li>
                <li>
                  <strong>Why it matters.</strong> A calculated orbit time that matches an observed cycle is a reason to take the companion seriously. It is not proof, because
                  something else in the star could repeat on a similar schedule.
                </li>
                <li>
                  <strong>The four masses.</strong> They come from different methods and give different answers. That is a real open question, not an error in the table.
                </li>
              </ul>
            </div>

            <p style={{ margin: '1.5rem 0 0.25rem' }}>
              <strong>Table 3: the evidence so far.</strong> Each source’s own words are in quotation marks.
            </p>
            <ResultsTable
              head={['Source', 'What was looked at', 'What was found (the source’s words)', 'Date']}
              minWidth={640}
              rows={[
                ['Goldberg and others', 'Betelgeuse’s long cycle in its brightness and its velocities', 'a companion of about 1.17 solar masses at about 1850 solar radii explains the 2,170-day cycle; the authors discuss “what would be required to confirm” it', 'August 2024'],
                ['Howell and others', 'speckle pictures, 2020 and 2024', '“probable” detection; the spot is about 1.5 sigma', 'July 2025'],
                ['Goldberg and others; O’Grady and others', 'far-ultraviolet and X-ray light from the companion’s place', 'no companion light seen; “exclude masses above ≳1.5 M☉”; an accreting compact object excluded; “likely a low-mass YSO” (a young star)', 'May 2025 (revised September 2025)'],
                ['Dupree and others', 'spectra of Betelgeuse’s atmosphere (the CfA release: Hubble and two ground observatories, nearly eight years)', '“a trailing and expanding wake”, repeating with the cycle; the CfA release calls it “direct evidence”', 'January 2026'],
                ['Matthews and others', 'Betelgeuse’s shape in radio waves (VLA and ALMA)', 'a link between the star’s shape and the orbit, “consistent with” the companion disturbing the atmosphere', 'August 2026'],
              ]}
            />

            <div style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              <strong>What this table tells us.</strong>
              <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
                <li>
                  <strong>One row per team</strong>, with the team’s own cautious words in quotation marks.
                </li>
                <li>
                  <strong>What it means.</strong> The rows do not all say the same thing. One team found a faint spot at {COMPANION.reportedSigma} sigma. Another saw no light from
                  the companion’s place, which is what a faint star would give. Another saw a “wake” in the star’s atmosphere that repeats with the cycle.
                </li>
                <li>
                  <strong>Why it matters.</strong> The case rests on several different kinds of clue pointing the same way, not on one strong result. Whether they add up is the
                  question the tutor will help you think through.
                </li>
              </ul>
            </div>

            <p style={{ margin: '1.5rem 0 0.25rem' }}>
              <strong>Table 4: your own numbers, checked against the published ones.</strong> It follows the settings above.
            </p>
            <ResultsTable
              head={['Quantity', 'Your value', 'Published value', 'How yours compares', 'How it was worked out']}
              minWidth={900}
              rows={[
                [
                  'Distance',
                  `${distanceChoice} parsecs (about ${Math.round(lightYears)} light-years)`,
                  `${BETELGEUSE.distancePc} parsecs; the papers allow ${BETELGEUSE.distanceRangePc[0]} to ${BETELGEUSE.distanceRangePc[1]}`,
                  isSame(cmp.distancePercent)
                    ? 'The same as the published value.'
                    : `Inside the range the papers allow; ${pct(cmp.distancePercent)} percent ${cmp.distancePercent > 0 ? 'farther' : 'nearer'} than the published value.`,
                  'a trial value within the range of Joyce and others 2020',
                ],
                [
                  'Radius of Betelgeuse',
                  `${mine.radiusAU.toFixed(2)} AU = ${Math.round(mine.radiusSolarRadii)} solar radii`,
                  `${result.radiusAU.toFixed(2)} AU (${Math.round(result.radiusSolarRadii)} solar radii)`,
                  isSame(cmp.radiusPercent) ? 'The same as the published radius.' : `${pct(cmp.radiusPercent)} percent ${cmp.radiusPercent > 0 ? 'bigger' : 'smaller'} than the published radius.`,
                  `½ × ${BETELGEUSE.angularDiameterMas} × ${distanceChoice} × 0.001`,
                ],
                [
                  'Planets inside the star',
                  mine.planetsInside.join(', '),
                  result.planetsInside.join(', '),
                  cmp.planetsSame ? 'The same planets are inside.' : `Different: ${mine.planetsInside.join(', ')}.`,
                  `Jupiter (${PLANETS[4].orbitAU} AU) is outside`,
                ],
                [
                  'Separation from the angle',
                  `${mine.separationFromAngleAU.toFixed(2)} AU`,
                  `${result.separationFromAngleAU.toFixed(2)} AU (at ${BETELGEUSE.distancePc} parsecs)`,
                  isSame(cmp.separationFromAnglePercent)
                    ? 'The same.'
                    : `${pct(cmp.separationFromAnglePercent)} percent ${cmp.separationFromAnglePercent > 0 ? 'longer' : 'shorter'} than the published value.`,
                  `${COMPANION.separationMas} × ${distanceChoice} × 0.001`,
                ],
                [
                  'Model separation',
                  `${mine.modelSeparationAU.toFixed(2)} AU`,
                  `${result.modelSeparationAU.toFixed(2)} AU`,
                  'The same. It does not depend on the distance.',
                  'from the orbit model',
                ],
                [
                  'The two compared',
                  `${mismatch >= 0 ? '+' : '−'}${Math.abs(mismatch).toFixed(1)} percent`,
                  `${cmp.publishedMismatchPercent >= 0 ? '+' : '−'}${Math.abs(cmp.publishedMismatchPercent).toFixed(1)} percent`,
                  isSame(cmp.mismatchPercent - cmp.publishedMismatchPercent)
                    ? 'The same as the published pair.'
                    : `The two routes are ${pct(cmp.mismatchPercent)} percent apart, against ${Math.abs(cmp.publishedMismatchPercent).toFixed(1)} percent for the published values: they agree ${Math.abs(cmp.mismatchPercent) < Math.abs(cmp.publishedMismatchPercent) ? 'better' : 'less well'}.`,
                  mismatch >= 0 ? 'the angle gives the longer length' : 'the angle gives the shorter length',
                ],
                [
                  'Orbit radius in Betelgeuse radii',
                  mine.separationInBetelgeuseRadii.toFixed(2),
                  result.separationInBetelgeuseRadii.toFixed(2),
                  isSame(cmp.separationInRadiiPercent) ? 'The same.' : `${pct(cmp.separationInRadiiPercent)} percent ${cmp.separationInRadiiPercent > 0 ? 'larger' : 'smaller'} than the published value.`,
                  'the model separation over the radius at your distance',
                ],
                [
                  'Masses',
                  `Betelgeuse ${betelgeuseMassChoice}, companion ${companionMassChoice} solar masses`,
                  `Betelgeuse ${BETELGEUSE.massSolar}, companion ${COMPANION.massSolar}`,
                  `Betelgeuse: ${massWord(cmp.betelgeuseMass)} the published mass. Companion: ${massWord(cmp.companionMass)} the published mass. Both are inside the range of the papers’ estimates.`,
                  'the papers’ estimates; not a claim about the real stars',
                ],
                [
                  'Time for one orbit',
                  `${mine.periodYears.toFixed(2)} years = ${Math.round(mine.periodDays).toLocaleString('en-US')} days`,
                  `${publishedDays} days (${result.periodYears.toFixed(2)} years); the observed cycle is ${rangeText}`,
                  `${cmp.periodOutsideByDays === 0 ? 'Inside the observed range.' : `Outside the observed range, ${Math.round(Math.abs(cmp.periodOutsideByDays))} days ${cmp.periodOutsideByDays > 0 ? 'above' : 'below'} its edge.`} ${
                    isSame(cmp.periodDaysDifference)
                      ? `The same as the published ${publishedDays} days.`
                      : `${Math.round(Math.abs(cmp.periodDaysDifference))} days ${cmp.periodDaysDifference > 0 ? 'longer' : 'shorter'} than the published ${publishedDays} days.`
                  }`,
                  `Kepler’s third law with your masses`,
                ],
                [
                  'Strength of the spot',
                  `${sigmaChoice} sigma`,
                  `${COMPANION.reportedSigma} sigma (1 time in ${publishedOneIn})`,
                  cmp.sigmaSame
                    ? 'The same as the published spot.'
                    : `${sigmaChoice > COMPANION.reportedSigma ? 'Stronger' : 'Weaker'} than the published spot: noise alone makes one this strong 1 time in ${oneInText(mine.oneIn)}, against 1 in ${publishedOneIn}.`,
                  `noise alone makes one at least that strong 1 time in ${oneInText(mine.oneIn)}`,
                ],
              ]}
            />

            <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              <strong>What this table tells us.</strong> It shows how each number moves when you change the distance, the masses or the strength of the spot. Ask yourself:{' '}
              <em>which of the findings above still hold when I change the inputs, and which do not?</em> A finding that holds across many trial values is sturdier than one that
              depends on a single choice.
            </p>

            <div style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
              <p style={{ margin: '0 0 0.5rem' }}>
                <strong>What your numbers show.</strong>{' '}
                {allPublished && 'Your settings are the published values, so every row matches the published column. Change a setting above and watch which rows move.'}
              </p>
              {!isSame(cmp.distancePercent) && (
                <p style={{ margin: '0 0 0.5rem' }}>
                  At {distanceChoice} parsecs the radius is {mine.radiusAU.toFixed(2)} AU, {pct(cmp.radiusPercent)} percent {cmp.radiusPercent > 0 ? 'bigger' : 'smaller'} than the
                  published value{cmp.planetsSame ? '; the same planets are inside it' : `; the planets inside it are now ${mine.planetsInside.join(', ')}`}. The orbit time does not
                  change, because the model orbit is a length, not an angle. But the separation worked out from the angle is now {mine.separationFromAngleAU.toFixed(2)} AU,{' '}
                  {pct(cmp.separationVsModelPercent)} percent {cmp.separationVsModelPercent > 0 ? 'longer' : 'shorter'} than the model’s {mine.modelSeparationAU.toFixed(2)} AU, so the two
                  routes agree {Math.abs(cmp.mismatchPercent) < Math.abs(cmp.publishedMismatchPercent) ? 'better' : 'less well'} than before: {pct(cmp.mismatchPercent)} percent apart,
                  against {Math.abs(cmp.publishedMismatchPercent).toFixed(1)}.
                </p>
              )}
              {massesChanged && (
                <p style={{ margin: '0 0 0.5rem' }}>
                  With these masses one orbit takes {Math.round(mine.periodDays).toLocaleString('en-US')} days, {pct(cmp.periodPercent)} percent{' '}
                  {cmp.periodPercent > 0 ? 'longer' : 'shorter'} than the published {publishedDays}. That is{' '}
                  {cmp.periodOutsideByDays === 0
                    ? `inside the observed range of ${rangeText}`
                    : `outside the observed range, ${Math.round(Math.abs(cmp.periodOutsideByDays))} days ${cmp.periodOutsideByDays > 0 ? 'above' : 'below'} its edge`}
                  . The masses change the orbit time only a little; the distance does not change it at all.
                </p>
              )}
              {!cmp.sigmaSame && (
                <p style={{ margin: '0 0 0.5rem' }}>
                  A spot of {sigmaChoice} sigma would be made by noise alone about 1 time in {oneInText(mine.oneIn)}, against 1 in {publishedOneIn} for the real spot. This is a trial
                  value: the real spot is {COMPANION.reportedSigma} sigma.
                </p>
              )}
              <p style={{ margin: 0 }}>
                These are trial values. They show how the checks respond when a number changes. They do not say that the real star or the real signal is like this.
              </p>
            </div>

            <p style={{ margin: '1.5rem 0 0.5rem' }}>
              <strong>The papers behind these results.</strong> Kept until now, so that they did not give away the predictions. Links open in a new tab.
            </p>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
              <li>
                <ExternalLink href="https://www.eso.org/public/news/eso2611/">ESO: astronomers find strongest evidence yet that Betelgeuse has a companion</ExternalLink> (28 July 2026): ESO’s
                account of a new VLT/SPHERE image and a mass of about two to three Suns, with its call for a second look. It is a press release, not the paper (Montargès and others,
                Astronomy &amp; Astrophysics, 2026), which we have not read.
              </li>
              <li>
                <ExternalLink href="https://arxiv.org/abs/2507.15749">Howell and others, “The probable direct-imaging detection of the stellar companion to Betelgeuse”</ExternalLink>{' '}
                (The Astrophysical Journal Letters, 2025): the speckle pictures. Also <ExternalLink href="https://iopscience.iop.org/article/10.3847/2041-8213/adeaaf">the journal’s page</ExternalLink>.
              </li>
              <li>
                <ExternalLink href="https://arxiv.org/abs/2408.09089">Goldberg, Joyce and Molnár, “A buddy for Betelgeuse”</ExternalLink> (2024): the long cycle as the sign of a companion.
              </li>
              <li>
                <ExternalLink href="https://arxiv.org/abs/2505.18375">Goldberg and others, “Betelgeuse, Betelgeuse, Betelgeuse, Betel-buddy?”</ExternalLink> (2025): the Hubble ultraviolet limits.
              </li>
              <li>
                <ExternalLink href="https://arxiv.org/abs/2505.18376">O’Grady and others, “Betelgeuse’s buddy: X-ray constraints”</ExternalLink> (2025): the X-ray limits.
              </li>
              <li>
                <ExternalLink href="https://arxiv.org/abs/2601.00470">Dupree and others, “Betelgeuse: detection of the expanding wake of the companion star”</ExternalLink> (2026): the wake.
              </li>
              <li>
                <ExternalLink href="https://arxiv.org/abs/2608.02847">Matthews and others, “New spatially resolved observations of Betelgeuse from the VLA and ALMA”</ExternalLink> (2026): the radio shape.
              </li>
              <li>
                <ExternalLink href="https://arxiv.org/abs/2006.09837">Joyce and others, “Standing on the shoulders of giants”</ExternalLink> (The Astrophysical Journal, 2020): Betelgeuse’s distance, radius and mass.
              </li>
            </ul>
          </div>
        )}

        {/* The tutor, after the results: observe, compare with the predictions, a conceptual question, then the explanation. */}
        {done && reachPrediction !== null && sigmaPrediction !== null && (
          <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
            <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
            <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You have now seen the pictures and the tables. This last part is a short conversation with a tutor, to help you make sense of them.
          </p>
            <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
              <li>
                <strong>Three questions, one at a time.</strong> First, the tutor asks what you see in Pictures 1 and 2. Second, it asks you to compare your own guesses (the white marks) with the real results. Third, it asks one bigger question, about what would make you trust the claim of a companion more, and what would make you wait. Type a few words for each. Nothing is graded, and a short answer is fine.
              </li>
              <li>
                <strong>No verdict until you have replied.</strong> The tutor will not say whether your guesses matched until you have answered all three, so you can think it through first.
              </li>
            </ul>
            <BetelgeuseCompanionTutor reachPrediction={reachPrediction} sigmaPrediction={sigmaPrediction} onExplained={() => {
              setExplained(true)
              onTutorComplete?.()
            }} />
          </div>
        )}
        {done && explained && <BetelgeuseCompanionFieldGuide />}
      </div>
    </div>
  )
}
