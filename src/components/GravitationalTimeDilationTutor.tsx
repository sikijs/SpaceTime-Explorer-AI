import { useState } from 'react'
import { markGuess, ceilingTicksPerFloorTick, worked1g10mStrength } from '../physics/gravitationalTimeDilationExperiment'
import { TimeAtDifferentHeights } from './TimeAtDifferentHeights'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import type { GravitationalTimeDilationExperimentResult, PredictionChoice } from '../physics/gravitationalTimeDilationExperiment'

// Gravity and Curved Spacetime, Experiment 2's tutor (Part 4), audited to the newer rules (docs/audit/gravity-and-curved-spacetime/
// 02-draft-wording.md, section 9, approved by the owner on 2026-11-12 "all approved"). The prompts point to the white marker on the
// graph by name and give no verdict; the explanation marks the guess. Every number comes from the physics module (CLAUDE.md §9).

// 1.0904e-15 -> "1.09×10⁻¹⁵" (the tutor's worked example: g × h ÷ c² for 1g and 10 m)
function scientific(n: number): string {
  const exponent = Math.floor(Math.log10(n))
  const mantissa = (n / 10 ** exponent).toFixed(2)
  const sup = String(Math.abs(exponent))
    .split('')
    .map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
    .join('')
  return `${mantissa}×10${exponent < 0 ? '⁻' : ''}${sup}`
}

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface GravitationalTimeDilationTutorProps {
  predictionChoice: PredictionChoice
  result: GravitationalTimeDilationExperimentResult
  onExplained?: () => void
}

// The tutor's staircase drawing (added 26 November 2026) for point 4. It redraws, as a sketch, the setup of the 2010 NIST test (two clocks
// 33 cm apart in height). The only numbers in it are the ones the NIST release gives; it is not to scale, and it says so in its caption.
export function StairStepPicture() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <svg viewBox="0 0 560 300" role="img" aria-label="Two steps of a staircase. A clock on the lower step and a clock on the higher step, 33 centimeters higher. The higher clock is labelled as ticking very slightly faster." style={{ ...svgStyle, maxWidth: '560px' }}>
        <rect x={0} y={0} width={560} height={300} fill="#0b1020" rx={8} />
        {/* the two steps */}
        <polygon points="40,250 40,200 260,200 260,150 520,150 520,250" fill="#334155" stroke={MUTED_COLOR} strokeWidth={2} />
        <text x={150} y={232} fontSize="12" fill={TEXT_COLOR} textAnchor="middle">lower step</text>
        <text x={390} y={202} fontSize="12" fill={TEXT_COLOR} textAnchor="middle">higher step</text>
        {/* the lower clock */}
        <circle cx={150} cy={168} r={22} fill="none" stroke="#818cf8" strokeWidth={3} />
        <line x1={150} y1={168} x2={150} y2={152} stroke="#818cf8" strokeWidth={2} />
        <line x1={150} y1={168} x2={161} y2={172} stroke="#818cf8" strokeWidth={2} />
        <text x={150} y={126} fontSize="12" fontWeight="bold" fill="#818cf8" textAnchor="middle">Lower clock</text>
        <text x={150} y={142} fontSize="12" fill="#818cf8" textAnchor="middle">ticks very slightly slower</text>
        {/* the higher clock */}
        <circle cx={390} cy={118} r={22} fill="none" stroke="#f59e0b" strokeWidth={3} />
        <line x1={390} y1={118} x2={390} y2={102} stroke="#f59e0b" strokeWidth={2} />
        <line x1={390} y1={118} x2={401} y2={122} stroke="#f59e0b" strokeWidth={2} />
        <text x={390} y={76} fontSize="12" fontWeight="bold" fill="#f59e0b" textAnchor="middle">Higher clock</text>
        <text x={390} y={92} fontSize="12" fill="#f59e0b" textAnchor="middle">ticks very slightly faster</text>
        {/* the height difference */}
        <line x1={270} y1={146} x2={270} y2={196} stroke={TEXT_COLOR} strokeWidth={2} />
        <polygon points="270,142 264,152 276,152" fill={TEXT_COLOR} />
        <polygon points="270,200 264,190 276,190" fill={TEXT_COLOR} />
        <text x={280} y={176} fontSize="12" fontWeight="bold" fill={TEXT_COLOR}>33 cm</text>
        <text x={280} y={191} fontSize="12" fill={TEXT_COLOR}>(about 1 foot)</text>
        <text x={280} y={282} fontSize="11" fill={MUTED_COLOR} textAnchor="middle">Sketch, not to scale. Idea of the 2010 NIST test.</text>
      </svg>
      <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', color: '#333', lineHeight: '1.6' }}>
        <strong>How to read this drawing.</strong> Two identical clocks stand on two steps of a staircase. The higher step is 33
        centimeters, about 1 foot, above the lower one.
        <br />
        <strong>Look at</strong> the two clock labels. <strong>What it means:</strong> NIST found the higher clock ticks very slightly
        faster than the lower one. The difference adds up to about 90 billionths of a second over a 79-year lifetime. It is far too small
        to feel. <strong>Why it matters:</strong> it points the same way as your run: the higher clock is the faster one. It is not
        a calculation of this page; the real clocks showed it.
        <br />
        <strong>Look at</strong> the 33 cm arrow. <strong>What it means:</strong> the whole difference came from a height of about
        one stair. <strong>Why it matters:</strong> in your run the height difference was exaggerated so you could see the effect. The
        real effect is tiny, and it needed the steadiest clocks in the world to be measured.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured</em> (by NIST scientists, 2010): that the higher clock ticked
        faster, the 33 cm and the 90 billionths of a second. <em>Imagined for explanation:</em> the staircase and the clock faces, which
        are this page&rsquo;s own drawing and are not to scale. It carries no guess mark.
      </figcaption>
    </figure>
  )
}

