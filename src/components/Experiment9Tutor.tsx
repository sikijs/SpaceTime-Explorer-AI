import { useState } from 'react'
import { runSimultaneityExperiment } from '../physics/relativityOfSimultaneityExperiment'
import type { SimultaneityResult } from '../physics/relativityOfSimultaneityExperiment'
import { markShapeGuess, nowShiftSeconds, sameMomentLeanFor, spacetimeDiagramFor } from '../physics/spacetimeDiagramView'
import type { ShapeChoice } from '../physics/spacetimeDiagramView'
import { SameMomentFieldGuide, SameMomentGoingFurther } from './SameMomentFieldGuide'

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

// The lean of the block's own line at a speed, from the module (the tutor's numbers for Part 2).
const leanAt = (v: number) => sameMomentLeanFor(spacetimeDiagramFor(runSimultaneityExperiment(v)))

interface Experiment9TutorProps {
  result: SimultaneityResult
  predictionShape: ShapeChoice
  onExplained?: () => void
}

export function Experiment9Tutor({ result, predictionShape, onExplained }: Experiment9TutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>('observe')
  const [responseInput, setResponseInput] = useState('')

  const handleContinue = () => {
    if (responseInput.trim() === '') return

    if (tutorStep === 'observe') {
      setTutorStep('compare')
    } else if (tutorStep === 'compare') {
      setTutorStep('conceptual')
    } else if (tutorStep === 'conceptual') {
      setTutorStep('explained')
      onExplained?.()
    }
    setResponseInput('')
  }

  const isResponseEmpty = responseInput.trim() === ''
  const marking = markShapeGuess(predictionShape, result)

  return (
    <div
      style={{
        marginTop: '2rem',
        padding: '1.5rem',
        border: '1px solid #d9e8f5',
        borderRadius: '8px',
        backgroundColor: '#f0f7ff',
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>
        Let's reflect on what you observed
      </h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333' }}>
            {tutorStep === 'observe' &&
              'Look at the green line. Does it run flat and level, straight across the diagram, like the pale grey dashed line, the sidewalk-watcher\'s own idea of "the same moment"? Or does it lean over?'}
            {tutorStep === 'compare' &&
              `You guessed the line would be ${marking.chosen === 'flat' ? 'flat' : 'tilted'}. That is the white marker. The green line leans ${marking.lean.toFixed(3)} s for every light-second; the grey line, the lab's "same moment" line, leans 0. What do you notice when you compare your white marker with the green line?`}
            {tutorStep === 'conceptual' &&
              'Think back to the two friends in the car. They agreed their two events happened at the same moment; the person on the sidewalk did not. The block\'s two events work the same way. Just from looking at the picture — not from redoing any arithmetic — why do you think the line through those two events isn\'t flat?'}
          </p>

          <textarea
            value={responseInput}
            onChange={(e) => setResponseInput(e.target.value)}
            placeholder="Type your thoughts here..."
            style={{
              width: '100%',
              minHeight: '100px',
              padding: '0.75rem',
              fontSize: '0.875rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontFamily: 'inherit',
              resize: 'vertical',
            }}
          />

          <button
            onClick={handleContinue}
            disabled={isResponseEmpty}
            style={{
              marginTop: '0.75rem',
              padding: '0.5rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: 'bold',
              backgroundColor: isResponseEmpty ? '#ccc' : '#0066cc',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isResponseEmpty ? 'not-allowed' : 'pointer',
              opacity: isResponseEmpty ? 0.6 : 1,
            }}
          >
            Continue
          </button>
        </div>
      )}

      {tutorStep === 'explained' && <Experiment9Explained result={result} predictionShape={predictionShape} />}
    </div>
  )
}

// Everything shown once the tutor has explained: the explanation, then "Going further" and the field guide. Its own piece so that a test can check it.
export function Experiment9Explained({ result, predictionShape }: { result: SimultaneityResult; predictionShape: ShapeChoice }) {
  return (
    <>
      <Experiment9Explanation result={result} predictionShape={predictionShape} />
      <SameMomentGoingFurther />
      <SameMomentFieldGuide />
    </>
  )
}

