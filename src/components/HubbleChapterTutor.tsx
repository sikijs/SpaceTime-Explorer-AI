import { useState } from 'react'
import {
  diffractionLimitArcsec,
  effectiveResolutionArcsec,
  HUBBLE_MIRROR_M,
  hubbleNumbers,
  lightGatheredRatio,
  LIGHT_CHOICES,
  markGuesses,
  PUPIL_DARK_ADAPTED_M,
  SHARPNESS_CHOICES,
  twoStars,
  widerMirror,
  type LightChoiceId,
  type SharpnessChoiceId,
} from '../physics/hubbleChapter'
import { HubbleChapterFieldGuide } from './HubbleChapterFieldGuide'
import { scientificText, withCommas } from './HubbleChapterPictures'

// Our Eyes in Space, Chapter 1 (Hubble): Part 4, the tutor. The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1). Three typed questions (observe, compare with the predictions,
// one conceptual question), then the explanation, which marks both guesses first. Every number comes from the physics module (hubbleChapter.ts), never typed in by hand (CLAUDE.md §9). The predictions are marked
// only in the explanation (CLAUDE.md §12, §13). The tutor does not say why NASA's 40,000 differs from the arithmetic: it says what is known (the arithmetic) and what is not (how NASA got its figure) and gives no verdict.
// The history in point 6 is from NASA's "The History of Hubble" page (read 2026-12-21 through a summarising tool: re-check the wording on the page). Unsourced here: the bucket comparison.
// The field guide (HubbleChapterFieldGuide.tsx) follows the explanation.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface HubbleChapterTutorProps {
  lightGuess: LightChoiceId | null
  sharpGuess: SharpnessChoiceId | null
  onExplained?: () => void
  // For render tests only: start at a later step so that the explanation can be checked without clicking through the questions.
  initialStep?: TutorStep
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const arc = (v: number) => (v < 0.1 ? v.toFixed(4) : v.toFixed(2))

