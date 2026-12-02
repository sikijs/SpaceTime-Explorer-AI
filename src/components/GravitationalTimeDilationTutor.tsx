import { useState } from 'react'
import {
  markGuess,
  ceilingTicksPerFloorTick,
  worked1g10mStrength,
  towerFractionalGain,
  POUND_REBKA_TOWER_METRES,
  POUND_REBKA_FRACTIONAL_SHIFT,
  POUND_REBKA_PER_METRE,
  HAFELE_KEATING,
  GRAVITY_PROBE_A_PPM_ESA,
  GRAVITY_PROBE_A_PPM_NASA_ABSTRACT,
  GALILEO_DEVIATION,
  GALILEO_UNCERTAINTY,
  galileoUncertaintyPercent,
  gravityProbeToGalileoRatio,
} from '../physics/gravitationalTimeDilationExperiment'
import { sci } from './GravitationalTimeDilationFieldGuide'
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


const tutorParagraph = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

// Tutor point 5 (added 2 December 2026, docs/audit/gravity-and-curved-spacetime/02-gravity7-draft-wording.md, section 2). Every figure is
// a constant or a function in the physics module, with its source there. The pages were read on 2 December 2026 through a summarising tool.
export function HowSureAreWe() {
  const hk = HAFELE_KEATING
  return (
    <div>
      <p style={tutorParagraph}>
        <strong>5. How sure are we?</strong> Three questions matter: has it been tested, how closely, and in how many different ways?
      </p>
      <ul style={{ ...tutorParagraph, paddingLeft: '1.5rem' }}>
        <li>
          <strong>On the ground.</strong> In 1959 and 1960 Robert Pound and Glen Rebka sent light up and down a {POUND_REBKA_TOWER_METRES}-meter tower at Harvard. The size of the effect for
          that height is about {sci(POUND_REBKA_FRACTIONAL_SHIFT, 1)}, which is {sci(POUND_REBKA_PER_METRE)} for every meter of height. <em>That per-meter figure is the one the
          page&rsquo;s own formula gives: {sci(towerFractionalGain(1))}, and one tenth of the 1.09×10⁻¹⁵ for your 10-meter cabin.</em> (Source: the <em>Physics Today</em> obituary of
          Pound, 2010. We could not read the 1960 paper, so we give no precision for it.)
        </li>
        <li>
          <strong>In the air.</strong> In 1971 Joseph Hafele and Richard Keating flew atomic clocks round the world on airliners. The clocks that flew east differed from the clocks left
          on the ground by {hk.east.measured.value} ± {hk.east.measured.plusMinus} billionths of a second, where {hk.east.predicted.value} ± {hk.east.predicted.plusMinus} was predicted. The
          ones that flew west differed by +{hk.west.measured.value} ± {hk.west.measured.plusMinus}, where +{hk.west.predicted.value} ± {hk.west.predicted.plusMinus} was predicted. (US Naval
          Observatory.) <em>These flights mixed speed with height, so they test both effects together, not height alone.</em>
        </li>
        <li>
          <strong>In a rocket.</strong> In 1976 Gravity Probe A carried a hydrogen maser clock 10,000 kilometers up. ESA says it confirmed the prediction &ldquo;to within{' '}
          {GRAVITY_PROBE_A_PPM_ESA} parts per million&rdquo;. (NASA&rsquo;s record of the paper has a summary of its abstract that reads {GRAVITY_PROBE_A_PPM_NASA_ABSTRACT}. We have not resolved the
          difference.)
        </li>
        <li>
          <strong>In orbit round the Earth.</strong> In 2018 two Galileo navigation satellites in stretched-out orbits gave a result within (+{(GALILEO_DEVIATION * 1e5).toFixed(2)} ±{' '}
          {(GALILEO_UNCERTAINTY * 1e5).toFixed(2)}) × 10⁻⁵ of the prediction. That is {galileoUncertaintyPercent().toFixed(4)} percent, about {gravityProbeToGalileoRatio().toFixed(1)} times
          closer than Gravity Probe A. (ESA; Delva and others. <em>The {gravityProbeToGalileoRatio().toFixed(1)} is this page&rsquo;s arithmetic on ESA&rsquo;s {GRAVITY_PROBE_A_PPM_ESA} parts per
          million, and it matches the paper&rsquo;s own figure.</em>)
        </li>
        <li>
          <strong>On a bench.</strong> NIST (2010, 33 centimeters) and JILA (2022, about a millimeter) tested it with clocks only a short step apart, as in point 4.
        </li>
      </ul>
      <p style={tutorParagraph}>
        <strong>What this means.</strong> The effect has been checked on a tower, in aeroplanes, in a rocket, in satellites and on a laboratory bench, and every result agrees with the
        prediction within its uncertainty. <strong>Why it matters.</strong> Each method has different weak points. When all of them agree, a mistake in one of them is unlikely to be the reason.
      </p>
      <p style={tutorParagraph}>
        <strong>What we do not know.</strong> This page&rsquo;s figure of 1.09×10⁻¹⁵ is for its own made-up cabin, not a measurement. And these are figures from pages we read, not from
        the original papers in every case: the Science, Nature and Physical Review Letters pages could not be read.
      </p>
    </div>
  )
}

// Tutor point 6 (added 2 December 2026): where next, with forward pointers (no teaching of the later experiments here).
export function WhereNext() {
  return (
    <div>
      <p style={tutorParagraph}>
        <strong>6. Where next?</strong> Clocks are still getting better. In 2025 the European Space Agency put an atomic-clock ensemble, ACES, on the International Space Station.
        ESA says it was switched on on 28 April 2025, runs for a two-year science mission and will compare clocks &ldquo;to one part in 10¹⁷&rdquo;. We found no results page as of 2 December
        2026. The second may also be redefined: the standards body BIPM says a decision on a new definition, based on optical clocks, is planned for 2030 &ldquo;provided there is consensus
        and the mandatory criteria are met&rdquo; (page last updated 13 October 2026).
      </p>
      <p style={tutorParagraph}>
        <strong>On this page&rsquo;s journey:</strong> Experiment 3 (tidal effects: why gravity is not just a push), Experiment 4 (curved spacetime) and Experiment 9 (real clocks in orbit:
        GPS). <strong>Further on:</strong> Cosmic Horizons 9 (can a clock tell its height?), 10 (does time tick faster on the Moon?) and 11 (the fastest spacecraft).
      </p>
    </div>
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
          <HowSureAreWe />
          <WhereNext />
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
