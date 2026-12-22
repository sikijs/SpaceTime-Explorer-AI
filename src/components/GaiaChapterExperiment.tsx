import { useEffect, useState, type ReactNode } from 'react'
import { GAIA_TECH, GUESS_STAR_PARSEC, REACH_CHOICES, SHIFT_CHOICES, type ReachChoiceId, type ShiftChoiceId } from '../physics/gaiaChapter'
import { EvidenceHookBox } from './EvidenceHookBox'
import { lowerFirst } from './ChandraChapterPictures'
import { GaiaChapterPartTwo, TRIAL_START, type TrialState } from './GaiaChapterPartTwo'
import { GaiaChapterResults } from './GaiaChapterResults'
import { GaiaChapterTutor } from './GaiaChapterTutor'
import { GaiaChapterWordsBox } from './GaiaChapterWordsBox'
import { GaiaDrawing, PictureReach, pictureReachCaption, PictureShift, pictureShiftCaption } from './GaiaChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 4: Gaia, the yearly shift and the map of the Milky Way (docs/experiments/our-eyes-in-space/chapter-04-gaia.md).
// BUILD STEP 8 (2026-12-22): the complete-flow check; the temporary build note is removed. BUILD STEP 7 (2026-12-22): the field guide (GaiaChapterFieldGuide, shown by the tutor after its explanation). BUILD STEP 6 (2026-12-22): Part 4, the tutor (GaiaChapterTutor). BUILD STEP 5 (2026-12-22): Part 3, the results (GaiaChapterResults). BUILD STEP 4 (2026-12-22): Part 2 (the controls and the two drawings, in GaiaChapterPartTwo). BUILD STEP 3 (2026-12-22): Picture 2 (the reach) and the second guess's mark, with a two-stage run. BUILD STEP 2 (2026-12-22): the introduction (the opening fact, the question, "Meet Gaia", a labelled drawing, "Gaia at a glance", the idea of parallax, "How Gaia works, step by step", the new words, the assumptions
// and the neutral links), the "Words and formulas" box, and Part 1 (both guesses, Run, Start over, Picture 1 and its caption). Picture 2, Parts 2 to 4 and the field guide come in steps 3 to 7.
// All learner-facing wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1). Nothing before the run gives either answer, because the predictions ask for exactly that (CLAUDE.md §12):
// the introduction gives no shift for any star, says nothing of "less than one arcsecond", gives no formula and no precision figure beyond the one the second prediction states; the links that do are shown only after the run.
// Presentation only: the timer paces the display; no number depends on it (CLAUDE.md §11).

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const t = GAIA_TECH
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')

// A wide table scrolls sideways inside its own box on a narrow screen, with nothing to show that it does; this line says so (as in Chapter 0).
function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}
const STAGE_MS = 1600
const LAST_STAGE = 2
const STAGE_NAMES = ['', 'How big is the shift', 'How far can Gaia reach']
const STAGE_LINES = [
  '',
  'Picture 1 is being drawn: the two scales, the nearest star for comparison, the real shift of the star you guessed about, and then your guess for Prediction 1.',
  'Picture 2 is being drawn: the distance of a star whose shift is as small as Gaia’s smallest, the ruler of shifts beside ESA’s predicted errors, and then your guess for Prediction 2.',
]

interface GaiaChapterExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

