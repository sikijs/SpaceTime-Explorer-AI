import { useState } from 'react'
import {
  ANDROMEDA_LIGHT_YEARS,
  GW170817_JET,
  M87_HST1_MEASUREMENTS,
  MOON_MILES,
  NRAO_1994,
  SUN_MILES,
  anglesForApparentSpeed,
  greatestApparentSpeed,
  imageComparedWithShip,
  leastSpeedForSuperluminal,
  measuredPositionAt,
  runSeeingExperiment,
  sidewaysApparentSpeed,
} from '../physics/seeingThePast'
import { lightTimeMinutes, lightTravelSeconds } from '../physics/lightCones'
import type { Direction } from '../physics/seeingThePast'

type Prediction = 'slower' | 'same' | 'faster'
type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface SeeingThePastTutorProps {
  direction: Direction
  speed: number
  predicted: Prediction
  onExplained?: () => void
}

// How each answer reads when the tutor names the real result.
const answerPhrases: Record<Prediction, string> = {
  slower: "slower than the spaceship's real speed",
  same: "the same as the spaceship's real speed",
  faster: "faster than the spaceship's real speed",
}

const predictionClauses: Record<Prediction, string> = {
  slower: "its image would move slower than the spaceship's real speed",
  same: "its image would move at the same speed as the spaceship's real speed",
  faster: "its image would move faster than the spaceship's real speed",
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const


export const M87_JET_IMAGE = `${import.meta.env.BASE_URL}images/spacetime-m87/m87-jet-hst1-esahubble-opo0916h.jpg`

// Tutor points 7 to 10, the M87 picture and the source note (added 2 December 2026, docs/audit/spacetime-geometry/04-enrichment-draft-wording.md,
// section 2). Every number comes from src/physics/seeingThePast.ts (constants and functions with their sources) or from the Light Cones module.
// The pages were checked in their own text on 2 December 2026.
export function MoreOnWhatYouSee() {
  const beta = NRAO_1994.realBeta
  const angles = anglesForApparentSpeed(beta, NRAO_1994.apparentC)
  const large = angles ? angles.large : 0
  const small = angles ? angles.small : 0
  const sinL = Math.sin((large * Math.PI) / 180)
  const cosL = Math.cos((large * Math.PI) / 180)
  const sunMinutes = lightTimeMinutes(SUN_MILES)
  const moonSeconds = lightTravelSeconds(MOON_MILES * 1.609344)
  return (
    <div>
      <p style={paragraphStyle}>
        <strong>7. You already see the past.</strong> This is not only a thing for spaceships. Light always takes time to arrive, so what you see has always happened already. NASA&rsquo;s education
        pages say: &ldquo;we see the moon and sun, not as they are now, but as they were 1.3 seconds and 8.3 minutes ago, respectively&rdquo;, and NASA&rsquo;s Hubble pages say the Andromeda galaxy is{' '}
        {(ANDROMEDA_LIGHT_YEARS / 1e6).toFixed(1)} million light-years away, so &ldquo;observing Andromeda is like staring into a vision from 2.5 million years ago&rdquo;.
      </p>
      <p style={paragraphStyle}>
        <strong>A worked check.</strong> NASA gives the Sun&rsquo;s distance as {SUN_MILES.toLocaleString('en-US')} miles. Light covers about 186,000 miles every second, so{' '}
        {SUN_MILES.toLocaleString('en-US')} &divide; 186,000 = 500 seconds, about 8.3 minutes. For the Moon, {MOON_MILES.toLocaleString('en-US')} &divide; 186,000 = about 1.3 seconds. <em>(Our arithmetic, with
        NASA&rsquo;s distances; the exact figures are {sunMinutes.toFixed(2)} minutes and {moonSeconds.toFixed(2)} seconds.)</em>
      </p>
      <p style={paragraphStyle}>
        <strong>What this means.</strong> Everything you look at shows how it was a short while ago, or a very long while ago. <strong>Why it matters.</strong> It is the same effect as the spaceship&rsquo;s image.
        When the thing is moving toward you, as the spaceship was, the effect can change how fast it seems to move.
      </p>

      <p style={paragraphStyle}>
        <strong>8. A real jet.</strong> Real objects do this. NASA tells of a jet thrown out when two neutron stars collided: Hubble measured it moving at an apparent velocity of{' '}
        {GW170817_JET.hubbleApparentC === 7 ? 'seven' : GW170817_JET.hubbleApparentC} times the speed of light, and later radio telescopes found {GW170817_JET.radioApparentC === 4 ? 'four' : GW170817_JET.radioApparentC} times. NASA says:
        &ldquo;In reality, nothing can exceed the speed of light, so this &lsquo;superluminal&rsquo; motion is an illusion&rdquo;, and &ldquo;In essence the jet is chasing its own light.&rdquo; The jet was in truth moving at
        least {(GW170817_JET.leastBeta * 100).toFixed(2)} percent of light speed. In 1994 radio astronomers found the first example inside our own Galaxy: a blob in the object GRS 1915+105 that seemed to move at{' '}
        {Math.round(NRAO_1994.apparentC * 100)} percent of the speed of light, while the material was really moving at {Math.round(beta * 100)} percent (NRAO).
      </p>
      <p style={paragraphStyle}>
        <strong>Where this page&rsquo;s experiment fits.</strong> Your spaceship came straight toward the lab, so its image went along the line of sight. A real jet usually points a little to one side of our line
        of sight, and what we measure on the sky is its sideways motion. The sideways speed, as a fraction of light speed, is <strong>&beta; sin &theta; &divide; (1 &minus; &beta; cos &theta;)</strong>, where &beta; is the real
        speed as a fraction of light speed and &theta; is the angle between the jet and our line of sight (Marshall Cohen&rsquo;s essay on the NASA/IPAC Extragalactic Database). The bottom of the fraction, 1 &minus; &beta; cos
        &theta;, is the same &ldquo;chasing its own light&rdquo; factor as in this page&rsquo;s v &divide; (1 &minus; v). The top, &beta; sin &theta;, is the part of the motion across the sky.
      </p>
      <p style={paragraphStyle}>
        <strong>A worked check.</strong> Take the GRS 1915+105 numbers: a real speed of {Math.round(beta * 100)} percent, so &beta; = {beta}. At an angle of {large.toFixed(1)} degrees, sin &theta; = {sinL.toFixed(3)} and cos &theta; ={' '}
        {cosL.toFixed(3)}, so the apparent speed is {beta} &times; {sinL.toFixed(3)} &divide; (1 &minus; {beta} &times; {cosL.toFixed(3)}) = {(beta * sinL).toFixed(3)} &divide; {(1 - beta * cosL).toFixed(3)} ={' '}
        {sidewaysApparentSpeed(beta, large).toFixed(2)}. An angle of about {small.toFixed(1)} degrees gives the same {NRAO_1994.apparentC}. <em>(Our arithmetic. NRAO&rsquo;s release gives only the two percentages, not the angle.)</em> No
        angle can make the apparent speed larger than &beta;&gamma;, which is {greatestApparentSpeed(beta).toFixed(2)} for &beta; = {beta}. And no angle can make it larger than 1 unless &beta; is above 1 &divide; &radic;2 ={' '}
        {leastSpeedForSuperluminal().toFixed(3)}.
      </p>
      <p style={paragraphStyle}>
        <strong>What this means.</strong> To seem faster than light a jet must really be going very fast, and pointing fairly close to us. <strong>Why it matters.</strong> It is why astronomers can read a real speed out of an
        apparent one: the illusion is a measuring tool.
      </p>

      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={M87_JET_IMAGE}
          alt="A blue-toned close-up from Hubble of the centre of the galaxy M87: a glowing nucleus at lower left, a smaller bright knot labelled HST-1 beside it, and an arrow labelled Jet pointing up and right toward another bright knot at the edge."
          width={420}
          height={420}
          style={{ width: '100%', maxWidth: '420px', height: 'auto', borderRadius: '6px', display: 'block' }}
        />
        <figcaption style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem' }}>
          <p style={{ margin: '0.25rem 0' }}>
            <strong>How to read this picture.</strong> It is a real picture taken by the Hubble Space Telescope on 17 July 2002, not a drawing made for this page. It shows the centre of the galaxy M87, about 55
            million light-years away.
          </p>
          <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
            <li>
              <strong>The bright blob labelled &ldquo;Nucleus&rdquo;</strong> is the middle of the galaxy, where its black hole is. <strong>The smaller blob labelled &ldquo;HST-1&rdquo;</strong> is a knot in the jet, about 210
              light-years from the centre. <strong>The arrow labelled &ldquo;Jet&rdquo;</strong> points along the jet. <strong>The scale bar</strong> says 500 light-years across the bar, which is 153 parsecs, or 1.9 arcseconds on the
              sky. <strong>The &ldquo;N&rdquo; and &ldquo;E&rdquo; arrows</strong> show north and east. The picture is made with ultraviolet light, which our eyes cannot see, so the blue colour is chosen for display. <em>(That the
              colour is a display choice is our inference: ESA&rsquo;s caption names the filter, 232 nanometers, mid-ultraviolet.)</em>
            </li>
            <li>
              <strong>Look at</strong> the knot labelled HST-1. <strong>What it means:</strong> knots like this have been photographed again and again over the years, and their places on the sky seem to shift. Measured against the
              distance to M87, the shifts correspond to apparent speeds of several times the speed of light. <strong>Why it matters:</strong> this is the effect from this page, seen in a real object. The numbers are in point 9.
            </li>
          </ul>
          <p style={{ margin: '0.25rem 0 0' }}>
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the picture, by the Hubble Space Telescope (credit &ldquo;NASA, ESA and J. Madrid (McMaster University, Canada)&rdquo;; released by ESA/Hubble on 10 February
            2009 as opo0916h; ESA/Hubble images are released under the Creative Commons Attribution 4.0 licence, read on esahubble.org/copyright). <em>Calculated here:</em> nothing in the picture. <em>Imagined:</em> nothing. It
            carries no guess mark and no speed numbers.
          </p>
        </figcaption>
      </figure>

      <p style={paragraphStyle}>
        <strong>9. How sure are we, and what is still open.</strong> The idea that apparent faster-than-light motion is a light-travel-time illusion is the standard explanation, given by NASA, by NRAO and in the research
        papers. But real measurements are harder than the idea, and some numbers differ.
      </p>
      <ul style={{ ...paragraphStyle, paddingLeft: '1.5rem' }}>
        <li>
          <strong>The knot HST-1 in M87.</strong> A 1999 paper (Biretta, Sparks and Macchetto, using Hubble) measured eight features in the jet at apparent speeds of 4 to 6 times the speed of light, with new features from the
          knot HST-1 East at {M87_HST1_MEASUREMENTS[0].apparentC}. A 2019 X-ray study measured {M87_HST1_MEASUREMENTS[1].apparentC} &plusmn; {M87_HST1_MEASUREMENTS[1].plusMinus}, and a 2024 Chandra study{' '}
          {M87_HST1_MEASUREMENTS[2].apparentC} &plusmn; {M87_HST1_MEASUREMENTS[2].plusMinus}. <strong>But a 2026 Hubble study of the same knot reports {M87_HST1_MEASUREMENTS[3].apparentC} &plusmn;{' '}
          {M87_HST1_MEASUREMENTS[3].plusMinus} times the speed of light in 2002 to 2005 and about {M87_HST1_MEASUREMENTS[4].apparentC} &plusmn; {M87_HST1_MEASUREMENTS[4].plusMinus} from 2005 to 2022.</strong> We do not
          know whether the knot changed or the studies measure different things. This page does not choose.
        </li>
        <li>
          <strong>Is it matter or a wave?</strong> Chandra&rsquo;s blog says astronomers &ldquo;have not been able to definitively show that matter in the jet is moving at very close to the speed of light&rdquo;, and notes that a
          moving feature could be a wave or a shock.
        </li>
        <li>
          <strong>Where the formula comes from.</strong> NASA and NRAO give the idea in plain words. The formula above is from a textbook-level essay, whose Greek letters are shown as small pictures, so the page&rsquo;s wording
          was checked against its structure and against this page&rsquo;s own arithmetic.
        </li>
      </ul>
      <p style={paragraphStyle}>
        <strong>What this means.</strong> The explanation is firm; the individual numbers for one famous knot are not. <strong>Why it matters.</strong> A careful reader says which numbers disagree.
      </p>

      <p style={paragraphStyle}>
        <strong>10. Where next?</strong> Point 6 said this experiment did not show a spaceship moving across your line of sight. Four later experiments take up what you see of a fast-moving object:{' '}
        <strong>Spacetime Geometry 7, &ldquo;Where is the star?&rdquo;</strong> (does your motion change where a star appears), <strong>8, &ldquo;Does the color change?&rdquo;</strong>, <strong>9, &ldquo;The traveler&rsquo;s whole
        sky&rdquo;</strong> and <strong>10, &ldquo;What does a fast cube look like?&rdquo;</strong>
      </p>

      <p style={{ ...paragraphStyle, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        <strong>Source note.</strong> Our own words, not from a page: the postcard comparison (point 2), the steps of points 1 to 6, the worked checks in points 7 and 8, the choice of the blue colour as display (the
        picture in point 8) and the sentences that tie each source to this page. Figures and quotations from NASA, NRAO, Chandra and the papers were checked in the pages&rsquo; own text on 2 December 2026. <strong>Not
        read:</strong> Rees 1966 and Cohen and others 1971 (no abstract available), Whitney and others 1971 (the Science page returned 403), Mirabel and Rodriguez&rsquo;s full text (paywalled; its abstract has no speeds), any
        plain page that gives the formula, and any official page on the first quasars with superluminal motion. The 1994 speeds are from NRAO&rsquo;s release only.
      </p>
    </div>
  )
}

export function SeeingThePastTutor({ direction, speed, predicted, onExplained }: SeeingThePastTutorProps) {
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

  // Every number below comes from the experiment's own model, never typed in by hand.
  const two = (value: number) => value.toFixed(2)
  const run = runSeeingExperiment(direction, speed)
  const last = run.samples[run.samples.length - 1]
  const startPosition = two(measuredPositionAt(direction, speed, 0))
  const endPosition = two(measuredPositionAt(direction, speed, run.measuredDuration))
  const approaching = direction === 'approaching'
  const directionWords = approaching ? 'toward the lab' : 'away from the lab'
  const imageAboveLight = run.imageSpeed > 1
  // The tutor marks the guess here, and nowhere earlier (CLAUDE.md §12, §13). The answer is the module's, not typed in.
  const answer = imageComparedWithShip(direction, speed)
  const guessWasRight = predicted === answer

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
      {/* Wording approved by the owner on 2026-10-14 and, for the audit update, on 2026-11-21 (CLAUDE.md §28.1). Follows the tutor sequence in the specification:
          observe, compare with the prediction, one conceptual question, then the explanation and the limits. */}
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>
        Let's reflect on what you observed
      </h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={paragraphStyle}>
            {tutorStep === 'observe' &&
              'Look at Picture 1, Picture 2 and Panel B, and find the white YOUR GUESS ring. Then try other directions and speeds in Part 2. What do you notice about the hollow square compared with the solid square, and about the two lines in Picture 2?'}
            {tutorStep === 'compare' &&
              `You predicted that ${predictionClauses[predicted]}. In this run the spaceship really moved at ${two(run.measuredSpeed)}c and its image seemed to move at ${two(run.imageSpeed)}c. Find your white ring in Panel B and the hollow diamond. What do you notice?`}
            {tutorStep === 'conceptual' &&
              (approaching
                ? 'At the moment the lab looks, the telescope shows light that left the spaceship earlier. For a spaceship coming toward the lab, is the trip for the later light longer or shorter than the trip for the earlier light? What would that do to the gaps between the times when the pictures arrive?'
                : 'At the moment the lab looks, the telescope shows light that left the spaceship earlier. For a spaceship going away from the lab, is the trip for the later light longer or shorter than the trip for the earlier light? What would that do to the gaps between the times when the pictures arrive?')}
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
        <div>
          <p style={paragraphStyle}>
            <strong>Your guess.</strong> You guessed that {predictionClauses[predicted]}.{' '}
            {guessWasRight
              ? `Your guess was right. The image's speed was ${two(run.imageSpeed)}c, against the spaceship's ${two(run.measuredSpeed)}c.`
              : `Your guess was not right this time. The image was ${answerPhrases[answer]}: ${two(run.imageSpeed)}c against the spaceship's ${two(run.measuredSpeed)}c.`}
          </p>
          <p style={paragraphStyle}>
            <strong>1. What the drawings show, in your own numbers.</strong> The spaceship flew {directionWords} at{' '}
            {two(run.measuredSpeed)}c. It covered {two(run.distanceCovered)} light-seconds, from {startPosition}{' '}
            light-seconds away to {endPosition} light-seconds away, and that took {two(run.measuredDuration)} seconds on
            the lab's clock. Now the images. Light sent at the start, from {startPosition} light-seconds away, takes{' '}
            {startPosition} seconds to arrive, so the first image arrived at time {two(run.firstLooking)}. Light sent at
            the end, from {endPosition} light-seconds away, takes {endPosition} seconds, so the last image arrived at
            time {two(run.measuredDuration)} + {endPosition} = {two(run.lastLooking)}. The two images were{' '}
            {two(run.imageDuration)} seconds apart, so the image covered the same {two(run.distanceCovered)} light-seconds
            in {two(run.imageDuration)} seconds. That is {two(run.distanceCovered)} ÷ {two(run.imageDuration)} ={' '}
            {two(run.imageSpeed)}c, compared with the spaceship's real {two(run.measuredSpeed)}c.
          </p>
          <p style={paragraphStyle}>
            <strong>2. An everyday example: postcards.</strong> A friend travels toward you and mails you one postcard at
            the end of each day. Each card is mailed from a place a little closer to you than the one before, so its trip
            is a little shorter, and the cards arrive less than a day apart. If the friend travels away from you, each card
            is mailed from farther away, its trip is longer, and the cards arrive more than a day apart. The spaceship's
            light works like the postcards. For your spaceship, which flew {directionWords}, each later image had a{' '}
            {approaching ? 'shorter' : 'longer'} trip than the one before, so the images arrived{' '}
            {approaching ? 'closer together' : 'farther apart'} than the moments when the light was sent.
          </p>
          <p style={paragraphStyle}>
            <strong>3. The cone, pointing back in time.</strong> The light that reaches the telescope at one moment lies
            on the past light cone of that moment, the same cone as in Experiment 2 but turned to point back in time. The
            place where the cone crosses the spaceship's path is where the spaceship looks to be. It is always lower on
            the map, which means earlier, than where the spaceship really is at the moment of looking. In your run, at the
            last moment of looking, time {two(last.lookingTime)}, the spaceship really was {two(last.measuredPosition)}{' '}
            light-seconds away, but it looked to be {two(last.seenPosition)} light-seconds away, which is where it was at
            time {two(last.emissionTime)}. As the looking time goes up, the place where the cone crosses the path moves
            along the path at a different rate from the spaceship itself.
          </p>
          <p style={paragraphStyle}>
            <strong>4. Why this is not a contradiction.</strong> The spaceship's real speed, measured with the lab's ruler
            and clocks, was below the speed of light in every run. The image's speed is how fast the place where the
            spaceship <em>looks</em> to be changes. {imageAboveLight
              ? `In your run, that was ${two(run.imageSpeed)}c, which is more than the speed of light. `
              : `In your run it was ${two(run.imageSpeed)}c, which is less than the speed of light. `}
            Nothing breaks, because nothing travels along the image. Each picture is made by light that left the
            spaceship at a different time, and every piece of that light travels at the speed of light. No object and no
            signal moves from one place where the spaceship looks to be to the next. Astronomers describe the apparent faster-than-light motion of real jets in space as an illusion in the same way
            (see the links at the end of Part 3). Part 2's other runs show it too: a spaceship coming toward the lab faster than 0.5c gives an image faster than light, and one going away never does.
          </p>
          <p style={paragraphStyle}>
            <strong>5. What this effect is not.</strong> It comes only from the time light takes to travel. It would be
            there even in a world with no relativity. It is in this group because the difference between what is measured
            and what is seen is needed later, and because it uses the light cone you already know, pointing back in time.
            Effects that really are relativistic are a different matter.
          </p>
          <p style={paragraphStyle}>
            <strong>6. What was shown, and what was not.</strong> You saw one spaceship coming toward the lab at 0.6c in Part 1, and in Part 2 whatever settings you chose, flying toward or away from
            the lab at four possible speeds, one direction at a time, along one line. You saw only where the spaceship looks to
            be. You did not see its brightness or its color, and you did not see a spaceship moving across the line of
            sight, where the picture is different.
          </p>
          <MoreOnWhatYouSee />
        </div>
      )}
    </div>
  )
}
