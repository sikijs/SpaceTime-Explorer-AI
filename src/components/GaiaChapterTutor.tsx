import { useState } from 'react'
import {
  arcsecToMicro,
  baselineRatioSixMonthsToOneDay,
  ESA_BASELINE_KM,
  errorFraction,
  GAIA_TECH,
  gaiaNumbers,
  GUESS_STAR_PARSEC,
  LIGHT_YEARS_PER_PARSEC,
  markGuesses,
  oneDayJumpArcsec,
  predictedDr4Error,
  REACH_CHOICES,
  SHIFT_CHOICES,
  sixMonthSwingArcsec,
  type ReachChoiceId,
  type ShiftChoiceId,
} from '../physics/gaiaChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { GaiaChapterFieldGuide } from './GaiaChapterFieldGuide'
import { shiftText } from './GaiaChapterPictures'

// Our Eyes in Space, Chapter 4 (Gaia): Part 4, the tutor. The wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1). Three typed questions (observe, compare with the predictions,
// one conceptual question), then the explanation, which marks both guesses first. Every number comes from the physics module (gaiaChapter.ts), never typed in by hand (CLAUDE.md §9). The predictions are marked only
// in the explanation (CLAUDE.md §12, §13). The tutor says what is known and what is not: the formula and the reach are this page's own; ESA's predicted errors are predictions; no measured precision for Release 3 or 4
// was found; the relativity link is an aim set before launch and no result page was found; the black holes are left to the field guide (decision 10); and no cut-off for a good measurement is named.
// The field guide (GaiaChapterFieldGuide.tsx, build step 7) follows the explanation.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface GaiaChapterTutorProps {
  shiftGuess: ShiftChoiceId | null
  reachGuess: ReachChoiceId | null
  onExplained?: () => void
  // For render tests only: start at a later step so that the explanation can be checked without clicking through the questions.
  initialStep?: TutorStep
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')
const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US')

