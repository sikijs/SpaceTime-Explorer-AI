import { useState } from 'react'
import {
  cameraFieldDeg2,
  cameraPixels,
  DATA,
  dataOverHubble,
  dataOverWebb,
  DATES,
  FIELD_CHOICES,
  HUBBLE_IR,
  hubbleIrFieldDeg2,
  markGuesses,
  MIRROR,
  mirrorMassFraction,
  nasaAndromedaPerRomanPicture,
  NASA_FIELD,
  PIXEL_CHOICES,
  romanNumbers,
  WFI,
  type FieldChoiceId,
  type PixelChoiceId,
} from '../physics/romanChapter'
import { tutorNumbers } from '../physics/romanTutor'
import { lowerFirst } from './ChandraChapterPictures'
import { RomanChapterFieldGuide } from './RomanChapterFieldGuide'

// Our Eyes in Space, Chapter 8 (Roman): Part 4, the tutor. The wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Three typed questions (observe, compare with the predictions,
// one conceptual question), then the explanation, which marks both guesses first. Every number comes from the physics modules (romanChapter.ts, romanTutor.ts), never typed in by hand (CLAUDE.md §9). The predictions
// are marked only in the explanation (CLAUDE.md §12, §13). The tutor says what is known and what is not: NASA's pages differ on the survey areas, the temperatures, the fuel life and the pixel count; the field
// ratio, the pixel ratio and the diffraction limits are this page's own sums; "most capable" and "wide and deep" are not said, because no page read says them.
// The field guide (RomanChapterFieldGuide.tsx, build step 7) follows the explanation.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface RomanChapterTutorProps {
  fieldGuess: FieldChoiceId | null
  pixelGuess: PixelChoiceId | null
  onExplained?: () => void
  // For render tests only: start at a later step so that the explanation can be checked without clicking through the questions.
  initialStep?: TutorStep
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const count = (x: number) => (x >= 100 ? Math.round(x) : Number(x.toPrecision(3))).toLocaleString('en-US', { maximumFractionDigits: 3 })
const fixed = (x: number, d: number) => x.toFixed(d)

