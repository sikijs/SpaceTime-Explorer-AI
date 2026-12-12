import { useState } from 'react'
import {
  EOTVOS_PRECISION_SOURCES,
  GRAVITY_SHARE_STOPS,
  MICROSCOPE_RESULT,
  NASA_GLENN_GRAVITY_PERCENT,
  NASA_GLENN_HEIGHT_MILES,
  NASA_STATION_GRAVITY_PERCENT,
  NASA_STATION_SPEED_MPH,
  circularOrbitSpeedAtHeight,
  gravityShareAtHeight,
  markGuess,
  metersPerSecondToMilesPerHour,
  timesTighterThan,
} from '../physics/equivalencePrincipleExperiment'
import type { EquivalencePrincipleExperimentResult, PredictionChoice } from '../physics/equivalencePrincipleExperiment'

// Gravity and Curved Spacetime, Experiment 1's tutor (Part 4), audited to the newer rules (docs/audit/gravity-and-curved-spacetime/
// 01-draft-wording.md, section 9, approved by the owner on 2026-11-11 "with defaults"). The prompts point to the white marker on the
// graph by name and give no verdict; the explanation marks the guess with no score. Every number comes from the physics module
// (CLAUDE.md §9).

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface EquivalencePrincipleTutorProps {
  predictionChoice: PredictionChoice
  result: EquivalencePrincipleExperimentResult
  onExplained?: () => void
}

// Numbers for the re-audit's points (2026-12-12; docs/audit/gravity-and-curved-spacetime/01-reaudit-draft-wording.md, section 4). All from the physics module (CLAUDE.md §9).
const STATION_HEIGHT_METERS = GRAVITY_SHARE_STOPS.find((s) => s.key === 'station')!.heightMeters
const stationShare = gravityShareAtHeight(STATION_HEIGHT_METERS) * 100 // 88.5
const stationMph = Math.round(metersPerSecondToMilesPerHour(circularOrbitSpeedAtHeight(STATION_HEIGHT_METERS)) / 10) * 10 // 17,160
const parts15 = (v: number) => (v / 1e-15).toFixed(1).replace('-', '\u2212')
const millions = (ratio: number) => Math.round(ratio / 1e6)
const eotvosRatios = EOTVOS_PRECISION_SOURCES.filter((s) => s.precision >= 1e-8).map((s) => timesTighterThan(MICROSCOPE_RESULT.cnesPrecision, s.precision))

