import { useEffect, useState } from 'react'
import type { CSSProperties } from 'react'
import { frontFaceWidth } from '../physics/rotatedObject'
import type { FaceGuess, ShapeGuess } from '../physics/rotatedObject'
import { ReferencePanel } from './EnergyMomentumExperiment'
import { PartHeader } from './GravitationalWaveExperiment'
import { RotatedObjectTutor } from './RotatedObjectTutor'
import { SpacetimeGeometrySynthesis } from './SpacetimeGeometrySynthesis'
import { SpacetimeGeometryFieldGuide } from './SpacetimeGeometryFieldGuide'
import { FORMULA_ENTRIES, PART_ONE_SPEED, REFERENCE_ENTRIES, RotatedObjectIntroduction, RotatedObjectLinks } from './RotatedObjectIntro'
import { CaptionEnd, CaptionOpening, GuideOne, GuideThree, GuideTwo } from './RotatedObjectCaption'
import type { CaptionStage } from './RotatedObjectCaption'
import { HeldPicture, LIGHT_COLOR, LabMeasuredPicture, LightPicture, PhotographsPicture } from './RotatedObjectPictures'
import { FACE_WORDS, RotatedObjectBullets, RotatedObjectResults, RotatedObjectTable, SHAPE_WORDS } from './RotatedObjectResults'

// Experiment 10 (docs/experiments/spacetime-geometry/10-rotated-not-squashed.md), as rebuilt in the audit of 2026-11-25 from
// docs/audit/spacetime-geometry/10-draft-wording.md (approved by the owner on 2026-11-25, "all defaults", §28.1). Part 1 is fixed on 0.6c: the learner's two
// guesses (the photograph's shape, and which other face the camera sees) are drawn in white on Picture 3, once the moving cube's photograph is drawn. The
// guesses lock at Run; Start over clears them. Parts 2 to 4 appear when the first run has finished: Part 2 holds the speed buttons (they change the drawings and
// the table, not the guesses), Part 3 the results and Part 4 the tutor. The group's closing recap follows the tutor's explanation. Every number shown comes
// from the physics module (CLAUDE.md §9); the interface only draws it.

const PART_ONE_COLOR = '#d97706'
const PART_TWO_COLOR = '#be185d'
const PART_THREE_COLOR = '#0f766e'
const PART_FOUR_COLOR = '#0066cc'

const SPEED_PRESETS = [0.3, 0.6, 0.9, 0.99]
const ANIMATION_DURATION_MS = 12000
// The run's stages, as fractions of the animation: the cube at rest, the cube flies past, where the light left from, the photograph is assembled, then the
// comparison.
const FLY_START = 0.15
const FLY_DONE_AT = 0.35
const LIGHT_DONE_AT = 0.6
const PHOTO_DONE_AT = 0.8

const hint: CSSProperties = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }
const smallNote: CSSProperties = { fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }
const pictureTitle: CSSProperties = { fontSize: '0.875rem', color: 'var(--text-muted)', margin: '1.5rem 0 0.75rem' }
const buttonStyle: CSSProperties = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }

const SHAPE_CHOICES: { value: ShapeGuess; label: string }[] = [
  { value: 'squashed', label: 'Squashed along its direction of motion' },
  { value: 'same', label: 'The same as at rest' },
  { value: 'stretched', label: 'Stretched along its direction of motion' },
  { value: 'turned', label: 'Turned, as though the cube were rotated' },
]
const FACE_CHOICES: { value: FaceGuess; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'leading', label: 'The leading face' },
  { value: 'trailing', label: 'The trailing face' },
]

type PlayStatus = 'idle' | 'running' | 'complete'

// Runs one playback of the staged pictures: progress goes from 0 to 1 over a fixed real time (the physics does not depend on it). `onFinish` is called once
// at the end.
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