export function RomanChapterTutor({ fieldGuess, pixelGuess, onExplained, initialStep = 'observe' }: RomanChapterTutorProps) {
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

  const n = romanNumbers()
  const t = tutorNumbers()
  const marks = markGuesses(fieldGuess, pixelGuess)
  const fieldLabel = (id: string | null) => (id === null ? 'nothing' : lowerFirst(FIELD_CHOICES.find((c) => c.id === id)!.label))
  const pixelLabel = (id: string | null) => (id === null ? 'nothing' : lowerFirst(PIXEL_CHOICES.find((c) => c.id === id)!.label))
  const romanPixels = cameraPixels(WFI.detectors, WFI.pixelsPerSide)
  const hubbleDeg2 = hubbleIrFieldDeg2()
  const pixelRatioPerArea = n.pixelRatio / n.hubblePixelAreaOverRoman

  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }} data-testid="roman-tutor">
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>
      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          {tutorStep === 'observe' && (
            <>
              <p style={paragraphStyle}>
                Look at <strong>Picture 1</strong> and <strong>Picture 2</strong>. How many of Hubble’s infrared pictures does it take to fill just one of Roman’s 18 detectors, the cyan squares in Picture 1? And how do the two blocks of squares in Picture 2 compare?
              </p>
              <p style={paragraphStyle}>Tell me what you see, in your own words. There is no wrong answer here.</p>
            </>
          )}
          {tutorStep === 'compare' && (
            <>
              <p style={paragraphStyle}>Now bring your guesses back. They are drawn in white on the real pictures, so you can see each guess next to the real numbers.</p>
              <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 1)” in Picture 1, and the white dashed patch in Roman’s box,</strong> are your guess for how many Hubble infrared pictures fit in one Roman picture. How do they sit beside the cyan diamond and the amber grid?
                </li>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 2)” on the scale of Picture 2, and the white dashed block of squares,</strong> are your guess for how many times more pixels Roman’s camera has. How do they compare with the cyan diamond and the cyan block?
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
                One last question before the explanation. Roman’s mirror is the same size as Hubble’s, and NASA says its pictures are just as sharp. <strong>How can it then see a patch of sky about two hundred times wider?</strong>
              </p>
              <p style={paragraphStyle}>Make a guess, even if you are not sure. Drawing A in Part 2 may help.</p>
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
            <strong>Your predictions.</strong> For Prediction 1 you answered <em>{fieldLabel(marks.field.guess)}</em>. One Roman picture of {WFI.activeFieldDeg2} square degrees holds {WFI.activeFieldDeg2} ÷ {hubbleDeg2.toFixed(5)} = {fixed(n.fieldRatio, 1)} Hubble infrared pictures, nearest to <em>{fieldLabel(marks.field.answer)}</em>, so{' '}
            {marks.field.matched ? 'your prediction matched.' : 'your prediction did not match.'} For Prediction 2 you answered <em>{pixelLabel(marks.pixels.guess)}</em>. Roman’s camera has {romanPixels.toLocaleString('en-US')} ÷ {n.hubblePixels.toLocaleString('en-US')} = {fixed(n.pixelRatio, 1)} times as many pixels, nearest to <em>{pixelLabel(marks.pixels.answer)}</em>, so{' '}
            {marks.pixels.matched ? 'your prediction matched.' : 'your prediction did not match.'} Nothing here is graded.
          </p>
          <p style={paragraphStyle}>
            <strong>1. A pixel, a detector and a field.</strong> A <em>pixel</em> is one tiny light-sensitive square, a <em>detector</em> is the chip that holds many of them, and the <em>field</em> is the patch of sky that the camera sees in one picture. Each pixel looks at a small square of sky, so the field is the number of pixels times the sky that one pixel covers. For Roman’s Wide Field Instrument that is {WFI.detectors} × {WFI.pixelsPerSide.toLocaleString('en-US')}² × {WFI.pixelScaleArcsec}² ÷ 3,600² = {fixed(cameraFieldDeg2(WFI.detectors, WFI.pixelsPerSide, WFI.pixelScaleArcsec), 4)} square degrees (NASA gives {WFI.activeFieldDeg2}; this page’s sum gives a little more, because of rounding). A comparison, this page’s own: a wall painted with a wide roller covers more in one stroke than one painted with a narrow brush, because the roller is wider; a camera with more pixels, each seeing the same amount of sky, is wider in the same way.
          </p>
          <p style={paragraphStyle}>
            <strong>2. How many Hubble pictures fit in one Roman picture.</strong> Hubble’s infrared camera sees {HUBBLE_IR.widthArcsec}″ × {HUBBLE_IR.heightArcsec}″ = {(HUBBLE_IR.widthArcsec * HUBBLE_IR.heightArcsec).toLocaleString('en-US')} square arcseconds, which is {hubbleDeg2.toFixed(5)} square degrees (÷ 12,960,000). So {WFI.activeFieldDeg2} ÷ {hubbleDeg2.toFixed(5)} = {fixed(n.fieldRatio, 1)}. That is this page’s own sum. NASA says that Roman’s images capture “a patch of the sky at least 100 times larger” than Hubble’s, and its technical sheet says “≈200× larger than Hubble’s WFC3-IR camera”; and that it took Hubble’s Wide Field Camera 3 “{NASA_FIELD.andromeda.hubblePointings} pointings to cover roughly the same area Roman could cover with just {NASA_FIELD.andromeda.romanPointings}”, which is {NASA_FIELD.andromeda.hubblePointings} ÷ {NASA_FIELD.andromeda.romanPointings} = {count(nasaAndromedaPerRomanPicture())} per Roman picture. The numbers agree: “at least 100” is true of {fixed(n.fieldRatio, 1)}. And one Roman detector, the question you were asked, sees {n.perDetector.toFixed(2)} Hubble infrared pictures (this page’s sum: one detector’s field divided by Hubble’s).
          </p>
          <p style={paragraphStyle}>
            <strong>3. How many times more pixels.</strong> Roman has {WFI.detectors} × {WFI.pixelsPerSide.toLocaleString('en-US')}² = {romanPixels.toLocaleString('en-US')} pixels (this page’s sum; NASA’s pages say “300 megapixels” and JPL’s says 288). Hubble’s infrared camera has one detector of {HUBBLE_IR.pixelsPerSide.toLocaleString('en-US')}² light-sensitive pixels, {n.hubblePixels.toLocaleString('en-US')}. The ratio is {fixed(n.pixelRatio, 1)}, which is bigger than the field ratio of {fixed(n.fieldRatio, 1)}. Why? Roman’s pixels are a little smaller: {t.pixelScaleArcsec}″ against {t.hubblePixelScaleArcsec}″ (rounded), so in area one Hubble pixel is ({t.hubblePixelScaleArcsec} ÷ {t.pixelScaleArcsec})² = {fixed(t.pixelAreaRatio, 2)} times one Roman pixel. If the pixels were all the same size, the field would grow with the pixels, and {fixed(n.pixelRatio, 1)} ÷ {fixed(t.pixelAreaRatio, 2)} = {fixed(pixelRatioPerArea, 1)} is what is left once Roman’s smaller pixels are allowed for. It is not exactly {fixed(n.fieldRatio, 1)}, because Hubble’s field is stated as {HUBBLE_IR.widthArcsec}″ × {HUBBLE_IR.heightArcsec}″, while its pixels and the rounded 0.13″ would give a field a little larger (this page’s own sum).
          </p>
          <p style={paragraphStyle}>
            <strong>4. Why it can be wide and still sharp.</strong> Sharpness has two limits. One is the mirror: the finest detail that a mirror of diameter D can show at a wavelength λ is about 1.22 × λ ÷ D (the same idea as in Chapter 1). For Roman’s {MIRROR.romanM} m mirror at the two ends of the camera’s light, 0.48 and 2.3 micrometres, that is {fixed(t.diffraction.blue, 3)}″ and {fixed(t.diffraction.red, 3)}″ (this page’s own sums). Hubble’s mirror is the same size, so the limit is the same at the same wavelength. The other limit is the pixel: a camera cannot show details smaller than its pixels, and Roman’s pixel of {t.pixelScaleArcsec}″ lies between those two limits. NASA’s words are that Roman’s pictures have “the same crisp resolution as Hubble’s”. So the answer to the question you were asked is that a wider field does not need a bigger mirror: it needs more pixels, each seeing about as much sky as one of Hubble’s, and optics that stay sharp across the whole wide field. NASA says that in October 2026 “the Wide Field Instrument’s performance is nearly 30% better than the Roman team predicted”. This page does not say that the sharpness is the same in every corner of a picture, because no page read says so.
          </p>
          <p style={paragraphStyle}>
            <strong>5. What a wide field is for.</strong> A survey covers an area by taking one picture after another, so a wider picture needs fewer of them (Chapter 7’s tiles). NASA says that Roman “will survey the sky up to 1,000 times faster than Hubble can while maintaining similar sensitivity and infrared resolution”, and that, for a galaxy as large as Andromeda, Hubble would need {NASA_FIELD.andromeda.hubblePointings} pointings where Roman needs {NASA_FIELD.andromeda.romanPointings}. A time-domain survey uses the width in another way: it can watch a large patch again and again, to see what changes. The pages differ on how large Roman’s surveys will be (about 2,000, over 5,000 and 5,100 square degrees on three of NASA’s sources), and this page takes no side.
          </p>
          <p style={paragraphStyle}>
            <strong>6. What Roman is for.</strong> In NASA’s words, Roman will study dark energy in three ways: “vestiges of sound waves … that once rippled through the primordial cosmic sea” (baryon acoustic oscillations), “thousands of exploding stars called supernovae” (Type Ia), and “how gravity subtly bends the path of light” (weak lensing). It will find planets by microlensing: “if space-time is bent – which happens near something massive, like a star – light follows the curve”, and by transits, “as many as 100,000 transiting planets”. Its coronagraph is “a technology demonstration” that in December 2026 blocked “more than 99.9999%” of the light of Beta Carinae. This chapter names these ideas and does not teach them.
          </p>
          <p style={paragraphStyle}>
            <strong>7. The data.</strong> NASA says Roman will send “1.4 terabytes of data every day, the highest data rate of any NASA astrophysics mission, so far”. STScI’s newsletter gives about {DATA.romanGbPerDay.toLocaleString('en-US')} gigabytes a day against Hubble’s {DATA.hubbleGbPerDay} and Webb’s {DATA.webbGbPerDay}: {DATA.romanGbPerDay.toLocaleString('en-US')} ÷ {DATA.hubbleGbPerDay} = {count(dataOverHubble())} times Hubble’s and {DATA.romanGbPerDay.toLocaleString('en-US')} ÷ {DATA.webbGbPerDay} = {count(dataOverWebb())} times Webb’s (this page’s sums). NASA says all of it “will be publicly available with no proprietary period”.
          </p>
          <p style={paragraphStyle}>
            <strong>8. Roman beside Webb and Euclid.</strong> NASA says: “Roman will cast a wide net and see an enormous number of objects, and Webb will see fewer things in greater detail”. NASA’s page on Webb says both that Roman will capture images “50 times larger” and that they cover “an area about 100 times larger”; this page’s own sum, Roman’s field over two NIRCam modules’, is {count(t.romanOverNircam)}. For Euclid, a JPL page of 2023 says Euclid’s survey is “approximately 15,000 square degrees, or about a third of the sky” and that Roman’s largest core survey will cover “a much greater depth and precision, but over a smaller area”; ESA says Euclid’s smaller mirror “will resolve fewer fine details”. Roman’s mirror is {MIRROR.romanM} m, Webb’s {MIRROR.webbM} m, and Roman’s weighs {MIRROR.romanKg} kg, {count(mirrorMassFraction() * 100)} percent of Hubble’s {MIRROR.hubbleKg} kg (NASA says “less than one-fourth”).
          </p>
          <p style={paragraphStyle}>
            <strong>9. How sure are we?</strong> The field ratio, the pixel ratio, the diffraction limits and the data ratios are this page’s own sums from stated numbers, and Hubble’s field from its pixels depends on a rounded pixel size. NASA’s own pages differ on Roman’s pixel count (300 or 288 megapixels), its temperatures, its fuel life (10 years, 22 years or “more than two decades”), its launch mass and the sizes of its surveys, and this page shows the values and takes no side. No NASA page read gives Roman’s current cost, and none says Roman is “the most capable” telescope. The pages were read through a tool that summarises pages, so exact wording should be checked on the pages.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>10. Where next?</strong> Roman reached its working place at L2 on {DATES.arrivalAtL2} and is expected to be in full science operations by {DATES.scienceOperations}. The next chapter, the closing recap of this group, puts all the telescopes of the group on one map.
          </p>
          <RomanChapterFieldGuide />
        </div>
      )}
    </div>
  )
}