const pointStyle = { marginTop: '1rem', marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

export function EquivalencePrincipleExplanation({
  predictionChoice,
  result,
}: {
  predictionChoice: PredictionChoice
  result: EquivalencePrincipleExperimentResult
}) {
  const marking = markGuess(result, predictionChoice)
  return (
    <div>
              <p style={pointStyle}>
                <strong>Your guess, marked.</strong> {marking.text}
              </p>
              <p style={pointStyle}>
                <strong>1. Both cabins were worked out using the exact same math.</strong> To figure out where the ball would be at each
                moment, we didn't write one equation for "gravity pulls the ball down" and a separate, different-looking equation for "the
                rocket pushes the floor up." We used a single equation, plugged in the same acceleration both times, and that's genuinely
                all there was to it. That's why the ball took the same {result.timeToFloorSeconds.toFixed(2)} seconds to reach the floor in
                Cabin A as it did in Cabin B — not roughly the same, but exactly the same, down to the last decimal place, because the
                calculation itself never had a way to know which cabin it was supposed to be describing. At {result.accelerationInG}g, the
                time to the floor is √(2 × {result.initialHeightMeters} ÷ {result.accelerationMetersPerSecondSquared.toFixed(1)}) ={' '}
                {result.timeToFloorSeconds.toFixed(2)} seconds, and the same formula gives the same {result.timeToFloorSeconds.toFixed(2)}{' '}
                seconds for both cabins. Think of it like a recipe that never mentions the name of the kitchen it's cooked in: run the same
                recipe twice, in two different kitchens, and you get the same dish both times. Here, the "recipe" is the math, and the two
                "kitchens" are gravity and acceleration.
              </p>
              <p style={pointStyle}>
                <strong>2. This is called the equivalence principle.</strong> Being at rest in a gravitational field, and accelerating
                through empty space with no gravity at all, produce exactly the same local effects. A local experiment — one confined
                entirely inside the sealed cabin — can't tell them apart.
              </p>
              <p style={pointStyle}>
                <strong>3. The same idea, the other way round: free fall.</strong> Astronauts on the International Space Station float. A
                common guess is that there is no gravity up there. There is: NASA says Earth's gravity at the station's height is still
                about {NASA_STATION_GRAVITY_PERCENT} percent of its strength on the ground (NASA Glenn gives {NASA_GLENN_GRAVITY_PERCENT} percent at about{' '}
                {NASA_GLENN_HEIGHT_MILES} miles up; our own calculation, at the 400 kilometres the station orbits at, gives {stationShare.toFixed(1)} percent). A person who
                weighs 100 pounds on the ground would weigh about {Math.floor(stationShare)} to {NASA_STATION_GRAVITY_PERCENT} pounds there. The astronauts float
                because they are in <em>free fall</em>. The station, the astronaut and every object inside are all falling toward Earth together, and they
                also move sideways so fast (about {(Math.round(stationMph / 1000) * 1000).toLocaleString('en-US')} miles an hour: NASA says{' '}
                {NASA_STATION_SPEED_MPH.toLocaleString('en-US')}, and a circular orbit at the station's height works out at {stationMph.toLocaleString('en-US')}) that they keep
                falling <em>around</em> Earth and never hit it. Because everything falls together, nothing presses the astronaut against
                the floor. The astronaut and a dropped apple fall at the same rate, so the apple seems to hang in the air beside them.
              </p>
              <p style={pointStyle}>
                You can feel a small taste of this on a fun-park drop ride. When the cabin starts to fall, you and a coin let go of in front
                of you fall together, and the coin seems to hover. (NASA makes this same comparison.)
              </p>
              <figure style={{ margin: '1rem 0', padding: 0 }}>
                <img
                  src={`${import.meta.env.BASE_URL}images/gravity-equivalence/iss036e018295-nasa-water-bubble.jpg`}
                  alt="A smiling astronaut with her hair floating out around her head and a round water bubble hanging in the air in front of her face; her face appears upside down in the bubble."
                  width={1280}
                  height={850}
                  style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
                />
                <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', color: '#333', lineHeight: '1.6' }}>
                  <strong>A real photograph from inside the space station.</strong> NASA astronaut Karen Nyberg, 12 July 2013, in the
                  station's Unity module, with a water bubble floating in front of her face. Her hair floats too. <em>Image: NASA (Johnson
                  Space Center), NASA Image and Video Library, ID iss036e018295, "Faces in water bubbles". The NASA record names no
                  photographer.</em>
                  <br />
                  <strong>What you are looking at.</strong> Nothing here is drawn or calculated. The bubble hangs in the air, her hair
                  floats up and out, and her face shows upside down in the water, because the water bends the light like a lens.
                  <br />
                  <strong>Why it matters.</strong> The station is in free fall around Earth, and so are the astronaut, the water and the
                  camera, so nothing presses the water against a floor. Water pulls itself into the shape with the smallest surface, a
                  sphere (NASA). On the ground its own weight would flatten it or make it run; in free fall nothing does, so the sphere stays.
                  <br />
                  <strong>Where the real picture comes from.</strong> <em>Measured</em>: a photograph taken aboard the station (the NASA
                  record gives no photographer). It
                  is a real picture, not one of this page's drawings, and it carries no guess mark.
                </figcaption>
              </figure>
              <p style={pointStyle}>
                <strong>4. This is where Einstein started.</strong> If gravity and acceleration are genuinely indistinguishable, gravity
                might not be an ordinary force at all, but something about the shape of space and time itself — a question later
                experiments in this chapter will take up.
              </p>
              <p style={pointStyle}>
                <strong>5. A word of care.</strong> What you saw is a calculation. We used one formula for both cabins, so it was certain
                that they would agree: the agreement was built in, and nothing here tested it. Whether a real ball in a real rocket and a
                real ball on a real planet move the same way is a question for real experiments. Real experiments have tested it for real
                objects. One of them, the MICROSCOPE satellite, compared how two different metals fall in orbit and found no difference, to
                within a few parts in a thousand million million (about {parts15(MICROSCOPE_RESULT.cnesPrecision)} in 10<sup>15</sup>, CNES). It spent two and a
                half years in orbit and gathered about {MICROSCOPE_RESULT.scienceMonths} months of the measurements that count. The links below this
                explanation lead to the paper and to plain accounts of it.
              </p>
              <p style={pointStyle}>
                <strong>6. How sure are we?</strong> Look at the ladder of tests, from old to new. In the 1890s the Hungarian physicist Loránd Eötvös
                measured whether things of different materials are pulled alike, to roughly one part in a hundred million (his sources differ: one part in
                10<sup>8</sup> to 10<sup>9</sup>). Lunar laser ranging, which fires lasers at mirrors left on the Moon, reached 7 parts in 10<sup>14</sup>. The MICROSCOPE
                satellite (2016 to 2018) found <strong>{parts15(MICROSCOPE_RESULT.eta)} ± {parts15(MICROSCOPE_RESULT.statistical)} ± {parts15(MICROSCOPE_RESULT.systematic)} parts
                in 10<sup>15</sup></strong>: the first ± is the statistical give-or-take, the second the possible systematic error, both at one standard error. As a check on
                itself, the same satellite compared two cylinders of the <em>same</em> metal and found{' '}
                <strong>{parts15(MICROSCOPE_RESULT.referenceEta)} ± {parts15(MICROSCOPE_RESULT.referenceStatistical)} ± {parts15(MICROSCOPE_RESULT.referenceSystematic)}</strong> parts in
                10<sup>15</sup>: a difference of nothing from the same metal means it was not producing false differences (the paper says &ldquo;no sign of unaccounted
                systematic errors&rdquo;).
              </p>
              <p style={pointStyle}>
                <strong>What it means.</strong> Every test so far finds no difference, and the best one is roughly ten million times tighter than Eötvös&rsquo;s (between
                about {millions(Math.min(...eotvosRatios))} and {millions(Math.max(...eotvosRatios))} million times, depending on which source you use for his result; this is
                our arithmetic). <strong>Why it matters.</strong> A single crack, a tiny difference between how two materials fall, would mean the equivalence principle is
                incomplete. None has been found, in a satellite that was built to look for one.
              </p>
              <p style={pointStyle}>
                <strong>What is not settled.</strong> MICROSCOPE is the tightest test we found for ordinary matter as of December 2026; two 2026 tests (a torsion balance and
                atoms on the China Space Station) were much less precise. One published study (Nobili and Anselmi, 2025) questions how MICROSCOPE&rsquo;s data were processed;
                that is a disagreement about method, not a competing result. Two things are not covered by these tests: <strong>a cabin large enough to notice tides</strong>{' '}
                (Experiment 3 of this chapter), and <strong>antimatter</strong> (Cosmic Horizons 8).
              </p>
              <p style={pointStyle}>
                <strong>7. Where next?</strong> This page used one formula for two cabins and found that the ball did the same in both. <strong>Experiment 2</strong> of this
                chapter (does gravity change time?) takes the same idea and asks what it means for clocks. <strong>Experiment 3</strong> (tidal effects) asks what happens when
                the cabin is big enough that gravity is not the same everywhere in it: that is the one place where the two cabins can be told apart. <strong>Experiment 4</strong>{' '}
                (curved spacetime) follows from it. If you want to see the idea tested on something unusual, <strong>Cosmic Horizons 8</strong> asks whether antimatter falls
                down.
              </p>
              <p style={{ ...pointStyle, marginBottom: 0 }}>
                Try other accelerations in Part 2 to see the same thing: whatever you choose, the two lines lie on top of each other.
              </p>
            </div>
  )
}

export function EquivalencePrincipleTutor({ predictionChoice, result, onExplained }: EquivalencePrincipleTutorProps) {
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
  const choicePhrase = predictionChoice === 'sameWay' ? 'the same way' : 'differently'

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
              'Look at the graph. It has two lines, a solid indigo one for Cabin A and a dashed amber one for Cabin B. Do they lie on top of each other, or apart? Your guess is the white marker at the end of the lines.'}
            {tutorStep === 'compare' &&
              `You guessed that the ball would move ${choicePhrase} in the two cabins. That is the white marker. Look at the graph again: what do you notice when you compare what you expected with what was drawn?`}
            {tutorStep === 'conceptual' &&
              'If you were sealed inside one of these cabins with no windows, could you have figured out which one you were in, just from watching the ball?'}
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

      {tutorStep === 'explained' && <EquivalencePrincipleExplanation predictionChoice={predictionChoice} result={result} />}
    </div>
  )
}
