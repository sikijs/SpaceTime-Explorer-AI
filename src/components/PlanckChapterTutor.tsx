import { useState } from 'react'
import {
  AFTERGLOW_K,
  DETECTOR_CHOICES,
  ESA_AFTERGLOW_K,
  FIXSEN_K,
  fluctuationMicroK,
  HFI_COOLDOWN_MONTHS,
  markGuesses,
  PERSON_K,
  peakWavelengthMm,
  planckNumbers,
  RELEASE_K,
  SKY_CHOICES,
  stageGlowRows,
  type DetectorChoiceId,
  type SkyChoiceId,
} from '../physics/planckChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { PlanckChapterFieldGuide } from './PlanckChapterFieldGuide'
import { glowText, kelvinText, wavelengthText } from './PlanckChapterPictures'

// Our Eyes in Space, Chapter 3 (Planck): Part 4, the tutor. The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1). Three typed questions (observe, compare with the predictions,
// one conceptual question), then the explanation, which marks both guesses first. Every number comes from the physics module (planckChapter.ts), never typed in by hand (CLAUDE.md §9). The predictions are marked
// only in the explanation (CLAUDE.md §12, §13). The tutor says what is known and what is not (Wien's peak and the glow comparison are this page's own; two figures for the temperature are in use; the passive stage's
// temperature has several figures), says that the glow comparison is for a heat-sensing detector and not for LFI's radio receivers (no page read says how LFI copes), and gives no verdict between sources.
// The field guide (PlanckChapterFieldGuide.tsx, build step 7) follows the explanation.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface PlanckChapterTutorProps {
  skyGuess: SkyChoiceId | null
  detectorGuess: DetectorChoiceId | null
  onExplained?: () => void
  // For render tests only: start at a later step so that the explanation can be checked without clicking through the questions.
  initialStep?: TutorStep
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')