// What the pictures show at one moment of a run (the physics result does not depend on this pace, CLAUDE.md §11). The cube starts off to the left and flies to the
// point opposite the camera.
export function stageOf(status: PlayStatus, progress: number) {
  const idle = status === 'idle'
  const flyFraction = idle || progress >= FLY_DONE_AT ? 1 : Math.max(0, (progress - FLY_START) / (FLY_DONE_AT - FLY_START))
  const showLight = !idle && progress >= FLY_DONE_AT
  const showMoving = !idle && progress >= LIGHT_DONE_AT
  const showTurned = !idle && progress >= PHOTO_DONE_AT
  const label = idle
    ? null
    : showTurned
      ? 'The comparison'
      : showMoving
        ? 'The photograph is assembled'
        : showLight
          ? 'Where the light left from'
          : progress >= FLY_START
            ? 'The cube flies past the camera'
            : 'The cube at rest is photographed'
  return { idle, cubeOffset: -(1 - flyFraction) * 300, showLight, showMoving, showTurned, label }
}

interface PicturesProps {
  speed: number
  status: PlayStatus
  progress: number
  guesses: { shape: ShapeGuess; face: FaceGuess } | null
  own?: boolean
}

// The three pictures for one speed. In Part 1 each carries its guide and the caption's end; in Part 2 (`own`) they carry neither, because they are read the
// same way as Part 1's.
export function Pictures({ speed, status, progress, guesses, own = false }: PicturesProps) {
  const stage = stageOf(status, progress)
  const captionStage: CaptionStage = { showLight: stage.showLight, showMoving: stage.showMoving, showTurned: stage.showTurned }
  return (
    <>
      {stage.label && <p style={{ fontSize: '0.875rem', fontWeight: 'bold', margin: '1rem 0 0' }}>{stage.label}</p>}
      {!own && <CaptionOpening />}
      <div style={{ display: 'grid', gap: '0.75rem', margin: '1rem 0' }}>
        <LabMeasuredPicture speed={speed} offset={stage.cubeOffset} />
        {!own && <GuideOne speed={speed} />}
        {stage.showLight ? (
          <LightPicture speed={speed} />
        ) : (
          <HeldPicture title="Picture 2: where the light that reaches the camera came from" color={LIGHT_COLOR} note="appears during the run" height={200} />
        )}
        {!own && <GuideTwo speed={speed} />}
        <PhotographsPicture speed={speed} showMoving={stage.showMoving} showTurned={stage.showTurned} guesses={guesses} />
        {!own && <GuideThree speed={speed} stage={captionStage} withGuesses={guesses !== null} />}
      </div>
      {!own && <CaptionEnd speed={speed} stage={captionStage} />}
    </>
  )
}

interface RotatedObjectExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

