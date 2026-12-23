import { useState } from 'react'
import {
  EUCLID_FIELD_ABOUT_DEG2,
  EUCLID_FIELD_ESA_DEG2,
  EUCLID_RESULTS,
  EUCLID_TECH,
  ESA_MOONS,
  ESA_TIMES_HUBBLE,
  euclidNumbers,
  fieldRatio,
  FIRST_RELEASE,
  markGuesses,
  moonAreaDeg2,
  MOON_CHOICES,
  QUICK_RELEASE,
  SHARE_CHOICES,
  SKY_AREA_DEG2,
  SURVEY_AREA,
  SURVEY_YEARS,
  moonsIn,
  releasePercentOfTarget,
  type MoonChoiceId,
  type ShareChoiceId,
} from '../physics/euclidChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { percentOfSkyText } from './EuclidChapterPictures'
import { EuclidChapterFieldGuide } from './EuclidChapterFieldGuide'

// Our Eyes in Space, Chapter 7 (Euclid): Part 4, the tutor. The wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Three typed questions (observe, compare with the predictions,
// one conceptual question), then the explanation, which marks both guesses first. Every number comes from the physics module (euclidChapter.ts), never typed in by hand (CLAUDE.md §9). The predictions are marked only
// in the explanation (CLAUDE.md §12, §13). The tutor says what is known and what is not: the sky's area and the Moon's are this page's own sums, the survey area is 14,000 or 15,000, ESA's "270" names no camera,
// no page gives a December 2026 survey progress figure, and "as sharp as Hubble" is not said, because ESA says the opposite in part.
// The field guide (EuclidChapterFieldGuide.tsx, build step 7) follows the explanation.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface EuclidChapterTutorProps {
  shareGuess: ShareChoiceId | null
  moonGuess: MoonChoiceId | null
  onExplained?: () => void
  // For render tests only: start at a later step so that the explanation can be checked without clicking through the questions.
  initialStep?: TutorStep
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const count = (x: number) => (x >= 100 ? Math.round(x) : Number(x.toPrecision(3))).toLocaleString('en-US', { maximumFractionDigits: 3 })