// The explanation, as its own piece so that its wording can be checked in a test. Every number comes from the physics module.
export function Experiment9Explanation({ result, predictionShape }: { result: SimultaneityResult; predictionShape: ShapeChoice }) {
  const marking = markShapeGuess(predictionShape, result)
  const diagram = spacetimeDiagramFor(result)
  const rise = diagram.frontEvent.time - diagram.backEvent.time
  const across = diagram.frontEvent.position - diagram.backEvent.position
  return (
        <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            Let's go through it one step at a time.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>1. A flat line is the sidewalk's "same moment."</strong> Any line drawn
            straight across this page, with no lean at all, connects points that the person
            standing still — the lab, watching from the sidewalk — agrees happen at the same
            moment. That's all "the same moment" means here.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>2. The block is moving, like the car — so it gets its own line.</strong> Remember
            why, from “At the same time... for whom?”: the back end of the block moves toward the point where the flash
            started, while the front end moves away from it, so the flash reaches the back end
            first, according to the lab. That's the same kind of effect that would make the two
            friends in the car and the sidewalk-watcher disagree about their own two events. The
            two friends riding in the car have their own sense of "the same moment," different from
            the sidewalk's. The block works the same way: someone riding along with it has their own
            line, and you can see it is not the lab's flat line. It's a real, different line on the
            very same page — not a mistake, and not a trick of measurement.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>3. This is the same fact as “At the same time... for whom?”, just drawn as a line.</strong>{' '}
            That chapter gave you two numbers: the flash reached the back end at{' '}
            {result.backEventLabTime.toFixed(3)} s and the front end at{' '}
            {result.frontEventLabTime.toFixed(3)} s in the lab — but at exactly the same moment for
            the block. “Drawing Spacetime” drew those two events as two dots. All you did here is draw the
            line through them, and it showed you the same thing those numbers already said.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>4. Nothing new happened — you just connected two dots.</strong> The two events
            are exactly the ones you already saw. No new calculation was needed to draw this line;
            it was already there in the numbers “At the same time... for whom?” gave you.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>5. Your guess, marked.</strong> You guessed the line would be {marking.chosen === 'flat' ? 'flat' : 'tilted'}. The
            green line leans {marking.lean.toFixed(3)} s for every light-second, and the grey line leans 0.
          </p>
          <p style={{ marginBottom: '0', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>6. Try it in Part 2.</strong> Try 0c: the green line lies on the grey line and the lean is{' '}
            {leanAt(0).toFixed(3)}, because nothing is moving. Then 0.1c (lean {leanAt(0.1).toFixed(3)}), 0.8c (lean {leanAt(0.8).toFixed(3)}) and
            0.9c (lean {leanAt(0.9).toFixed(3)}).
          </p>
          <p style={{ margin: '1rem 0', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>7. The lean equals the speed.</strong> Look at your &ldquo;Runs so far&rdquo; in Part 2: 0.1c leans {leanAt(0.1).toFixed(3)}, 0.3c leans {leanAt(0.3).toFixed(3)},
            0.5c leans {leanAt(0.5).toFixed(3)}, 0.8c leans {leanAt(0.8).toFixed(3)} and 0.9c leans {leanAt(0.9).toFixed(3)}. The lean of the block&rsquo;s own line is{' '}
            <strong>the block&rsquo;s speed as a fraction of c</strong>. At {result.velocity}c the two events are {rise.toFixed(3)} s apart in time and {across.toFixed(3)} light-second apart in position, and{' '}
            {rise.toFixed(3)} &divide; {across.toFixed(3)} = {sameMomentLeanFor(diagram).toFixed(3)}. Light goes 1 light-second across for every second up, so a lean of 1 is light&rsquo;s own line: that is why light is the limit. (Our own reading of the numbers above; it is not from a page.)
          </p>
          <p style={{ margin: '1rem 0', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>8. A &ldquo;now&rdquo; far away shifts a lot.</strong> A line that leans {leanAt(0.5).toFixed(1)} s per light-second moves &ldquo;the same moment&rdquo; by {nowShiftSeconds(leanAt(0.5), 1).toFixed(1)} s for every
            light-second of distance. A lean of {leanAt(0.1).toFixed(1)} (a block at 0.1c) moves it by {nowShiftSeconds(leanAt(0.1), 1).toFixed(1)} s for every light-second. In the field guide below you can choose a distance. <strong>An honest limit:</strong>{' '}
            &ldquo;the same moment&rdquo; for a far-away place is a way of labelling events, not something anyone sees, and nothing changes at the far place when you walk. (This limit is the Stanford Encyclopedia of Philosophy&rsquo;s caution, in our words.)
          </p>
          <p style={{ margin: '1rem 0', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>9. Where this question was argued.</strong> In 1966 the physicist Wim Rietdijk and in 1967 the philosopher Hilary Putnam argued that if &ldquo;the same moment&rdquo; depends on how you move, then events in a far-away place can be &ldquo;now&rdquo; for one person and not for
            another. In 1989 Roger Penrose gave the version often called the Andromeda argument: two people walking past each other on a street (in the Stanford Encyclopedia of Philosophy&rsquo;s version, at 4 km/h) do not agree which of the Andromeda galaxy&rsquo;s events is &ldquo;now&rdquo;.{' '}
            <strong>Philosophers and physicists still argue about what it shows, and this page does not settle it.</strong> (The attribution is from the Stanford Encyclopedia of Philosophy and Wikipedia; we did not read the papers or Penrose&rsquo;s book. The last sentence is our own.)
          </p>
          <p style={{ marginBottom: '0', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>10. What this page did not show.</strong> We drew the block&rsquo;s &ldquo;same moment&rdquo; line through one pair of events. How the block&rsquo;s own <em>time</em> line leans the other way is &ldquo;The Block&rsquo;s Own Axes&rdquo;. How a flash spreading in every direction splits the diagram
            into past, future and &ldquo;elsewhere&rdquo; is &ldquo;Light Cones&rdquo; (Spacetime Geometry).
          </p>
        </div>
  )
}