// The completion mark is called when Part 1's run ends, and the explained mark when the learner reaches the tutor's explanation.
export function RotatedObjectExperiment({ onComplete, onTutorComplete }: RotatedObjectExperimentProps) {
  // ---- Part 1: two guesses, one fixed run (0.6c) ----
  const [guessShape, setGuessShape] = useState<ShapeGuess | null>(null)
  const [guessFace, setGuessFace] = useState<FaceGuess | null>(null)
  const [locked, setLocked] = useState(false)
  const [status, setStatus] = useState<PlayStatus>('idle')
  const [progress, setProgress] = useState(0)
  // Counts the Start overs, so the tutor starts again at its first question.
  const [resetCount, setResetCount] = useState(0)
  // Set when the tutor's explanation is reached; the group's closing recap shows after it.
  const [explanationReached, setExplanationReached] = useState(false)
  // ---- Part 2: the learner's own speed ----
  const [ownSpeed, setOwnSpeed] = useState(PART_ONE_SPEED)
  const [shownSpeed, setShownSpeed] = useState<number | null>(null)
  const [ownStatus, setOwnStatus] = useState<PlayStatus>('idle')
  const [ownProgress, setOwnProgress] = useState(0)

  usePlayback(status, setStatus, setProgress, onComplete)
  usePlayback(ownStatus, setOwnStatus, setOwnProgress)

  const bothGuessed = guessShape !== null && guessFace !== null
  const partOneDone = status === 'complete'
  const playing = status === 'running' || ownStatus === 'running'
  const startOverDisabled = (guessShape === null && guessFace === null && status === 'idle' && shownSpeed === null) || playing

  const handleRun = () => {
    if (!bothGuessed || locked) return
    setLocked(true)
    setProgress(0)
    setStatus('running')
  }
  // Start over: clears both guesses, the runs, the results and the tutor, and returns the page to its first state.
  const handleStartOver = () => {
    if (playing) return
    setGuessShape(null)
    setGuessFace(null)
    setLocked(false)
    setStatus('idle')
    setProgress(0)
    setOwnSpeed(PART_ONE_SPEED)
    setShownSpeed(null)
    setOwnStatus('idle')
    setOwnProgress(0)
    setExplanationReached(false)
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
  const guesses = bothGuessed ? { shape: guessShape, face: guessFace } : null

  const questions = [
    {
      title: 'Prediction 1: the shape of the photograph',
      text: (
        <>
          The lab measures the cube as shorter along its direction of motion (Experiment 6). A camera far away, looking straight across the cube’s path, takes one photograph at the moment the cube is
          opposite it. The cube moves at <strong>{PART_ONE_SPEED}c</strong>. Compared with a photograph of the same cube at rest, will the photograph of the moving cube look squashed along its direction
          of motion, the same as at rest, stretched along its direction of motion, or turned, as though the cube were rotated? You are not graded, and a guess is fine.
        </>
      ),
      choices: SHAPE_CHOICES,
      value: guessShape as string | null,
      set: (value: string) => setGuessShape(value as ShapeGuess),
      words: (value: string) => SHAPE_WORDS[value as ShapeGuess],
    },
    {
      title: 'Prediction 2: which faces the camera can see',
      text: (
        <>
          Think about the cube’s faces. The <strong>front</strong> face is the one toward the camera. The <strong>leading</strong> face is the one that points in the direction the cube is moving. The{' '}
          <strong>trailing</strong> face is the one that points the opposite way. Besides the front face, which other face, if any, can the camera see? You are not graded, and a guess is fine.
        </>
      ),
      choices: FACE_CHOICES,
      value: guessFace as string | null,
      set: (value: string) => setGuessFace(value as FaceGuess),
      words: (value: string) => FACE_WORDS[value as FaceGuess],
    },
  ]

  return (
    <div>
      <h2>What Does a Photograph of a Fast Cube Look Like?</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <RotatedObjectIntroduction />

        <ReferencePanel entries={partOneDone ? [...REFERENCE_ENTRIES, ...FORMULA_ENTRIES] : REFERENCE_ENTRIES} />

        <RotatedObjectLinks />

        {/* ===== Part 1: predict, then watch ===== */}
        <PartHeader color={PART_ONE_COLOR} title="Part 1: Predict, then watch">
          A cube flies past a camera at {PART_ONE_SPEED}c, and the camera takes one photograph at the instant the cube is opposite it. You will predict what the photograph looks like and which faces it
          shows, press Run, and watch the experiment happen in order, one picture filling in after another. Your guesses are drawn in white on Picture 3, where the photograph appears. They never change the real pictures.
        </PartHeader>

        {questions.map((question) => (
          <div key={question.title} style={{ marginBottom: '1.5rem' }}>
            <p style={{ fontWeight: 'bold', marginBottom: '0.5rem' }}>{question.title}</p>
            <p style={hint}>{question.text}</p>
            <div>
              {question.choices.map((choice) => (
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
            <p style={smallNote}>{question.value !== null ? `Your prediction: ${question.words(question.value).toLowerCase()}.` : 'Choose an option to continue.'}</p>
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

        <p style={pictureTitle}>The cube’s speed is {PART_ONE_SPEED}c. All the pictures are drawn on the same scale.</p>
        <Pictures speed={PART_ONE_SPEED} status={status} progress={progress} guesses={guesses} />

        {/* ===== Parts 2 to 4: appear when the first Run has finished ===== */}
        {partOneDone && guesses !== null && (
          <>
            <PartHeader color={PART_TWO_COLOR} title="Part 2: Now try it yourself">
              You choose how fast the cube flies and press Run these settings. These choices change the drawings and the table. Your guesses do not: they stay locked, and they are drawn on Part 1’s Picture 3
              only. The speeds are trial values for an imagined cube. They do not say that any real cube can fly like that.
            </PartHeader>
            <div style={{ ...pinkFrame, marginBottom: '1rem' }}>
              <p style={{ ...hint, marginBottom: '0.5rem' }}>
                Your guesses do not change the drawings or the table below, but these settings do. Part 3’s tables are for Part 1’s run at {PART_ONE_SPEED}c.
              </p>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>The cube’s speed</label>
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
              <p style={{ ...smallNote, fontWeight: 'bold', marginTop: '0.75rem' }}>Choose a speed, then press Run these settings. The three pictures and the table for your speed appear here.</p>
            )}
            {shownSpeed !== null && ownStatus !== 'idle' && (
              <div style={{ ...pinkFrame, marginTop: '1rem' }}>
                <p style={pictureTitle}>
                  Your own speed: the three pictures and the table at {shownSpeed}c (the lab’s ruler finds {frontFaceWidth(shownSpeed).toFixed(2)} of the cube’s side). These pictures are read the same way
                  as in Part 1.
                </p>
                <Pictures speed={shownSpeed} status={ownStatus} progress={ownProgress} guesses={null} own />
                {ownStatus === 'complete' && (
                  <>
                    <p style={{ ...hint, marginTop: '1rem' }}>
                      <strong>The numbers for your speed.</strong> Every width is in units of the cube’s side at rest.
                    </p>
                    <RotatedObjectTable speed={shownSpeed} />
                    <RotatedObjectBullets speed={shownSpeed} />
                  </>
                )}
                <p style={smallNote}>
                  These pictures and numbers are for your own speed. They are trial values for an imagined cube, and they do not say that a real cube can fly like that. They do not change Part 3’s tables,
                  which are for Part 1’s run at {PART_ONE_SPEED}c.
                </p>
              </div>
            )}

            {/* ===== Part 3: the results of Part 1's run ===== */}
            <PartHeader color={PART_THREE_COLOR} title="Part 3: The results">
              Here are the numbers behind the pictures, a note on what each row tells us, and your guesses beside the real results. These tables are for Part 1’s run at {PART_ONE_SPEED}c. They never
              change with your guesses or with the speeds you tried in Part 2.
            </PartHeader>
            <RotatedObjectResults speed={PART_ONE_SPEED} predictedShape={guesses.shape} predictedFace={guesses.face} />

            {/* ===== Part 4: the tutor ===== */}
            <PartHeader color={PART_FOUR_COLOR} title="Part 4: The tutor">
              The tutor asks you three questions, one at a time, about what you saw and how your guesses compare with the pictures, and then goes through the explanation, with the numbers from your run.
            </PartHeader>
            <RotatedObjectTutor
              key={resetCount}
              speed={PART_ONE_SPEED}
              predictedShape={guesses.shape}
              predictedFace={guesses.face}
              onExplained={() => {
                setExplanationReached(true)
                onTutorComplete?.()
              }}
            />
          </>
        )}
      </div>

      {partOneDone && guesses !== null && explanationReached && <SpacetimeGeometrySynthesis />}
      {partOneDone && guesses !== null && explanationReached && <SpacetimeGeometryFieldGuide />}
    </div>
  )
}