export function GravitationalTimeDilationExplanation({
  predictionChoice,
  result,
}: {
  predictionChoice: PredictionChoice
  result: GravitationalTimeDilationExperimentResult
}) {
  const marking = markGuess(result, predictionChoice)
  const perFloorTick = ceilingTicksPerFloorTick(result).toFixed(2)
  return (
    <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>Your guess, marked.</strong> {marking.text}
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>1. A signal sent upward arrives redshifted.</strong> A light "tick" sent from
            the floor takes time to reach the ceiling — and the whole cabin keeps speeding up
            during that time. By the time each tick arrives, the ceiling has moved further than it
            would have if the cabin weren't accelerating, so each tick arrives stretched out —
            spread over a little more time than it was sent in. Stretching a wave out like this is
            called <strong>redshift</strong>: the name comes from visible light, where stretching
            a light wave out shifts its color toward the red end of the rainbow, but the same word
            is used for any wave — including these clock "ticks" — that arrives stretched out like
            this. That's why, over your run, the ceiling clock counted{' '}
            <strong>{perFloorTick}</strong> ticks for every{' '}
            <strong>1</strong> the floor clock counted. In this simplified model it is exactly
            that ratio, because the model's calculation is just <code>1 / (1 − strength)</code>,
            with your chosen strength of {result.strength}. (A real rocket would show a ratio
            extremely close to 1.)
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>Why does the acceleration cause this stretching?</strong> The key fact: light's
            speed doesn't depend on how fast the thing that sent it was moving — light always
            travels at the same speed, no matter what the floor was doing. That one fact is what
            makes acceleration matter. Follow the logic:
          </p>
          <ol
            style={{
              marginBottom: '1rem',
              paddingLeft: '1.5rem',
              fontSize: '0.95rem',
              color: '#333',
              lineHeight: '1.6',
            }}
          >
            <li style={{ marginBottom: '0.5rem' }}>
              Picture the exact instant the floor sends a light pulse upward. Right at that
              instant, let's say the whole cabin (floor and ceiling together) happens to be at
              some speed — call it "resting," just for this one moment.
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              The pulse needs a little time to cross the gap <code>h</code> up to the ceiling:
              roughly <code>t = h / c</code>.
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              But the rocket doesn't wait for the light — it keeps accelerating the entire time
              the pulse is in flight. So by the time the pulse arrives, the cabin has sped up by{' '}
              <code>v = a × t = a × (h / c)</code>.
            </li>
            <li style={{ marginBottom: '0.5rem' }}>
              That means the light was released when the cabin was at one speed, and it's being
              received by a cabin now moving faster, in the same direction the light is traveling
              — i.e., moving away from where it was launched. A receiver moving away from an
              emission point stretches out an incoming wave: an ordinary Doppler redshift, with
              fractional shift <code>v / c</code>.
            </li>
            <li>
              Substitute step 3's <code>v</code>: fractional redshift ={' '}
              <code>v / c = a × h / c²</code>. That's exactly the "strength" in this experiment's
              formula.
            </li>
          </ol>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>A daily-life picture.</strong> Imagine floating in calm air next to a drone
            that starts out sitting still, then flies upward, speeding up the whole time. You honk
            a horn once every second, aimed at the drone. Sound travels through the air at a fixed
            speed no matter how the drone moves, so each honk has to catch up to it — and since the
            drone keeps getting faster, each honk takes a little longer to catch up than the one
            before it. So the honks arrive at the drone spaced out more than one second apart: the
            drone hears your steady horn drop in pitch, even though you never moved. That's the
            same mismatch that stretches out the rocket's light ticks.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>A worked example.</strong> Picture a rocket accelerating at 1g, with the two
            clocks 10 meters apart. The strength is then about g × h ÷ c² = 9.8 × 10 ÷ c², where
            c is the speed of light. That comes to about{' '}
            <strong>{scientific(worked1g10mStrength())}</strong>. So if the floor sends one tick a
            second, the ticks arrive at the ceiling about {scientific(worked1g10mStrength())}{' '}
            seconds further apart than they were sent: an almost immeasurably small stretch, but
            the same effect the experiment shows you, exaggerated.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>2. This is gravitational time dilation.</strong> In Experiment 1, you found
            that a cabin at rest under gravity and a cabin accelerating through empty space are
            locally indistinguishable. If that's true, the same thing that happened to these two
            clocks in the accelerating rocket must also happen to two clocks at different heights
            in a real gravitational field, with no acceleration or motion involved at all: the
            lower clock runs slow, the higher clock runs fast.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>A note on "time dilation."</strong> This is a different effect from the time
            dilation you saw in Relativity Experiment 3, the moving clock. There, a clock ran slow because it was moving
            relative to another clock — and that worked both ways: each clock looked slow from the
            other one's point of view. Neither clock was really "the slow one."
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            Here, it's different. The floor and ceiling clocks aren't moving relative to each other
            at all — they're both fixed to the same cabin. What's different is where they are: one
            lower, one higher. And this time, it only goes one way: the floor clock really does run
            slower, no matter who's watching — someone on the floor, someone on the ceiling, or
            someone outside. That's because acceleration (and gravity) has a direction — "up"
            toward the ceiling, "down" toward the floor — that both clocks share, unlike the moving
            clock's effect, which came from relative motion instead. Motion causes a "looks slow from
            over there" kind of effect; being lower in gravity (or acceleration) causes a real,
            one-way slowdown that everyone agrees on.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>3. This is real.</strong> The effect here is exaggerated so you could see it —
            a real building or rocket would show a change far too small to notice. But it's
            genuinely there: GPS satellites, high above the ground, have their clocks correct for
            exactly this effect, or their signals would drift out of sync with clocks on the
            ground.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>4. A real test, one step up a staircase.</strong> In 2010, scientists at NIST (the US National Institute of Standards
            and Technology) compared two nearly identical atomic clocks in different laboratories, joined by a 75-meter optical fiber.
            They raised one clock by 33 centimeters, about 1 foot, which is about the height of one stair. The higher clock ran at a
            slightly faster rate than the lower one, as the theory predicted. NIST says the difference adds up to about 90 billionths of
            a second over a 79-year lifetime, far too small for a person to notice. It is far smaller than the effect in your run, which
            was made large so that you could see it. This is the same direction you saw: the higher clock runs faster. (NIST news
            release, 23 September 2010.) In 2022, a team at JILA did the same kind of test over only about a millimeter, the width of a
            sharp pencil tip, using the top and bottom of a single cloud of ultracold atoms, and again the lower atoms ticked more slowly.
            (JILA release, 16 February 2022.)
          </p>
          <StairStepPicture />
          <TimeAtDifferentHeights />
          <p style={{ marginBottom: '0', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            Try other strengths in Part 2 to see the same thing: the bigger the strength, the
            bigger the gap between the two lines.
          </p>
        </div>
  )
}

export function GravitationalTimeDilationTutor({
  predictionChoice,
  result,
  onExplained,
}: GravitationalTimeDilationTutorProps) {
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
  const choicePhrase = predictionChoice === 'sameRate' ? 'the same rate' : 'different rates'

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
              'Look at the graph. It has two lines, a solid indigo one for the floor clock and a dashed amber one for the ceiling clock. Do they climb together, or do they pull apart? Your guess is the white marker at the end of the lines.'}
            {tutorStep === 'compare' &&
              `You guessed that the clocks would tick at ${choicePhrase}. That is the white marker. Look at the graph again: what do you notice when you compare what you expected with what was drawn?`}
            {tutorStep === 'conceptual' &&
              'Why do you think the ceiling clock ran faster than the floor clock, if both clocks are identical and experience the same acceleration?'}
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

      {tutorStep === 'explained' && (
        <GravitationalTimeDilationExplanation predictionChoice={predictionChoice} result={result} />
      )}
    </div>
  )
}