export function GaiaChapterExperiment({ onComplete, onTutorComplete }: GaiaChapterExperimentProps) {
  const [shiftGuess, setShiftGuess] = useState<ShiftChoiceId | null>(null)
  const [reachGuess, setReachGuess] = useState<ReachChoiceId | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const [trial, setTrial] = useState<TrialState>(TRIAL_START)
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const bothGuessed = shiftGuess !== null && reachGuess !== null
  const chosen = (shiftGuess !== null ? 1 : 0) + (reachGuess !== null ? 1 : 0)

  // Presentation only: advances one stage at a time. The numbers do not depend on this timer (CLAUDE.md §11).
  useEffect(() => {
    if (status !== 'running') return
    const timer = window.setTimeout(() => {
      if (stage < LAST_STAGE) setStage(stage + 1)
      else {
        setStatus('complete')
        onComplete?.()
      }
    }, STAGE_MS)
    return () => window.clearTimeout(timer)
  }, [status, stage, onComplete])

  const run = () => {
    setStage(1)
    setStatus('running')
  }
  const startOver = () => {
    setShiftGuess(null)
    setReachGuess(null)
    setStatus('idle')
    setStage(0)
    setTrial(TRIAL_START)
  }

  return (
    <div>
      <h2>Gaia: the Yearly Shift and the Map of the Milky Way</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox testId="gaia-chapter-hook" title="The same trick as your two eyes" source="ESA, “Parallax” (esa.int, 14 June 2013), and ESA, “How does Gaia study the Milky Way?” (esa.int, 15 August 2025).">
            <p style={{ ...paragraph, marginBottom: '0.75rem' }}>
              <em>
                Hold a finger out in front of your face and close one eye, then the other. Your finger seems to jump against the wall behind it. Gaia, a telescope in space, did the same thing with the whole of Earth’s orbit, once for each of about two billion stars. It is the most direct way there is to find out how far away a star is.
              </em>
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>The question.</strong> How big is the jump of a star, and how well must a telescope measure it to tell how far away the star is?
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> You will guess how big the yearly shift of a star at a given distance is, and how far away a star would be if its shift were as small as the smallest Gaia can measure. Then you will run the experiment, compare the numbers with your guesses, and try other distances and other precisions yourself.
          </p>

          <p style={paragraph}>
            <strong>Meet Gaia.</strong> Gaia was a telescope of the European Space Agency (ESA) for measuring the positions of stars. It was launched on {t.launchDate} on a {t.rocket} rocket. It flew to L2, the spot about 1.5 million kilometres from Earth, on the side away from the Sun, that Chapter 0 introduced, and looped slowly round it. ESA’s mission page says it made “more than three trillion observations” of “two billion stars” before its science observing ended on {t.observingEnd}. Gaia did not take pretty pictures. It measured where each star is, how it moves, how bright it is and
            what colour it is, again and again, so that a three-dimensional map of our part of the Milky Way could be made.
          </p>

          <figure data-testid="gaia-intro-picture" style={{ margin: '1rem 0', padding: 0 }}>
            <GaiaDrawing />
            <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }}>
              <strong>
                A labelled drawing of Gaia, drawn for this page. At the bottom is the sunshield with its solar panels, facing the Sun. Above it are the service module and a ring-shaped payload module that holds the two telescopes and the one camera they share. The orange dashed lines are the two lines of sight, and the small diagram at the top right shows the angle between them.
              </strong>{' '}
              <em>
                Drawn by this page from ESA’s descriptions: the Gaia factsheet, ESA’s “Payload module” and “Focal plane” pages and the captions of ESA’s own spacecraft diagrams on sci.esa.int (credits “ESA/AOES Medialab” and “ESA/ATG medialab”, shown as “All rights reserved” or with no licence line), which are linked, not copied.
              </em>
              <br />
              <strong>How to read this drawing.</strong>
              <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
                <li>
                  <strong>Each numbered label</strong> names one part. The numbers are the steps of “How Gaia works” below, so you can follow the spacecraft from the Sun side to the sky side.
                </li>
                <li>
                  <strong>The yellow arrows</strong> are sunlight. <strong>The two orange dashed lines</strong> are the two lines of sight, one for each telescope. <strong>The short orange lines</strong> are light from each telescope’s mirror going to the shared camera (simplified).
                </li>
                <li>
                  <strong>The grey ovals</strong> are the telescopes’ mirrors, and <strong>the violet bar</strong> is the camera, the focal plane. <strong>The box at the top right</strong> shows the angle between the two lines of sight, {t.basicAngleDegrees} degrees.
                </li>
                <li>
                  <strong>Not to scale.</strong> Shapes are simplified, and the angles and sizes are only for clarity.
                </li>
              </ul>
              <strong>Where the real picture comes from.</strong> Drawn for this page from ESA’s descriptions, not a photograph and not ESA’s picture. Nothing in it is calculated. The two telescopes, the shared focal plane and the {t.basicAngleDegrees}° angle between the lines of sight are ESA’s. The ring shape, the sizes and the way the light is folded to the camera are this page’s own simplification.
            </figcaption>
          </figure>

          <div data-testid="gaia-intro-detail">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>Gaia at a glance.</strong>
            </p>
            <ResultsTable
              minWidth={620}
              head={['What', 'The facts', 'Where it comes from']}
              rows={[
                ['Launched', `${t.launchDate}, on a ${t.rocket} rocket. (No page read gives the launch site.)`, 'ESA Gaia factsheet (15 August 2025)'],
                ['Where it flew', 'A Lissajous-type orbit (a slow looping path) around L2, the Sun-Earth point on the far side of Earth from the Sun.', 'ESA factsheet; sci.esa.int, “Gaia: scanning the sky”'],
                ['Size and mass', `About ${t.spanM} m across with its solar panels out, and its sunshield about ${t.sunshieldM} m across. Launch mass about ${withCommas(t.launchMassKg)} kg: ${t.payloadMassKg} kg of telescopes and camera, ${t.serviceMassKg} kg of base and ${t.propellantKg} kg of fuel. (Another ESA page gives ${withCommas(t.massKgSciEsa)} kg and says it is “under review”.)`, 'ESA factsheet; sci.esa.int exploded-diagram caption and spacecraft page'],
                ['Two telescopes', `Two identical telescopes, ${t.basicAngleDegrees}° apart, sharing one camera. Focal length ${t.focalLengthM} m.`, 'cosmos.esa.int, “Payload module”'],
                ['Mirrors', `Each main mirror is ${t.mirrorM.long} m by ${t.mirrorM.short} m, made of silicon carbide, a very stable material. ESA says this “provides the dimensional stability necessary for precise astrometric measurements”. The bench they sit on is about ${t.benchM} m across.`, 'sci.esa.int, “Gaia optical bench and telescopes”; cosmos.esa.int, “Astrometric instrument”'],
                ['The camera', `${t.ccds} light-sensing chips (CCDs) side by side, “nearly one billion pixels”, kept cool by its shade at about ${t.focalPlaneCooledK} K.`, 'cosmos.esa.int, “Focal plane”; ESA factsheet'],
                ['Three instruments', 'One measures positions (the astrometric instrument), one splits the light into red and blue to give colours (the photometers), and one measures the speed along the line of sight (the radial-velocity spectrometer).', 'ESA, “Science instruments”'],
                ['Spinning and scanning', `It spun once every ${t.spinHours} hours, and its spin axis wheeled round about every ${t.precessionDays} days, so that the telescopes swept across the whole sky. Each star was seen about ${t.looksPerStar} times over five years.`, 'sci.esa.int, “Gaia: scanning the sky”; cosmos.esa.int, “FAQs”'],
                ['Observing and ending', `Science observing began in July 2014 (${t.observingStart}) and ended on ${t.observingEnd}. On ${t.retired} it was sent into a retirement orbit round the Sun, at least ${withCommas(t.retirementMinKm / 1e6)} million km from Earth.`, 'ESA factsheet; ESA, “Farewell Gaia!”'],
                ['Data releases', `Release 3 on ${t.dr3.date}: ${withCommas(t.dr3.sources)} sources, ${withCommas(t.dr3.fullAstrometry)} with a full position solution. Release 4 on ${t.dr4.date}, covering ${t.dr4.months} months of observing. Release 5, with all the data, is “${t.dr5}”.`, 'cosmos.esa.int, “DR3” and the DR4 pages; ESA press article of 2 December 2026'],
              ]}
            />
            <SwipeHint />
            <p style={{ ...paragraph, marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From ESA’s Gaia factsheet, the cosmos.esa.int and sci.esa.int Gaia pages, “Science instruments” and “Farewell Gaia!”, read on 22 December 2026 through a tool that summarises pages. The pages differ in places: the start of observing is given as 25 July or 27 July 2014, the mass as about {withCommas(t.launchMassKg)} kg or {withCommas(t.massKgSciEsa)} kg (and, on the same page, 1,934 kg), and the camera’s size slightly differently on two pages (this page gives no size). Data Release 4 is described with three counts (about {t.dr4.objects} objects processed, “nearly two
              billion stars” in its map, and parallaxes for “{t.dr4.parallaxStars} stars”); this page gives each only where the later chapters use it. “A slow looping path” and “a very stable material” are this page’s own wording. The size of the shifts Gaia measures, and how precisely, are left for later in the chapter.
            </p>
          </div>

          <p style={paragraph}>
            <strong>Parallax.</strong> Your two eyes are about 6 centimetres apart, so each sees your finger against a slightly different part of the wall. The nearer the finger is, the bigger the jump. A star works the same way. Gaia looks at a star, waits six months while Earth moves halfway round its orbit, and looks again. ESA says that “Every 6 months, Earth moves halfway around its orbit”, which stretches the 6 centimetres between your eyes to “some 300 million kilometres”. The star seems to have moved a little
            against the much more distant stars behind it. That apparent jump is the parallax. To be exact, the parallax is half of the full jump between the two views: they are on opposite sides of the Sun, so the jump between them is twice the parallax. The size of the parallax, and the width of Earth’s orbit, are enough to work out the distance, by what ESA calls “simple trigonometry”. This page does not say how big the parallax is for any star: that is Prediction 1.
          </p>

          <p style={paragraph}>
            <strong>Tiny angles.</strong> The jump is an angle, and for stars it is very small. Astronomers use the arcsecond: a degree is cut into 3,600 arcseconds, so one arcsecond is 1/3,600 of a degree. The full Moon is about half a degree wide, which is about 1,800 arcseconds. Even smaller units are needed for Gaia: a milliarcsecond is a thousandth of an arcsecond, and a microarcsecond is a millionth. Distances to stars are given in light-years, the distance light travels in a year, and in parsecs, a unit made for this method. One parsec is
            3.26 light-years.
          </p>

          <div data-testid="gaia-how-it-works">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>How Gaia works, step by step.</strong> Follow the numbers on the drawing, from the Sun side to the sky side.
            </p>
            <ol style={{ margin: '0 0 0.75rem', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The sunshield and solar panels.</strong> The sunshield is about {t.sunshieldM} m across, with the solar panels on its outer face. It always faces the Sun, makes the power, and keeps the Sun’s light and heat off everything above it.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The service module.</strong> The base of the spacecraft, with the fuel tanks and the machinery that keeps Gaia running ({t.serviceMassKg} kg, with {t.propellantKg} kg of fuel at launch).
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The payload module.</strong> A ring-shaped bench about {t.benchM} m across, made of silicon carbide, on which the two telescopes and the camera are mounted. The telescopes have to hold their shape and their distance from each other very steadily, because the angles they measure are so small.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Two telescopes.</strong> They are identical, with main mirrors {t.mirrorM.long} m by {t.mirrorM.short} m. They look in two directions {t.basicAngleDegrees}° apart, so that every sweep catches stars from two places in the sky at once. ESA calls this the basic angle. The light from both is brought to the same camera.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The camera, in groups of chips.</strong> The focal plane holds {t.ccds} CCDs.
                <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
                  <li>
                    <strong>Sky mappers ({t.ccdGroups.skyMapper} chips)</strong> spot each star as it enters the field of view.
                  </li>
                  <li>
                    <strong>The astrometric field ({t.ccdGroups.astrometric} chips)</strong> measures each star’s position very precisely, again and again as it crosses.
                  </li>
                  <li>
                    <strong>Two photometers ({t.ccdGroups.photometer} chips)</strong> split each star’s light into blue and red to give its colour, which tells us its temperature, mass and what it is made of.
                  </li>
                  <li>
                    <strong>The radial-velocity spectrometer ({t.ccdGroups.radialVelocity} chips)</strong> measures the star’s speed towards or away from us from the Doppler shift of its light.
                  </li>
                  <li>
                    <strong>Wavefront sensors ({t.ccdGroups.wavefront} chips)</strong> check that the two telescopes stay in focus and the angle between them does not change.
                  </li>
                </ul>
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Spinning and scanning (not drawn).</strong> Gaia spun once every {t.spinHours} hours, and its spin axis wheeled round about every {t.precessionDays} days, so that the telescopes swept across the whole sky. Each star crossed the field about {t.looksPerStar} times over five years. Each time, Earth was in a slightly different place on its orbit, so each star’s position was measured at many points of the year. The yearly shift comes from those changes.
              </li>
            </ol>
            <p style={{ ...paragraph, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From ESA’s Gaia factsheet, “Science instruments” and “How does Gaia study the Milky Way?”, the cosmos.esa.int pages on the payload module, focal plane and astrometric instrument, and sci.esa.int’s “Gaia: scanning the sky”, read on 22 December 2026 through a tool that summarises pages. No page read gives the launch site, how far Gaia’s orbit is from Earth, or the exact path of the light through each telescope, so this page does not say. The one-line jobs of the three groups of chips are this page’s plain-words summary of ESA’s descriptions; the wavefront sensors’
              job is from the focal-plane page’s listing (“wavefront sensor and basic-angle monitor”). The proper motion of stars, which Gaia measures too, is not modelled in this chapter.
            </p>
          </div>

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Some new words</strong> are in the “Words and formulas” box below: parallax, arcsecond, milliarcsecond and microarcsecond, light-year, parsec, proper motion, astrometry, CCD, L2, basic angle and log scale. The box also has this chapter’s one formula, which appears after you press Run because it would give away the first prediction.
          </p>
          <GaiaChapterWordsBox afterRun={done} />

          <p style={paragraph}>
            <strong>Assumptions.</strong> Only the yearly shift, the parallax, is worked out. Real stars also drift across the sky, which Gaia measures at the same time and this page does not model. A star’s distance and its shift are tied together by ESA’s definition of the parsec, and the formula that follows from it is this page’s own. The comparison of a telescope’s precision with a star’s shift, later in the chapter, is a simple picture and not a model of Gaia’s errors.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. The settings in Part 2, once it appears, change two drawings, and nothing else.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was checked as of December 2026. More pages, including ones that give the numbers this chapter asks you to guess, are listed after the run.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://science.nasa.gov/universe/cosmic-distances/">NASA: Cosmic Distances</ExternalLink>: what a light-year and a parsec are (updated 6 November 2024).
            </li>
            <li>
              <ExternalLink href="https://www.esa.int/gaia">ESA: the Gaia mission page</ExternalLink>: the mission’s facts and links to ESA’s education pages.
            </li>
            <li>
              <ExternalLink href="https://www.cosmos.esa.int/web/gaia/education-materials">ESA: Gaia education materials</ExternalLink>: a free 3D viewer of Gaia’s stars, paper and LEGO models of Gaia, and teacher resources.
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You make two guesses, one about how big a star’s yearly shift is and one about how far Gaia’s precision can reach, and press Run. The pictures then fill in with the real numbers. They are the same for everyone, and your guesses appear on them in white so that you can see how each compares.
          </p>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 1: how big is the yearly shift of a star {GUESS_STAR_PARSEC} parsecs away?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Take a star {GUESS_STAR_PARSEC} parsecs away, which is about 33 light-years. As Earth goes round the Sun, it seems to shift against the far-away stars. How big is its yearly shift? One arcsecond is 1/3,600 of a degree, and the full Moon is about half a degree wide. You are not graded, and a guess is fine.
            </div>
            <div>
              {SHIFT_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setShiftGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${shiftGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 1: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {shiftGuess !== null ? `Your prediction: ${lowerFirst(SHIFT_CHOICES.find((c) => c.id === shiftGuess)!.label)}.` : 'Choose an option to continue'}
            </p>
          </div>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 2: how far away is a star whose shift is as small as the smallest Gaia can measure?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              ESA’s factsheet says Gaia can measure a position to about 24 microarcseconds for faint stars. A microarcsecond is a millionth of an arcsecond. Suppose a star’s yearly shift is that small, 24 millionths of an arcsecond. How far away is it? This is a separate guess from Prediction 1, so your two answers do not have to agree with each other.
            </div>
            <div>
              {REACH_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setReachGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${reachGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 2: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {reachGuess !== null ? `Your prediction: ${lowerFirst(REACH_CHOICES.find((c) => c.id === reachGuess)!.label)}.` : 'Choose an option to continue'}
            </p>
          </div>

          <button type="button" className="action-button" onClick={run} disabled={!bothGuessed || recorded} style={{ padding: '0.6rem 1.5rem' }}>
            Run
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={startOver}
            disabled={status === 'running' || (!recorded && chosen === 0)}
            style={{ marginLeft: '0.75rem', padding: '0.6rem 1.25rem' }}
          >
            Start over
          </button>
          {recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Your prediction is locked while you try other settings. To change it, press Start over.</p>}
          {!bothGuessed && !recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Answer both predictions above to run the experiment.</p>}

          {/* The run's stage, named (CLAUDE.md §14): what the learner is looking at now. */}
          <p style={{ fontSize: '0.875rem', margin: '1.5rem 0 0.75rem', minHeight: '1.5rem' }}>
            {status === 'idle' && <span style={{ color: 'var(--text-muted)' }}>The pictures fill in, one at a time, after you press Run.</span>}
            {status === 'running' && (
              <span>
                <strong>{`Stage ${stage} of ${LAST_STAGE}: ${STAGE_NAMES[stage]}.`}</strong> {STAGE_LINES[stage]}
              </span>
            )}
            {done && (
              <span>
                <strong>Run complete.</strong> Pictures 1 and 2 are drawn. Your predictions are recorded and not marked here.
              </span>
            )}
          </p>

          {recorded && stage >= 1 && (
            <div>
              <PictureShift guessId={shiftGuess} />
              {pictureShiftCaption()}
              {stage >= 2 && (
                <>
                  <PictureReach guessId={reachGuess} />
                  {pictureReachCaption()}
                </>
              )}
            </div>
          )}

          {done && (
            <>
              <p style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <strong>More to read, now that you have made your guesses.</strong> These pages give the numbers and the ideas behind the two predictions. Links open in a new tab.
              </p>
              <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
                <li>
                  <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Gaia/Parallax">ESA: Parallax</ExternalLink>: the finger-and-eye trick, and why even the nearest star shifts by less than an arcsecond (14 June 2013).
                </li>
                <li>
                  <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Gaia/Cosmic_distances">ESA: Cosmic distances</ExternalLink>: what a light-year and a parsec are, and how fine Gaia’s measurements are (15 August 2025).
                </li>
                <li>
                  <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Gaia/How_does_Gaia_study_the_Milky_Way">ESA: How does Gaia study the Milky Way?</ExternalLink>: how Gaia stretches the 6 centimetres between your eyes to 300 million kilometres, and how it measures motion and colour (15 August 2025).
                </li>
                <li>
                  <ExternalLink href="https://www.cosmos.esa.int/web/gaia/dr3-how-far-away-are-the-stars">ESA: How far away are the stars?</ExternalLink>: parallax explained, with a sky map and an animation (13 June 2022).
                </li>
                <li>
                  <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_factsheet">ESA: Gaia factsheet</ExternalLink>: the mission’s facts and its planned precision (15 August 2025).
                </li>
                <li>
                  <ExternalLink href="https://arxiv.org/abs/1609.04153">Gaia Collaboration (2016): The Gaia mission</ExternalLink>: the mission paper, on arXiv (a technical page for astronomers).
                </li>
              </ul>
              <GaiaChapterPartTwo trial={trial} onTrial={setTrial} />
              <GaiaChapterResults shiftGuess={shiftGuess} reachGuess={reachGuess} distancePc={Math.pow(10, trial.distanceLog)} errorMicro={Math.pow(10, trial.errorLog)} />
              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
                <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
                <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor.
                </p>
                <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <li>
                    <strong>Three questions, one at a time.</strong> What you see in Pictures 1 and 2; how your own guesses (the white marks) compare with the real numbers; and one bigger question about why Gaia waits six months between two looks. Type a few words for each. Nothing is graded, and a short answer is fine.
                  </li>
                  <li>
                    <strong>No verdict until you have replied.</strong> The tutor will not say whether your guesses were close until you have answered all three, so you can think it through first.
                  </li>
                  <li>
                    <strong>Then the explanation.</strong> It marks your two guesses, then covers the finger and Earth’s orbit, the size of the shift, why such small angles are hard and how far they reach, what Gaia found, how Gaia relates to relativity, the answer to the bigger question, and how sure the numbers are. A field guide follows it, with two things to try, two credited pictures from ESA, the story of the mission, what it found, and where it stands today.
                  </li>
                </ul>
                <GaiaChapterTutor shiftGuess={shiftGuess} reachGuess={reachGuess} onExplained={onTutorComplete} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
