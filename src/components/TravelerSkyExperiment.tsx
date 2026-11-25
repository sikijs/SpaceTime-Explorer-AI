import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { runSky } from '../physics/aberration'
import { DEFAULT_SOURCE_NM } from '../physics/dopplerShift'
import { runTravelerSky } from '../physics/travelerSky'
import type { BrightnessGuess } from '../physics/travelerSky'
import { TravelerSkyTutor } from './TravelerSkyTutor'
import { ReferencePanel } from './EnergyMomentumExperiment'
import { PartHeader } from './GravitationalWaveExperiment'
import { FORMULA_ENTRIES, PART_ONE_SPEED, REFERENCE_ENTRIES, TravelerSkyIntroduction, TravelerSkyLinks } from './TravelerSkyIntro'
import { TravelerSkyCaption } from './TravelerSkyCaption'
import type { CaptionStage } from './TravelerSkyCaption'
import { TravelerSkyResults } from './TravelerSkyResults'
import { AHEAD_COLOR, BrightnessBar, FOLLOW_COLOR, LAB_COLOR, STARS_ON_RING, STEP_COUNT, SkyPicture, TRAVELER_COLOR, colorOfWavelength } from './TravelerSkyPictures'
import type { BarGuess, BarMark } from './TravelerSkyPictures'

// Experiment 9 (docs/experiments/spacetime-geometry/09-the-travelers-whole-sky.md), as rebuilt in the audit of 2026-11-24 from
// docs/audit/spacetime-geometry/09-draft-wording.md (approved by the owner on 2026-11-24, "all defaults", §28.1). Part 1 is fixed on 0.6c: the
// learner's two guesses (the brightness of the star straight ahead and of the star the lab sees sideways) are drawn in white above the brightness
// bar, beside the real marks. The guesses lock at Run; Start over clears them. Parts 2 to 4 appear when the first run has finished: Part 2 holds the
// speed buttons (they change the drawings, not the guesses), Part 3 the results and Part 4 the tutor. Every number shown comes from the physics
// module (CLAUDE.md §9); the interface only draws it.

const PART_ONE_COLOR = '#d97706'
const PART_TWO_COLOR = '#be185d'
const PART_THREE_COLOR = '#0f766e'
const PART_FOUR_COLOR = '#0066cc'

const SPEED_PRESETS = [0.3, 0.6, 0.9, 0.99]
const ANIMATION_DURATION_MS = 12000
// The run's three layers, as fractions of the animation: direction (stars appear), color, then brightness; the rest shows the end marks.
const DIRECTION_DONE_AT = 0.35
const COLOR_DONE_AT = 0.6
const BRIGHTNESS_DONE_AT = 0.85

const hint: CSSProperties = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }
const smallNote: CSSProperties = { fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }
const pictureTitle: CSSProperties = { fontSize: '0.875rem', color: 'var(--text-muted)', margin: '1.5rem 0 0.75rem' }
const buttonStyle: CSSProperties = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }

const CHOICES: { value: BrightnessGuess; label: string }[] = [
  { value: 'brighter', label: 'Brighter' },
  { value: 'same', label: 'The same brightness' },
  { value: 'dimmer', label: 'Dimmer' },
]
const GUESS_WORDS: Record<BrightnessGuess, string> = { brighter: 'brighter', same: 'the same brightness', dimmer: 'dimmer' }

type PlayStatus = 'idle' | 'running' | 'complete'

// Runs one playback of the staged pictures: progress goes from 0 to 1 over a fixed real time (the physics does not depend on it). `onFinish` is
// called once at the end.
function usePlayback(status: PlayStatus, setStatus: (s: PlayStatus) => void, setProgress: (p: number) => void, onFinish?: () => void) {
  useEffect(() => {
    if (status !== 'running') return
    const startTime = performance.now()
    let frameId = 0
    const animate = (currentTime: number) => {
      const fraction = Math.min(Math.max((currentTime - startTime) / ANIMATION_DURATION_MS, 0), 1)
      setProgress(fraction)
      if (fraction >= 1) {
        setStatus('complete')
        onFinish?.()
        return
      }
      frameId = requestAnimationFrame(animate)
    }
    frameId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameId)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])
}