export function PlanckChapterTutor({ skyGuess, detectorGuess, onExplained, initialStep = 'observe' }: PlanckChapterTutorProps) {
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

  const n = planckNumbers()
  const marks = markGuesses(skyGuess, detectorGuess)
  const label = (choices: readonly { id: string; label: string }[], id: string | null) => (id === null ? 'nothing' : lowerFirst(choices.find((c) => c.id === id)!.label))
  const stages = stageGlowRows()
  const stage = (id: string) => stages.find((s) => s.id === id)!
  const releasePeakMm = peakWavelengthMm(RELEASE_K)
  const personPeakMm = peakWavelengthMm(PERSON_K)

  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }} data-testid="planck-tutor">
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>
      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          {tutorStep === 'observe' && (
            <>
              <p style={paragraphStyle}>
                Look at <strong>Picture 1</strong>: where does the cyan diamond sit on the upper scale, and what is it measuring? What does the cyan diamond on the lower scale say about the waves that the glow gives off most brightly? Then look at <strong>Picture 2</strong>: where does the cyan diamond sit in panel A, and what do the bars in panel B show?
              </p>
              <p style={paragraphStyle}>Tell me what you see, in your own words. There is no wrong answer here.</p>
            </>
          )}
          {tutorStep === 'compare' && (
            <>
              <p style={paragraphStyle}>Now bring your guesses back. They are drawn in white on the real pictures, so you can see each guess next to the real numbers.</p>
              <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 1)” in Picture 1</strong> is your guess for the temperature of the sky’s afterglow. How does it sit beside the cyan diamond on the upper scale?
                </li>
                <li>
                  <strong>The white box “YOUR GUESS (Prediction 2)” in panel A of Picture 2, and the white bar at the bottom of panel B,</strong> are your guess for the temperature of HFI’s detectors. How does the box sit beside the cyan diamond, and how does the white bar compare with the cyan bar?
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
                One last question before the explanation. A friend says: <strong>“Space is cold, so just put Planck’s heat-sensing detectors in the shade of the Sun, with no special cooling.”</strong> What would go wrong, and what do you think Planck’s designers did instead?
              </p>
              <p style={paragraphStyle}>Make a guess, even if you are not sure. You can look at panel B in Picture 2 and at Drawing B in Part 2 for a hint.</p>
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
            <strong>Your predictions.</strong> For Prediction 1 you answered <em>{label(SKY_CHOICES, marks.sky.guess)}</em>. The afterglow’s temperature is {kelvinText(n.afterglowK)}, which is nearest to <em>{label(SKY_CHOICES, marks.sky.answer)}</em>, so{' '}
            {marks.sky.matched ? 'your prediction matched.' : 'your prediction did not match.'} For Prediction 2 you answered <em>{label(DETECTOR_CHOICES, marks.detector.guess)}</em>. HFI’s detectors were at {kelvinText(n.detectorK)}, which is nearest to <em>{label(DETECTOR_CHOICES, marks.detector.answer)}</em>, so{' '}
            {marks.detector.matched ? 'your prediction matched.' : 'your prediction did not match.'} Nothing here is graded.
          </p>
          <p style={paragraphStyle}>
            <strong>1. The afterglow and its temperature.</strong> ESA calls the cosmic microwave background “leftover radiation from the Big Bang”, and describes it as “pure thermal radiation”: a glow that depends on temperature alone. Its temperature was measured by the FIRAS instrument on the COBE satellite, at {FIXSEN_K.value} ± {FIXSEN_K.uncertainty} K (Fixsen 2009); ESA quotes {kelvinText(ESA_AFTERGLOW_K)}. This page uses {kelvinText(AFTERGLOW_K)}. Planck did not measure that number.
            What Planck measured were tiny differences from one part of the sky to another, “on the order of 1 part in 100,000” (ESA). Of {kelvinText(AFTERGLOW_K)}, that is {fluctuationMicroK().toFixed(0)} micro-kelvin: millionths of a degree, which is the scale ESA gives for Planck’s sensitivity (the {fluctuationMicroK().toFixed(0)} is this page’s own sum).
          </p>
          <p style={paragraphStyle}>
            <strong>2. Why the glow is microwaves.</strong> The hotter an object, the shorter the wavelength at which it glows brightest (ESA Education). Wien’s law gives the number: the brightest wavelength is a constant, 2.898 × 10⁻³ metre kelvin, divided by the temperature. For the afterglow: 2.898 × 10⁻³ ÷ {n.afterglowK} = {wavelengthText(n.peakWavelengthMm)}, about {Math.round(n.peakFrequencyGHz)} GHz, inside the range of Planck’s High Frequency Instrument. ESA says the waves are “roughly 1 millimetre”. For a person: 2.898 × 10⁻³ ÷ {PERSON_K} ={' '}
            {wavelengthText(personPeakMm)}, infrared, which is {Math.round(n.peakWavelengthMm / personPeakMm)} times shorter. Think of the stove ring again: it glows dull red when it is cooler and white when it is hotter (this comparison is this page’s own). The afterglow is so much colder than a person that its brightest waves are about {Math.round(n.peakWavelengthMm / personPeakMm)} times longer: far too long to see, and a telescope has to be built for them. The brightest wavelength
            is this page’s own sum with NIST’s exact constant; no official page states it in these words.
          </p>
          <p style={paragraphStyle}>
            <strong>3. Why it is so cold.</strong> ESA says that after about 380,000 years the glow had cooled to “around 3000 Kelvin”, and that its wavelengths have since grown, “redshifted”, to roughly 1 millimetre. The two fit together. {withCommas(RELEASE_K)} ÷ {n.afterglowK} = {withCommas(n.stretch)}, which agrees with NASA LAMBDA’s redshift of about 1100. And at {withCommas(RELEASE_K)} K, Wien’s law gives {wavelengthText(releasePeakMm)}; times {withCommas(n.stretch)} is{' '}
            {wavelengthText(releasePeakMm * n.stretch)}, the same wavelength as before (this sum is this page’s own). What makes the waves grow, and why it makes the glow colder, is the subject of the Cosmology chapters, and this chapter does not explain it.
          </p>
          <p style={paragraphStyle}>
            <strong>4. Why a detector that senses heat must be colder than the signal.</strong> ESA says Planck’s detectors needed extreme cooling because “their own heat did not swamp the signal from the sky”, and compares the signal, differences about a million times smaller than one degree, to “measuring from Earth the heat produced by a rabbit sitting on the Moon”. Picture 2’s panel B shows the idea with Planck’s law. At the afterglow’s brightest wavelength, a body at {kelvinText(stage('warm').kelvin)} glows{' '}
            {glowText(stage('warm').times)}, a body at {kelvinText(stage('passive').kelvin)} {glowText(stage('passive').times)}, a body at {kelvinText(stage('lfi').kelvin)} {glowText(stage('lfi').times)}, a body at {kelvinText(stage('fourK').kelvin)} {glowText(stage('fourK').times)}, and a body at {kelvinText(n.detectorK)} {glowText(stage('hfi').times)}: nothing at all. A bolometer senses heat, so a bolometer that glowed more brightly than the sky would feel
            its own glow more than the sky’s. That is why HFI’s bolometers were kept at {kelvinText(n.detectorK)}, about {Math.round(n.detectorTimesColder)} times colder than the sky itself. This is a simplified picture, worked out on this page; it does not explain why exactly {kelvinText(n.detectorK)} was needed (the Planck US Data Center says the bolometers “must be cooled and operated at 0.1 Kelvin in order to minimize sources of noise”), and it is not a model of Planck’s real detectors.
          </p>
          <p style={paragraphStyle}>
            <strong>A limit on that picture.</strong> The Low Frequency Instrument (LFI) ran at {kelvinText(stage('lfi').kelvin)}, which is warmer than the sky, and it worked. Its receivers are radio receivers, not heat sensors, and they work differently. No page read says how they cope with their own glow, so this page does not say. The comparison above is for a detector that senses heat, like HFI’s.
          </p>
          <p style={paragraphStyle}>
            <strong>5. How Planck got so cold.</strong> The solar panel at the bottom always faces the Sun and shadows the rest, and three reflective shields send the base’s heat out to space (ESA). That cooled the telescope passively to about 50 K, which ESA gives as “about −223 °C (or 50 K)”; another ESA page says about −230 °C, and the Planck wiki measured the mirror at 35.9 K and the baffle at 42.3 K, so the figure depends on the part and the page. From there, active coolers took the instruments lower: LFI to {kelvinText(stage('lfi').kelvin)},
            a 4 K stage, and for HFI a dilution cooler, which dilutes one kind of helium into another (the Planck wiki), to reach {kelvinText(n.detectorK)}. ESA says there is “an astounding 300 K” between the warm and cold ends of the spacecraft. HFI’s coolant lasted {HFI_COOLDOWN_MONTHS.actual} months, against a plan of {HFI_COOLDOWN_MONTHS.nominal}, and ran out in January 2012 “just as expected”.
          </p>
          <p style={paragraphStyle}>
            <strong>6. About the question you were asked.</strong> The shade is not enough, for two reasons. First, the shade alone cooled the telescope only to about 50 K, and a body at {kelvinText(stage('passive').kelvin)} glows {glowText(stage('passive').times)} at the afterglow’s brightest wavelength, far too bright for a heat sensor looking for a glow of {kelvinText(n.afterglowK)}. Second, space itself is not colder than the afterglow: the sky’s glow is {kelvinText(n.afterglowK)} (this is this page’s own reasoning, not a statement from a page). So a detector that
            just sat in the shade could not be colder than the glow it measures, and Planck’s designers added active coolers, a chain of stages, down to {kelvinText(n.detectorK)} for HFI.
          </p>
          <p style={paragraphStyle}>
            <strong>7. How sure are we?</strong> The afterglow’s temperature is a measurement, and the two figures in use agree to within its error bar. The brightest wavelength follows from a standard law with an exact constant. The glow comparison is a simplified picture, not a model of Planck’s detectors, and it does not apply to LFI’s receivers. The passive stage’s temperature has several figures. The stretching sum uses ESA’s rounded 3,000 K and LAMBDA’s rounded redshift. The {fluctuationMicroK().toFixed(0)} micro-kelvin is this page’s own sum from ESA’s rounded “1 part in 100,000”. The pages were read through a tool that summarises pages, so exact wording
            should be checked on the pages.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>8. Where next?</strong> The next chapter looks at Gaia, the telescope that is mapping the positions of stars: how far a star appears to shift in the sky over a year, and what that shift tells us about its distance.
          </p>
          <PlanckChapterFieldGuide />
        </div>
      )}
    </div>
  )
}