export function HubbleChapterTutor({ lightGuess, sharpGuess, onExplained, initialStep = 'observe' }: HubbleChapterTutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>(initialStep)
  const [responseInput, setResponseInput] = useState('')

  const handleContinue = () => {
    if (responseInput.trim() === '') return
    if (tutorStep === 'observe') setTutorStep('compare')
    else if (tutorStep === 'compare') setTutorStep('conceptual')
    else if (tutorStep === 'conceptual') {
      setTutorStep('explained')
      onExplained?.()
    }
    setResponseInput('')
  }
  const isResponseEmpty = responseInput.trim() === ''

  const n = hubbleNumbers()
  const marks = markGuesses(lightGuess, sharpGuess)
  const label = (choices: readonly { id: string; label: string }[], id: string | null) => (id === null ? 'nothing' : choices.find((c) => c.id === id)!.label.toLowerCase())
  const wider = widerMirror(4)
  const widerDiameter = 4 * HUBBLE_MIRROR_M
  const widerDiffraction = diffractionLimitArcsec(widerDiameter)
  const widerGround = effectiveResolutionArcsec(widerDiffraction, n.groundArcsec)
  const stars = twoStars(0.3, HUBBLE_MIRROR_M, 550e-9, n.groundArcsec)
  const sixMm = lightGatheredRatio(HUBBLE_MIRROR_M, 0.006)
  const eightMm = lightGatheredRatio(HUBBLE_MIRROR_M, 0.008)
  const widthRatio = HUBBLE_MIRROR_M / PUPIL_DARK_ADAPTED_M

  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }}>
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>
      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          {tutorStep === 'observe' && (
            <>
              <p style={paragraphStyle}>
                Look at <strong>Picture 1</strong>: where do the cyan diamond and the green diamond sit, and how far apart are they? Then look at <strong>Picture 2</strong>: where does the ground’s diamond sit, and where do the three diamonds for Hubble sit beside it?
              </p>
              <p style={paragraphStyle}>Tell me what you see, in your own words. There is no wrong answer here.</p>
            </>
          )}
          {tutorStep === 'compare' && (
            <>
              <p style={paragraphStyle}>Now bring your guesses back. They are drawn in white on the real pictures, so you can see each guess next to the real numbers.</p>
              <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 1)” in Picture 1</strong> is your guess for how many times more light Hubble’s mirror gathers than an eye. How does it sit beside the cyan and green diamonds?
                </li>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 2)” in Picture 2</strong> is your guess for how much finer a detail Hubble can tell apart. How does it sit beside the diamonds for Hubble and the one for the ground?
                </li>
              </ul>
              <p style={paragraphStyle}>
                Then check <strong>Table 1</strong>, which shows your guesses in brackets on the rows that carry the real numbers. Did anything surprise you? I won’t say yet whether your guesses were close, so tell me what you notice first.
              </p>
            </>
          )}
          {tutorStep === 'conceptual' && (
            <>
              <p style={paragraphStyle}>
                One last question before the explanation. Suppose a telescope on the ground had a mirror <strong>four times wider</strong> than Hubble’s. It would gather more light. Would its pictures also be <strong>sharper</strong> than Hubble’s? Tell me why you think so, or why not.
              </p>
              <p style={paragraphStyle}>Make a guess, even if you are not sure. You can try wider mirrors and different amounts of blur in Drawing A in Part 2.</p>
            </>
          )}
          <textarea
            value={responseInput}
            onChange={(e) => setResponseInput(e.target.value)}
            placeholder="Type your thoughts here..."
            style={{ width: '100%', minHeight: '100px', padding: '0.75rem', fontSize: '0.875rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit', resize: 'vertical' }}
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
          {/* The predictions are marked here, in the explanation, and nowhere earlier, so the learner reasons first (CLAUDE.md §12). */}
          <p style={paragraphStyle}>
            <strong>Your predictions.</strong> For Prediction 1 you answered <em>{label(LIGHT_CHOICES, marks.light.guess)} more light than an eye</em>. The area rule gives {withCommas(n.lightRatio)} and NASA’s page states {withCommas(n.lightRatioNasa)}; both are nearest to{' '}
            <em>{label(LIGHT_CHOICES, marks.light.answer)}</em>, so {marks.light.matched ? 'your prediction matched.' : 'your prediction did not match.'} For Prediction 2 you answered <em>{label(SHARPNESS_CHOICES, marks.sharpness.guess)}</em>. The three numbers make the ground’s blur{' '}
            {n.sharpnessCalculated.toFixed(1)}, {n.sharpnessNasa.toFixed(0)} or {n.sharpnessAcs.toFixed(0)} times coarser than Hubble’s sharpest detail, and all three are nearest to <em>{label(SHARPNESS_CHOICES, marks.sharpness.answer)}</em>, so{' '}
            {marks.sharpness.matched ? 'your prediction matched.' : 'your prediction did not match.'} Nothing here is graded.
          </p>
          <p style={paragraphStyle}>
            <strong>1. What a mirror gathers.</strong> Think of rain in a bucket: a bucket twice as wide has four times the opening, so it collects four times as much rain. Light on a mirror works the same way, so what counts is the area of the opening, and the area of a circle goes as its width squared.
            Hubble’s mirror is {HUBBLE_MIRROR_M * 1000} mm across and the pupil {PUPIL_DARK_ADAPTED_M * 1000} mm, which is {widthRatio.toFixed(0)} times wider. So it gathers about {widthRatio.toFixed(0)} × {widthRatio.toFixed(0)} = {withCommas(n.lightRatio)} times as much.
          </p>
          <p style={paragraphStyle}>
            <strong>2. Why there are two numbers.</strong> NASA’s page says 40,000; the area rule gives {withCommas(n.lightRatio)}. Here is what we know: the rule is plain arithmetic, and for NASA’s figure to follow from it the pupil would have to be {(n.pupilNasaImpliesM * 1000).toFixed(0)} mm across. A 6 mm pupil would give {withCommas(sixMm)} and an 8 mm pupil {withCommas(eightMm)},
            so the answer depends on the pupil, but no ordinary pupil gives 40,000. Here is what we do not know: how NASA’s figure was worked out. The page does not say, so I do not know whether a different definition or comparison lies behind it. Neither number is a reason to doubt Hubble. The lesson is to check a figure against
            arithmetic when you can, and to say which number you are using.
          </p>
          <p style={paragraphStyle}>
            <strong>3. What sets how sharp a view is.</strong> Light is a wave, and waves spread out when they pass through an opening. A wider opening spreads them less. The textbook formula (OpenStax) for the smallest angle a mirror can tell apart is θ = 1.22 × wavelength ÷ diameter. For Hubble and light of 550 nanometres, θ = 1.22 × 550 × 10⁻⁹ ÷ {HUBBLE_MIRROR_M} ={' '}
            {scientificText((1.22 * 550e-9) / HUBBLE_MIRROR_M)} radians, which is {n.diffractionArcsec.toFixed(4)} arcsecond. NASA’s page says {n.nasaResolutionArcsec} and its 2004 page gives {n.acsArcsec} for the ACS camera in theory. The calculation lies between them. Doubling the mirror’s width halves the angle, so it makes the view twice as sharp.
          </p>
          <p style={paragraphStyle}>
            <strong>4. Why the ground cannot match it.</strong> Air that is always moving blurs every star. NASA’s 2004 page gives one telescope’s blur as about {n.groundArcsec} arcsecond. That is {n.sharpnessCalculated.toFixed(1)} times coarser than Hubble’s {n.diffractionArcsec.toFixed(4)}. In Drawing A, two stars {0.3} arcsecond apart are told apart from space ({arc(stars.space.resolutionArcsec)} arcsecond)
            and run together on the ground ({arc(stars.ground.resolutionArcsec)} arcsecond): the air, not the mirror, hides the detail.
          </p>
          <p style={paragraphStyle}>
            <strong>5. About the question you were asked.</strong> A mirror four times wider ({widerDiameter.toFixed(1)} m) gathers {wider.lightFactor} times as much light, so the pictures would be brighter. Its own limit would be {wider.finerFactor} times finer, {arc(widerDiffraction)} arcsecond. But on the ground the blur of the air, {n.groundArcsec} arcsecond, is the larger number, so
            the view is still held to {widerGround} arcsecond: no sharper than a narrower mirror under the same air. This chapter models only that rule. It does not model any way of correcting for the air, so it cannot say whether one exists or how well it works. So a wider ground mirror gathers more light, and above the air it would
            also be sharper, but under the same blur it is not sharper.
          </p>
          <p style={paragraphStyle}>
            <strong>6. Why sharpness matters: Hubble’s first mirror.</strong> NASA’s history page says that when Hubble began returning science data in 1990, stars were surrounded by large, fuzzy halos of light. The mirror’s edges had been ground too flat by just a fraction of the width of a human hair, because of a flaw in the test equipment. So a flaw of a fraction of a hair’s width was enough to spoil the view. In December 1993 astronauts fitted a device called COSTAR, which put corrective mirrors into the light paths of Hubble’s other instruments. This chapter treats every mirror as perfect.
          </p>
          <p style={paragraphStyle}>
            <strong>7. How sure are we?</strong> The calculations are exact arithmetic on the inputs, but the inputs are not equally firm: the mirror’s width is NASA’s; the pupil’s 7 mm is from a lecture; the formula is a textbook’s; the ground’s 0.8 is one telescope’s figure from 2004. NASA’s own two figures, the 40,000 and the comparison with a dime, do not match simple arithmetic, and this page does not know why.
            The pages were read through a tool that summarises pages, so exact wording should be checked on the pages.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>8. Where next?</strong> The next chapter looks at Chandra, the X-ray telescope. Its mirrors are built differently from Hubble’s: they are nested like barrels, and X-rays “ricochet” off them at very shallow angles.
          </p>
          <HubbleChapterFieldGuide />
        </div>
      )}
    </div>
  )
}