// What the pictures show at one moment of a run (the traveler's sky is built in three layers, one after another; the physics result does not depend
// on this pace, CLAUDE.md §11). In each layer a step k covers the star the lab sees at 15k degrees and its mirror image below the line of travel, from
// straight ahead around to straight behind.
export function stageOf(status: PlayStatus, progress: number) {
  const idle = status === 'idle'
  const stepsDone = (from: number, to: number) => (idle || progress < from ? 0 : progress >= to ? STEP_COUNT : Math.min(STEP_COUNT, Math.floor(((progress - from) / (to - from)) * STEP_COUNT) + 1))
  return {
    idle,
    directionSteps: stepsDone(0, DIRECTION_DONE_AT),
    colorSteps: stepsDone(DIRECTION_DONE_AT, COLOR_DONE_AT),
    brightnessSteps: stepsDone(COLOR_DONE_AT, BRIGHTNESS_DONE_AT),
    showMarks: status === 'complete' || progress >= BRIGHTNESS_DONE_AT,
  }
}

interface SkyPairProps {
  speed: number
  status: PlayStatus
  progress: number
  // Part 1 only: the learner's two guesses, drawn in white above the bar once the real marks are drawn. Null in Part 2.
  guesses: { ahead: BrightnessGuess; sideways: BrightnessGuess } | null
  // Part 2's copy has no caption (it is read the same way as Part 1's).
  own?: boolean
}

// The lab's sky, the traveler's sky, the brightness bar and (in Part 1) the caption, for one speed.
export function SkyPair({ speed, status, progress, guesses, own = false }: SkyPairProps) {
  const sky = runSky(speed)
  const traveler = runTravelerSky(speed)
  const labColor = colorOfWavelength(DEFAULT_SOURCE_NM)
  const labStars = sky.stars.map((star) => ({ angle: star.labAngle, fill: labColor, range: 'visible' as const, brightness: 1 }))
  const { idle, directionSteps, colorSteps, brightnessSteps, showMarks } = stageOf(status, progress)
  const stepOf = (index: number) => Math.min(index, STARS_ON_RING - index)
  const travelerStars = idle
    ? null
    : traveler.stars.map((star, index) => {
        if (stepOf(index) >= directionSteps) return null
        const colored = stepOf(index) < colorSteps
        const bright = stepOf(index) < brightnessSteps
        return {
          angle: star.travelerAngle,
          fill: !colored ? labColor : star.range === 'visible' ? colorOfWavelength(star.wavelengthNm) : null,
          range: colored ? star.range : ('visible' as const),
          brightness: bright ? star.brightnessFactor : 1,
        }
      })
  const layerLabel = idle
    ? null
    : showMarks
      ? 'All three layers on'
      : brightnessSteps > 0
        ? 'Layer 3: brightness'
        : colorSteps > 0
          ? 'Layer 2: color'
          : 'Layer 1: direction'
  const numbers = showMarks ? { ahead: traveler.stars[0].brightnessFactor, follow: traveler.stars[6].brightnessFactor, behind: traveler.stars[12].brightnessFactor } : null
  const barMarks: BarMark[] = numbers
    ? [
        { label: 'straight ahead', factor: numbers.ahead, color: AHEAD_COLOR, dash: '4 3' },
        { label: 'the star we follow', factor: numbers.follow, color: FOLLOW_COLOR },
        { label: 'straight behind', factor: numbers.behind, color: TRAVELER_COLOR },
      ]
    : []
  const barGuesses: BarGuess[] | null =
    showMarks && guesses
      ? [
          { starName: 'straight-ahead star', guess: guesses.ahead },
          { starName: 'sideways star', guess: guesses.sideways },
        ]
      : null
  const stage: CaptionStage = showMarks ? 'marks' : brightnessSteps > 0 ? 'glow' : 'before'
  return (
    <>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ flex: '1 1 340px', minWidth: 0 }}>
          <SkyPicture
            title="The lab’s sky"
            color={LAB_COLOR}
            stars={labStars}
            showWedges
            followAngle={90}
            frontCount={sky.countsLab.within30OfAhead}
            backCount={sky.countsLab.within30OfBehind}
            idSuffix={own ? 'lab-own' : 'lab'}
          />
        </div>
        <div style={{ flex: '1 1 340px', minWidth: 0 }}>
          <SkyPicture
            title="The traveler’s sky"
            color={TRAVELER_COLOR}
            stars={travelerStars}
            showWedges={showMarks}
            followAngle={sky.sidewaysStarTravelerAngle}
            crossingAngle={showMarks ? traveler.travelerCrossingAngle : null}
            numbers={numbers}
            layerLabel={layerLabel}
            frontCount={sky.countsTraveler.within30OfAhead}
            backCount={sky.countsTraveler.within30OfBehind}
            idSuffix={own ? 'traveler-own' : 'traveler'}
          />
        </div>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <BrightnessBar marks={barMarks} guesses={barGuesses} />
      </div>
      {!own && (
        <>
          {!showMarks && guesses === null && (
            <p style={{ ...smallNote, fontWeight: 'bold' }}>Your two white guess markers appear above the bar, with the real marks, when the traveler’s sky has been drawn.</p>
          )}
          <TravelerSkyCaption speed={speed} stage={stage} />
        </>
      )}
    </>
  )
}