export function GaiaChapterTutor({ shiftGuess, reachGuess, onExplained, initialStep = 'observe' }: GaiaChapterTutorProps) {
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

  const n = gaiaNumbers()
  const marks = markGuesses(shiftGuess, reachGuess)
  const label = (choices: readonly { id: string; label: string }[], id: string | null) => (id === null ? 'nothing' : lowerFirst(choices.find((c) => c.id === id)!.label))
  const reachRounded = withCommas(Math.round(n.reachLightYears / 1000) * 1000)
  const dayJump = oneDayJumpArcsec(GUESS_STAR_PARSEC)
  const t = GAIA_TECH

  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }} data-testid="gaia-tutor">
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>
      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          {tutorStep === 'observe' && (
            <>
              <p style={paragraphStyle}>
                Look at <strong>Picture 1</strong>: where does the cyan diamond sit on the upper scale, and what is it measuring? What does the lower scale say about the star’s distance? Then look at <strong>Picture 2</strong>: where does the cyan diamond sit in panel A, and what do the marks in panel B show?
              </p>
              <p style={paragraphStyle}>Tell me what you see, in your own words. There is no wrong answer here.</p>
            </>
          )}
          {tutorStep === 'compare' && (
            <>
              <p style={paragraphStyle}>Now bring your guesses back. They are drawn in white on the real pictures, so you can see each guess next to the real numbers.</p>
              <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 1)” in Picture 1</strong> is your guess for the yearly shift of a star {GUESS_STAR_PARSEC} parsecs away. How does it sit beside the cyan diamond on the upper scale?
                </li>
                <li>
                  <strong>The white box “YOUR GUESS (Prediction 2)” in panel A of Picture 2, and the white arrow below the ruler in panel B,</strong> are your guess for how far away a star is whose shift is as small as Gaia’s smallest. How does the box sit beside the cyan diamond, and where does the white arrow sit on the ruler of shifts compared with the cyan diamond for Gaia’s 24 µas?
                </li>
              </ul>
              <p style={paragraphStyle}>
                Then check <strong>Table 2</strong>, which shows your guesses in brackets on the rows that carry the real numbers. Did anything surprise you? I won’t say yet whether your guesses were close, so tell me what you notice first.
              </p>
            </>
          )}
          {tutorStep === 'conceptual' && (
            <>
              <p style={paragraphStyle}>
                One last question before the explanation. A friend says: <strong>“Gaia does not need to wait six months. It could just photograph a star twice, a day apart, and measure how far it moved.”</strong> What would go wrong with that?
              </p>
              <p style={paragraphStyle}>Make a guess, even if you are not sure. You can look at Drawing A in Part 2 for a hint.</p>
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
            <strong>Your predictions.</strong> For Prediction 1 you answered <em>{label(SHIFT_CHOICES, marks.shift.guess)}</em>. The shift of a star {GUESS_STAR_PARSEC} parsecs away is {shiftText(n.shiftArcsec)}, which is nearest to <em>{label(SHIFT_CHOICES, marks.shift.answer)}</em>, so{' '}
            {marks.shift.matched ? 'your prediction matched.' : 'your prediction did not match.'} For Prediction 2 you answered <em>{label(REACH_CHOICES, marks.reach.guess)}</em>. A star whose shift is {n.factsheetErrorMicroArcsec} microarcseconds is about {reachRounded} light-years away, which is nearest to <em>{label(REACH_CHOICES, marks.reach.answer)}</em>, so{' '}
            {marks.reach.matched ? 'your prediction matched.' : 'your prediction did not match.'} Nothing here is graded.
          </p>
          <p style={paragraphStyle}>
            <strong>1. The finger and Earth’s orbit.</strong> Close one eye, then the other, and your finger seems to jump against the wall, because each eye looks from a different place. Gaia does the same with Earth’s whole orbit. ESA says that “Every 6 months, Earth moves halfway around its orbit”, which stretches the 6 centimetres between your eyes to “some {withCommas(ESA_BASELINE_KM / 1e6)} million kilometres”. The star seems to jump against the far-away stars between the two views. The parallax p is half of that jump, because the two views are on opposite sides of the Sun: for a star at {GUESS_STAR_PARSEC} parsecs the jump is {shiftText(sixMonthSwingArcsec(GUESS_STAR_PARSEC))} and p is {shiftText(n.shiftArcsec)}.
          </p>
          <p style={paragraphStyle}>
            <strong>2. The size of the shift.</strong> ESA defines a parsec as the distance at which a star’s parallax would be one arcsecond, and it equals {LIGHT_YEARS_PER_PARSEC} light-years. A star ten times farther has a shift ten times smaller, so the shift in arcseconds is 1 divided by the distance in parsecs. This formula is this page’s own: no ESA page gives it, but it follows from ESA’s definition. For {GUESS_STAR_PARSEC} parsecs: 1 ÷ {GUESS_STAR_PARSEC} = {n.shiftArcsec} arcsecond, which is {Math.round(n.shiftMilliArcsec)} milliarcseconds. The nearest star, Proxima Centauri, is {sig(n.proximaParsec)} parsecs away (4.24 light-years), so its shift is 1 ÷ {sig(n.proximaParsec)} = {sig(n.proximaShiftArcsec)} arcsecond (calculated here). ESA says that even for the nearest stars the shift is “less than one arcsecond”, and so it is. Every other star shifts by less. An arcsecond is 1/3,600 of a degree, so the shift of the star at {GUESS_STAR_PARSEC} parsecs is about 1/36,000 of a degree.
          </p>
          <p style={paragraphStyle}>
            <strong>3. Why such small angles are hard, and how far they reach.</strong> ESA compares Gaia’s precision with the width of a human hair seen from 1,000 kilometres away. The factsheet gives {n.factsheetErrorMicroArcsec} microarcseconds for faint stars. The shift of a star is {n.factsheetErrorMicroArcsec} microarcseconds when its distance in parsecs is 1,000,000 ÷ {n.factsheetErrorMicroArcsec} = {withCommas(n.reachParsec)}, and {withCommas(n.reachParsec)} × {LIGHT_YEARS_PER_PARSEC} = {withCommas(n.reachLightYears)} light-years, about {reachRounded} (this page’s own sum). But that distance is the edge, not a limit that can be used. There the shift is exactly as big as the error, so the measurement says almost nothing about the distance. Closer in, the shift is bigger than the error and the distance is certain: at 1,000 parsecs a star shifts by {withCommas(arcsecToMicro(1 / 1000))} microarcseconds, and ESA’s predicted error of {predictedDr4Error(15)} microarcseconds (for a star of brightness 15) is {sig(errorFraction(predictedDr4Error(15)!, 1000) * 100, 2)} percent of it, while the predicted {predictedDr4Error(20)} microarcseconds for brightness 20 is {sig(errorFraction(predictedDr4Error(20)!, 1000) * 100, 2)} percent. These are ESA’s predictions, made before Release 4, not measured values. This page names no cut-off for a good measurement.
          </p>
          <p style={paragraphStyle}>
            <strong>4. What Gaia found.</strong> Gaia observed from July 2014 to {t.observingEnd} (the pages give 25 or 27 July for the start), and made, ESA says, “more than three trillion observations” of “two billion stars”. Data Release 3, on {t.dr3.date}, had {withCommas(t.dr3.sources)} sources, {withCommas(t.dr3.fullAstrometry)} of them with a full position solution (a position, a parallax and a motion). Data Release 4, on {t.dr4.date}, covers {t.dr4.months} months of observing. ESA describes it with three counts: about {t.dr4.objects} objects processed, “nearly two billion stars” in its map, and a parallax for “{t.dr4.parallaxStars} stars”, which ESA says is about 1 percent of the stars in the Milky Way. It also gave the first direct 3D map of the Large Magellanic Cloud’s disc from parallax, which is warped. A few of its other finds are in the field guide.
          </p>
          <p style={paragraphStyle}>
            <strong>5. Gaia and relativity.</strong> ESA’s “Fundamental physics” page, last updated in 2019, says that very accurate positions have to allow for the bending of light by gravity (general relativity), and that Gaia was designed to measure how much it bends to about 5 parts in 10 million. That page gives the aims set before launch. No page read gives a result of that test, so this page does not.
          </p>
          <p style={paragraphStyle}>
            <strong>6. About the question you were asked.</strong> A day is a short time on Earth’s orbit. Earth moves about 2π × 1 astronomical unit in a year, which is 2π ÷ 365.25 = 0.0172 astronomical units in a day, against the 2 astronomical units across the orbit that Gaia uses by waiting six months. The baseline is about {Math.round(baselineRatioSixMonthsToOneDay())} times shorter, so the jump is about {Math.round(baselineRatioSixMonthsToOneDay())} times smaller (this sum is this page’s own, for a circular orbit). For the star at {GUESS_STAR_PARSEC} parsecs, a six-month jump of {shiftText(sixMonthSwingArcsec(GUESS_STAR_PARSEC))} becomes {shiftText(dayJump)} a day apart, and an error that was {sig(errorFraction(n.factsheetErrorMicroArcsec, GUESS_STAR_PARSEC) * 100, 2)} percent of the shift would be about {Math.round(baselineRatioSixMonthsToOneDay())} times bigger beside it. Gaia also looks about {t.looksPerStar} times over five years, so each star is seen from many places on the orbit, not only two.
          </p>
          <p style={paragraphStyle}>
            <strong>7. How sure are we?</strong> The formula for the shift follows from ESA’s definition and agrees with the geometry (Table 1). Proxima’s shift is worked out from its distance, not read from a page. The {n.factsheetErrorMicroArcsec} microarcseconds is a planned precision for faint stars, from the factsheet. ESA’s errors by brightness are predictions, last updated in 2022, and no measured precision for Release 3 or 4 was found on a page read. The numbers for Release 4 are given with different counts on different pages, and the pages were read through a tool that summarises pages, so exact wording should be checked on the pages.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>8. Where next?</strong> The next chapter looks at TESS, a telescope that watches for the tiny dimming of a star when a planet passes in front of it, and what that dimming tells us about the planet’s size.
          </p>
          <GaiaChapterFieldGuide />
        </div>
      )}
    </div>
  )
}