export function EuclidChapterTutor({ shareGuess, moonGuess, onExplained, initialStep = 'observe' }: EuclidChapterTutorProps) {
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

  const n = euclidNumbers()
  const marks = markGuesses(shareGuess, moonGuess)
  const shareLabel = (id: string | null) => (id === null ? 'nothing' : lowerFirst(SHARE_CHOICES.find((c) => c.id === id)!.label))
  const moonLabel = (id: string | null) => (id === null ? 'nothing' : lowerFirst(MOON_CHOICES.find((c) => c.id === id)!.label))
  const sky = Math.round(SKY_AREA_DEG2).toLocaleString('en-US')
  const moonArea = moonAreaDeg2()

  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }} data-testid="euclid-tutor">
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>
      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          {tutorStep === 'observe' && (
            <>
              <p style={paragraphStyle}>
                Look at <strong>Picture 1</strong> and <strong>Picture 2</strong>. How big is the survey’s patch in the box that stands for the whole sky, and how big is the first release’s patch? In panel B of Picture 2, how does one Euclid picture compare with the full Moon?
              </p>
              <p style={paragraphStyle}>Tell me what you see, in your own words. There is no wrong answer here.</p>
            </>
          )}
          {tutorStep === 'compare' && (
            <>
              <p style={paragraphStyle}>Now bring your guesses back. They are drawn in white on the real pictures, so you can see each guess next to the real numbers.</p>
              <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 1)” in Picture 1, and the white dashed patch in the box,</strong> are your guess for the share of the sky that the survey covers. How do they sit beside the cyan diamond and the cyan patch?
                </li>
                <li>
                  <strong>The white box “YOUR GUESS (Prediction 2)” on the scale of Picture 2, and the white dashed patch in its box,</strong> are your guess for how many full Moons the first release takes. How do they compare with the cyan diamond and the thin cyan patch?
                </li>
              </ul>
              <p style={paragraphStyle}>
                Then check <strong>Table 2</strong>, which shows your guesses in brackets on the two rows that carry the real numbers. Did anything surprise you? I won’t say yet whether your guesses were close, so tell me what you notice first.
              </p>
            </>
          )}
          {tutorStep === 'conceptual' && (
            <>
              <p style={paragraphStyle}>
                One last question before the explanation. ESA says that Euclid’s mirror is smaller than Hubble’s, so “it will resolve fewer fine details”. <strong>Why would anyone build a telescope that sees less detail?</strong>
              </p>
              <p style={paragraphStyle}>Make a guess, even if you are not sure. Drawing A and Drawing B in Part 2 may help.</p>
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
            <strong>Your predictions.</strong> For Prediction 1 you answered <em>{shareLabel(marks.share.guess)}</em>. The six-year survey covers {SURVEY_AREA.paper.toLocaleString('en-US')} ÷ {sky} = {(n.surveyPercent / 100).toFixed(4)} of the whole sky, which is {percentOfSkyText(n.surveyPercent)}, nearest to <em>{shareLabel(marks.share.answer)}</em>, so{' '}
            {marks.share.matched ? 'your prediction matched.' : 'your prediction did not match.'} For Prediction 2 you answered <em>{moonLabel(marks.moons.guess)}</em>. The first big release would take about {Math.round(n.releaseMoons).toLocaleString('en-US')} full Moons, nearest to <em>{moonLabel(marks.moons.answer)}</em>, so{' '}
            {marks.moons.matched ? 'your prediction matched.' : 'your prediction did not match.'} Nothing here is graded.
          </p>
          <p style={paragraphStyle}>
            <strong>1. What a survey is, and the square degree.</strong> A telescope sees only a small patch of sky at a time, so a map of a large part of the sky is made by taking one picture after another and laying them side by side, like tiles on a floor (this comparison is this page’s own). Sky area is measured in square degrees: a patch one degree wide and one degree high. The full Moon is about half a degree across (NASA), so a square degree is a patch twice as wide as the Moon, and about five Moons in area (1 ÷ 0.196, this page’s own sum).
          </p>
          <p style={paragraphStyle}>
            <strong>2. How much of the sky.</strong> The whole sky is a sphere of sky all round us. Its area is 4π × (180 ÷ π)² = {sky} square degrees. No official page read states that number, so it is this page’s own sum from geometry; adding up 100,000 bands of sky gives the same. The survey’s planned area is about {SURVEY_AREA.paper.toLocaleString('en-US')} square degrees in the overview paper, and ESA’s older page says {SURVEY_AREA.esaPreLaunch.toLocaleString('en-US')}. So the survey is {SURVEY_AREA.paper.toLocaleString('en-US')} ÷ {sky} = {percentOfSkyText(n.surveyPercent)} of the sky (and {percentOfSkyText(n.surveyPercentEsaPreLaunch)} for 15,000): a little more than a third, which is what ESA says (“more than a third of the sky”). NASA’s page of 23 May 2024 says “almost a third”; this page takes no side.
          </p>
          <p style={paragraphStyle}>
            <strong>3. The Moon as a yardstick.</strong> A full Moon is a disc half a degree across, so its area is π × (0.5 ÷ 2)² = {moonArea.toFixed(5)} square degrees. One Euclid picture of {EUCLID_FIELD_ESA_DEG2} square degrees is {EUCLID_FIELD_ESA_DEG2} ÷ {moonArea.toFixed(5)} = {n.oneFieldMoons.toFixed(2)} Moons (ESA: “{ESA_MOONS.oneVisField} full moons”). The quick release of {QUICK_RELEASE.areaDeg2} square degrees is {Math.round(moonsIn(QUICK_RELEASE.areaDeg2))} Moons (ESA: “more than {ESA_MOONS.quickRelease}”). The first big release of {FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} square degrees is {FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} ÷ {moonArea.toFixed(5)} = {Math.round(n.releaseMoons).toLocaleString('en-US')} Moons (ESA: “{ESA_MOONS.firstRelease.toLocaleString('en-US')} full Moons”), and it is {percentOfSkyText(n.releaseSharePercent)} of the sky. ESA says it is “14%” of the survey’s target; this page’s sum for 1,900 ÷ 14,000 is {releasePercentOfTarget().toFixed(1)} percent. The release took about {EUCLID_RESULTS.firstRelease.observingMonths} months of observing, from spring 2024 to spring 2025 (ESA).
          </p>
          <p style={paragraphStyle}>
            <strong>4. Width against detail.</strong> ESA says that each Euclid pointing “spans an area {ESA_TIMES_HUBBLE} times larger than Hubble’s field of view”, without naming a camera. Hubble’s WFC3/UVIS camera sees 162 by 162 arcseconds, 0.002025 square degrees, so Euclid’s {EUCLID_FIELD_ESA_DEG2} square degrees is {count(fieldRatio(EUCLID_FIELD_ESA_DEG2, 'uvis'))} times that, and about {EUCLID_FIELD_ABOUT_DEG2} square degrees is {count(fieldRatio(EUCLID_FIELD_ABOUT_DEG2, 'uvis'))} times: ESA’s number is reproduced if Euclid’s field is about {EUCLID_FIELD_ABOUT_DEG2} square degrees (this page’s sums; no page says which camera ESA meant). But ESA also says: “Since Euclid has a smaller primary mirror than the Hubble Space Telescope, it will resolve fewer fine details, but the image quality will be outstanding and the lower resolution will be adequate to achieve its scientific goals.” This page does not say that Euclid is as sharp as Hubble, because no page read says it.
          </p>
          <p style={paragraphStyle}>
            <strong>5. Why wide: the dark universe.</strong> NASA says that normal matter makes up 5 percent of the universe, dark matter 27 percent and dark energy 68 percent; ESA says that “95% of the Universe is made up of dark matter and dark energy”, and that “a typical galaxy’s missing mass is ten times larger than the mass of its visible stars”. Euclid’s aim is to explore them. One way is weak lensing: matter “can act like a magnifying glass, bending and distorting light from galaxies and clusters behind it” (ESA). The change to each galaxy’s shape is only “a few percent”, so it can only be found “by analysing large numbers of sources in a statistical way” (ESA). So what is needed is not a few galaxies in great detail, but billions of galaxies, which is why ESA’s plan is “more than {EUCLID_TECH.galaxiesBillion} billion galaxies” out to {EUCLID_TECH.reachBillionLightYears} billion light-years across a third of the sky. This chapter names these ideas and does not teach them: the Cosmology group does.
          </p>
          <p style={paragraphStyle}>
            <strong>6. About the question you were asked.</strong> A telescope that sees less detail but much more sky is the right tool when the answer is hidden in numbers and not in a single object. A comparison, this page’s own: to learn how tall people are in a country, you need to measure many people roughly, not one person to the millimetre. ESA builds Euclid for the same reason, to count and measure very many galaxies well enough. A close-up of one galaxy is a different job, done by telescopes with narrower pictures, such as Hubble and Webb. (ESA’s FAQ says that in a single observation Euclid can record an area of the sky more than a hundred times bigger than Webb’s NIRCam camera can.)
          </p>
          <p style={paragraphStyle}>
            <strong>7. Where Euclid stands.</strong> The survey began on {EUCLID_TECH.surveyStart} and is planned to last {SURVEY_YEARS} years. ESA released a first quick look on {EUCLID_TECH.quickReleaseDate}, a second on {EUCLID_TECH.secondQuickReleaseDate} and the first big release on {FIRST_RELEASE.date}, with more than {FIRST_RELEASE.galaxiesMillion} million galaxies; a complete first release is due in {FIRST_RELEASE.fullReleaseDate}. Water ice forms on the optics from time to time and has to be cleared by warming the mirror: ESA’s paper of November 2026 says it needs “continued monitoring”. No page read gives how much of the survey is done in December 2026; the last figure read is 5,000 square degrees on {EUCLID_TECH.progress.date} (Caltech).
          </p>
          <p style={paragraphStyle}>
            <strong>8. How sure are we?</strong> The whole sky’s area and the Moon’s area are this page’s own sums. The survey’s area is the paper’s “about {SURVEY_AREA.paper.toLocaleString('en-US')}” or ESA’s {SURVEY_AREA.esaPreLaunch.toLocaleString('en-US')}. ESA’s Moon counts, “14%” and “{ESA_TIMES_HUBBLE} times” are rounded figures on ESA’s pages, and the last has no camera named. The picture counts leave out the overlaps and repeats of the real survey, so the real number of pictures is larger. The release’s area has three figures on three pages that measure different things. The pages were read through a tool that summarises pages, so exact wording should be checked on the pages. This page says nothing about Euclid’s funding.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>9. Where next?</strong> The next chapter looks at Roman, a telescope launched in 2026 that takes wide pictures like Euclid’s, and how many Hubble pictures fit in one of Roman’s.
          </p>
          <EuclidChapterFieldGuide />
        </div>
      )}
    </div>
  )
}