interface TravelerSkyExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

// The completion mark is called when Part 1's run ends, and the explained mark when the learner reaches the tutor's explanation.
export function TravelerSkyExperiment({ onComplete, onTutorComplete }: TravelerSkyExperimentProps) {
  // ---- Part 1: two guesses, one fixed run (0.6c) ----
  const [guessAhead, setGuessAhead] = useState<BrightnessGuess | null>(null)
  const [guessSideways, setGuessSideways] = useState<BrightnessGuess | null>(null)
  const [locked, setLocked] = useState(false)
  const [status, setStatus] = useState<PlayStatus>('idle')
  const [progress, setProgress] = useState(0)
  // Counts the Start overs, so the tutor starts again at its first question.
  const [resetCount, setResetCount] = useState(0)
  // ---- Part 2: the learner's own speed ----
  const [ownSpeed, setOwnSpeed] = useState(PART_ONE_SPEED)
  const [shownSpeed, setShownSpeed] = useState<number | null>(null)
  const [ownStatus, setOwnStatus] = useState<PlayStatus>('idle')
  const [ownProgress, setOwnProgress] = useState(0)

  usePlayback(status, setStatus, setProgress, onComplete)
  usePlayback(ownStatus, setOwnStatus, setOwnProgress)

  const bothGuessed = guessAhead !== null && guessSideways !== null
  const partOneDone = status === 'complete'
  const playing = status === 'running' || ownStatus === 'running'
  const startOverDisabled = (guessAhead === null && guessSideways === null && status === 'idle' && shownSpeed === null) || playing

  const handleRun = () => {
    if (!bothGuessed || locked) return
    setLocked(true)
    setProgress(0)
    setStatus('running')
  }
  // Start over: clears both guesses, the runs, the results and the tutor, and returns the page to its first state.
  const handleStartOver = () => {
    if (playing) return
    setGuessAhead(null)
    setGuessSideways(null)
    setLocked(false)
    setStatus('idle')
    setProgress(0)
    setOwnSpeed(PART_ONE_SPEED)
    setShownSpeed(null)
    setOwnStatus('idle')
    setOwnProgress(0)
    setResetCount((n) => n + 1)
  }
  const chooseOwnSpeed = (value: number) => {
    setOwnSpeed(value)
    setOwnStatus('idle')
    setOwnProgress(0)
  }
  const handleRunOwn = () => {
    setShownSpeed(ownSpeed)
    setOwnProgress(0)
    setOwnStatus('running')
  }
  const pinkFrame = { borderLeft: `4px solid ${PART_TWO_COLOR}`, paddingLeft: '0.75rem' } as const
  const guesses = bothGuessed ? { ahead: guessAhead, sideways: guessSideways } : null

  const questions = [
    {
      title: 'Prediction 1: the star straight ahead',
      text: (
        <>
          Every star has the same brightness for the lab. The traveler flies through the middle of the ring at <strong>{PART_ONE_SPEED}c</strong>. The star straight ahead of the traveler is the
          one the traveler is flying toward. Compared with the lab’s view of that star, does the traveler see it brighter, the same brightness, or dimmer? You are not graded, and a guess is
          fine.
        </>
      ),
      value: guessAhead,
      set: setGuessAhead,
    },
    {
      title: 'Prediction 2: the star the lab sees sideways',
      text: (
        <>
          Now take the star that the lab sees exactly sideways: it is neither ahead of the traveler’s path nor behind it. Does the traveler see it brighter, the same brightness, or dimmer than
          the lab sees it? You are not graded, and a guess is fine.
        </>
      ),
      value: guessSideways,
      set: setGuessSideways,
    },
  ]

  return (
    <div>
      <h2>Experiment 9 — The Traveler’s Whole Sky: Direction, Color and Brightness Together</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <TravelerSkyIntroduction />

        <ReferencePanel entries={partOneDone ? [...REFERENCE_ENTRIES, ...FORMULA_ENTRIES] : REFERENCE_ENTRIES} />

        <TravelerSkyLinks />

        {/* ===== Part 1: predict, then watch ===== */}
        <PartHeader color={PART_ONE_COLOR} title="Part 1: Predict, then watch">
          A traveler flies through the middle of a ring of 24 stars at {PART_ONE_SPEED}c, and every star is equally bright for the lab. You will predict how bright the traveler measures two of the
          stars, press Run, and watch the traveler’s sky being built in three layers. Your guesses are drawn in white on the brightness bar. They never change the real picture.
        </PartHeader>

        {questions.map((question) => (
          <div key={question.title} style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{question.title}</p>
            <p style={hint}>{question.text}</p>
            <div>
              {CHOICES.map((choice) => (
                <button
                  key={choice.value}
                  type="button"
                  disabled={locked}
                  onClick={() => question.set(choice.value)}
                  className={`toggle-button${question.value === choice.value ? ' is-selected' : ''}`}
                  style={buttonStyle}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={smallNote}>{question.value !== null ? `Your prediction: ${GUESS_WORDS[question.value]}.` : 'Choose an option to continue.'}</p>
          </div>
        ))}
        {locked && <p style={smallNote}>Your predictions are locked while you try other settings. To change them, press Start over.</p>}

        <button type="button" className="action-button" onClick={handleRun} disabled={!bothGuessed || locked} style={{ padding: '0.6rem 1.5rem' }}>
          {status === 'running' ? 'Running...' : locked ? 'Run (done)' : 'Run'}
        </button>
        <button
          type="button"
          onClick={handleStartOver}
          disabled={startOverDisabled}
          className="secondary-button"
          style={{ marginLeft: '0.75rem', padding: '0.5rem 1.25rem', fontSize: '0.875rem', cursor: startOverDisabled ? 'not-allowed' : 'pointer', opacity: startOverDisabled ? 0.5 : 1 }}
        >
          Start over
        </button>
        {!bothGuessed && !locked && <p style={smallNote}>Answer both predictions above to run the experiment.</p>}

        <p style={pictureTitle}>
          The traveler’s speed is {PART_ONE_SPEED}c. Both pictures are drawn on the same scale. The colors used for the marks: your guesses are white, “straight ahead” is orange, the star we follow is
          yellow, and “straight behind” is purple.
        </p>
        <SkyPair speed={PART_ONE_SPEED} status={status} progress={progress} guesses={guesses} />

        {/* ===== Parts 2 to 4: appear when the first Run has finished ===== */}
        {partOneDone && guesses !== null && (
          <>
            <PartHeader color={PART_TWO_COLOR} title="Part 2: Now try it yourself">
              You choose how fast the traveler flies and press Run these settings. These choices change the drawings. Your guesses do not: they stay locked, and they are drawn on Part 1’s bar only.
              The speeds are trial values for an imagined traveler. They do not say that any real spaceship can fly like that.
            </PartHeader>
            <div style={{ ...pinkFrame, marginBottom: '1rem' }}>
              <p style={{ ...hint, marginBottom: '0.5rem' }}>
                These buttons change the drawings and the tables for your own run. Your guesses do not. They are locked, and drawn only on Part 1’s bar. These speeds are trial values for an imagined
                traveler. They do not say that any real spaceship can fly like that. Part 3’s tables are for Part 1’s run at {PART_ONE_SPEED}c.
              </p>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>The traveler’s speed</label>
              <p style={hint}>As a fraction of the speed of light, c. For example, 0.9c is nine tenths of the speed of light.</p>
              <div>
                {SPEED_PRESETS.map((value) => (
                  <button
                    key={value}
                    type="button"
                    disabled={ownStatus === 'running'}
                    onClick={() => chooseOwnSpeed(value)}
                    className={`toggle-button${ownSpeed === value ? ' is-selected' : ''}`}
                    style={buttonStyle}
                  >
                    {value}c
                  </button>
                ))}
              </div>
            </div>
            <button type="button" className="action-button" onClick={handleRunOwn} disabled={ownStatus === 'running'} style={{ padding: '0.6rem 1.5rem' }}>
              {ownStatus === 'running' ? 'Running...' : 'Run these settings'}
            </button>
            {(ownStatus === 'idle' || shownSpeed === null) && (
              <p style={{ ...smallNote, fontWeight: 'bold', marginTop: '0.75rem' }}>Choose a speed, then press Run these settings. The two skies and the brightness bar for your speed appear here.</p>
            )}
            {shownSpeed !== null && ownStatus !== 'idle' && (
              <div style={{ ...pinkFrame, marginTop: '1rem' }}>
                <p style={pictureTitle}>Your own speed: the lab’s sky, the traveler’s sky and the brightness bar at {shownSpeed}c. These pictures are read the same way as in Part 1.</p>
                <SkyPair speed={shownSpeed} status={ownStatus} progress={ownProgress} guesses={null} own />
                <p style={smallNote}>
                  These pictures are for your own speed. They are trial values for an imagined traveler, and they do not say that a real spaceship can fly like that. They do not change Part 3’s tables,
                  which are for Part 1’s run at {PART_ONE_SPEED}c.
                </p>
              </div>
            )}

            {/* ===== Part 3: the results of Part 1's run ===== */}
            <PartHeader color={PART_THREE_COLOR} title="Part 3: The results">
              Here are the numbers behind the pictures, a check-up of this page against Einstein’s published formula, and your guesses beside the real results. These tables are for Part 1’s run
              at {PART_ONE_SPEED}c. They never change with your guesses or with the speeds you tried in Part 2.
            </PartHeader>
            <TravelerSkyResults speed={PART_ONE_SPEED} predictedAhead={guesses.ahead} predictedSideways={guesses.sideways} />

            {/* ===== Part 4: the tutor ===== */}
            <PartHeader color={PART_FOUR_COLOR} title="Part 4: The tutor">
              The tutor asks you three questions, one at a time, about what you saw and how your guesses compare with the pictures, and then goes through the explanation, with a drawing.
            </PartHeader>
            <TravelerSkyTutor
              key={resetCount}
              speed={PART_ONE_SPEED}
              predictedAhead={guesses.ahead}
              predictedSideways={guesses.sideways}
              onExplained={() => onTutorComplete?.()}
            />
          </>
        )}
      </div>
    </div>
  )
}
