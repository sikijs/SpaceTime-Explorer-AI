import { useState } from 'react'
import {
  GREEN_NM,
  HUBBLE_RANGE,
  JADES_GS_Z14_0,
  landing,
  LYMAN_ALPHA_NM,
  markGuesses,
  MOM_Z14,
  VISIBLE_NM,
  wavesInWindow,
  WAVELENGTH_CHOICES,
  WEBB_RANGE,
  WEBB_RESULTS,
  WEBB_TECH,
  webbNumbers,
  type WavelengthChoiceId,
} from '../physics/webbChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { micrometreText } from './WebbChapterPictures'
import { WebbChapterFieldGuide } from './WebbChapterFieldGuide'

// Our Eyes in Space, Chapter 6 (Webb): Part 4, the tutor. The wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Three typed questions (observe, compare with the predictions,
// one conceptual question), then the explanation, which marks both guesses first. Every number comes from the physics module (webbChapter.ts), never typed in by hand (CLAUDE.md §9). The predictions are marked only
// in the explanation (CLAUDE.md §12, §13). The tutor says what is known and what is not: the formula is this page's own working (no agency page states it), the redshifts have uncertainties and two values for one
// galaxy, the pages differ on Webb's numbers, and no page read says why Hubble did or did not find these galaxies, so it says nothing about that.
// The field guide (WebbChapterFieldGuide.tsx, build step 7) follows the explanation.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface WebbChapterTutorProps {
  greenGuess: WavelengthChoiceId | null
  ultravioletGuess: WavelengthChoiceId | null
  onExplained?: () => void
  // For render tests only: start at a later step so that the explanation can be checked without clicking through the questions.
  initialStep?: TutorStep
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })
const nm = (x: number) => Math.round(x).toLocaleString('en-US')

export function WebbChapterTutor({ greenGuess, ultravioletGuess, onExplained, initialStep = 'observe' }: WebbChapterTutorProps) {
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

  const n = webbNumbers()
  const marks = markGuesses(greenGuess, ultravioletGuess)
  const label = (id: string | null) => (id === null ? 'nothing' : lowerFirst(WAVELENGTH_CHOICES.find((c) => c.id === id)!.label))
  const r = WEBB_RESULTS

  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }} data-testid="webb-tutor">
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>
      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          {tutorStep === 'observe' && (
            <>
              <p style={paragraphStyle}>
                Look at <strong>Picture 1</strong> and <strong>Picture 2</strong>. Where does each colour start on the line of wavelengths, where does it land, and how do the two places compare with the grey and violet bars that show the telescopes’ ranges? In panel B of Picture 2, what do the violet and cyan waves show?
              </p>
              <p style={paragraphStyle}>Tell me what you see, in your own words. There is no wrong answer here.</p>
            </>
          )}
          {tutorStep === 'compare' && (
            <>
              <p style={paragraphStyle}>Now bring your guesses back. They are drawn in white on the real pictures, so you can see each guess next to the real numbers.</p>
              <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 1)” in Picture 1</strong> is your guess for where green light arrives. How does it sit beside the cyan diamond?
                </li>
                <li>
                  <strong>The white box “YOUR GUESS (Prediction 2)” on the upper line of Picture 2, and the white dashed wave in panel B,</strong> are your guess for the ultraviolet light. How does the arrow sit beside the cyan diamond, and how does the white wave compare in length with the cyan one?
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
                One last question before the explanation. <strong>Why would a telescope built to see the oldest light in the universe need to look in the infrared, and to be kept very cold?</strong>
              </p>
              <p style={paragraphStyle}>Make a guess, even if you are not sure. Drawing A in Part 2 and the diagram of Webb’s sunshield in the introduction may help.</p>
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
            <strong>Your predictions.</strong> For Prediction 1 you answered <em>{label(marks.green.guess)}</em>. Green light of {GREEN_NM} nm from MoM-z14 arrives at {micrometreText(n.green.observedUm)}, which is nearest to <em>{label(marks.green.answer)}</em>, so{' '}
            {marks.green.matched ? 'your prediction matched.' : 'your prediction did not match.'} For Prediction 2 you answered <em>{label(marks.ultraviolet.guess)}</em>. The ultraviolet line of {LYMAN_ALPHA_NM} nm arrives at {micrometreText(n.ultraviolet.observedUm)}, which is nearest to <em>{label(marks.ultraviolet.answer)}</em>, so{' '}
            {marks.ultraviolet.matched ? 'your prediction matched.' : 'your prediction did not match.'} Nothing here is graded.
          </p>
          <p style={paragraphStyle}>
            <strong>1. What redshift is.</strong> NASA says: “The universe is expanding, and that expansion stretches light traveling through space in a phenomenon known as cosmological redshift.” Stars and galaxies keep their size; the space between them grows, and a light wave that travels through growing space is stretched with it. A longer wave looks redder, which is where the name comes from. Think of a wavy line drawn on a balloon: blow the balloon up and the waves get longer (this comparison is this page’s own; ESA uses a raisin loaf). It is not a siren dropping in pitch as it drives away: the galaxy’s light is stretched by the space it crosses, not only by the galaxy’s own motion.
          </p>
          <p style={paragraphStyle}>
            <strong>2. How much it is stretched.</strong> The redshift, z, says how much longer the wave became, as a share of how long it was: z = (arrival wavelength − starting wavelength) ÷ starting wavelength. So every wave arrives (1 + z) times longer. No NASA, ESA or STScI page read states this rule, so the sums are this page’s own, from the definition; a university page (David Jeffery, UNLV) writes it as z + 1 = a₀ ÷ a(t). For MoM-z14, z = {MOM_Z14.z}, so every wave is {n.stretch.toFixed(2)} times longer. Green: {GREEN_NM} × {n.stretch.toFixed(2)} = {nm(n.green.observedNm)} nm, which is {micrometreText(n.green.observedUm)}. Ultraviolet: {LYMAN_ALPHA_NM} × {n.stretch.toFixed(2)} = {sig(n.ultraviolet.observedNm, 5)} nm, which is {micrometreText(n.ultraviolet.observedUm)}. Counting waves gives the same factor: about {wavesInWindow(n.ultraviolet.emittedNm).toFixed(1)} of the ultraviolet waves fit in the length shown in Picture 2, and about {wavesInWindow(n.ultraviolet.observedNm).toFixed(2)} of the arriving waves.
          </p>
          <p style={paragraphStyle}>
            <strong>3. Where they land.</strong> Green light arrives at {micrometreText(n.green.observedUm)}, which is {n.green.overHubbleUpperEnd.toFixed(1)} times the top of the range that NASA states for Hubble ({HUBBLE_RANGE.toUm} micrometres) and inside Webb’s ({WEBB_RANGE.fromUm} to {WEBB_RANGE.toUm}), in the part that only the mid-infrared instrument, MIRI, covers. The ultraviolet line arrives at {micrometreText(n.ultraviolet.observedUm)}, inside both ranges, in the part that the near-infrared instruments cover. Notice what this says and what it does not. It says where the light lands against the ranges NASA states. It does not say why one telescope or another did or did not find a galaxy: no page read says, and this page makes no claim about it.
          </p>
          <p style={paragraphStyle}>
            <strong>4. Why infrared, and why cold.</strong> The whole visible rainbow of MoM-z14 lands between {micrometreText(landing(VISIBLE_NM.from, MOM_Z14.z).observedUm)} and {micrometreText(landing(VISIBLE_NM.to, MOM_Z14.z).observedUm)}, all in the infrared, and the ultraviolet lands in the near-infrared. So a telescope that is to see these galaxies has to be an infrared telescope: NASA says early-universe light “is stretched to longer wavelengths of infrared light”. And NASA gives a second reason for cold: “Infrared is heat radiation, so all warm things, including telescopes, emit infrared light.” A warm telescope would shine in the very light it is trying to see, which would swamp the faint signals. So Webb’s instruments are kept cold by a sunshield of {WEBB_TECH.sunshieldLayers} thin layers, which keep the heat of the Sun, Earth and Moon off the cold side, with the layers not touching, “because that would allow the transfer of heat”. NASA’s pages give the cold side’s temperature as about {WEBB_TECH.coldSideK} kelvin (−233 °C), the limit for the telescope as under {WEBB_TECH.coldLimitK} kelvin, and the MIRI instrument is cooled further, to about {WEBB_TECH.miriK} kelvin, by a refrigerator, because it looks at the longest waves. (A daily-life comparison, this page’s own: a hot pan in a dark room glows with infrared, which a heat camera shows; trying to see a faint candle with a glowing pan beside you is hard.)
          </p>
          <p style={paragraphStyle}>
            <strong>5. Where Webb flies.</strong> Webb orbits the Sun near the second Lagrange point, L2, about 1.5 million kilometres from Earth on the side away from the Sun. At L2 the Sun, Earth and Moon are all on the same side, so one sunshield can block all three. The place is “metastable”, so Webb drifts away unless it gets small, regular thrusts, and it goes round L2 in a loop that takes about {WEBB_TECH.loopMonths} months (NASA).
          </p>
          <p style={paragraphStyle}>
            <strong>6. The record, and how the redshift is found.</strong> NASA and ESA announced on 28 January 2026 that MoM-z14 is at a redshift of {MOM_Z14.z}, as it was {MOM_Z14.millionYearsAfterBigBang} million years after the Big Bang. NASA says this is “100 times more than theoretical studies predicted before the launch of Webb”. The discovery paper says the redshift is confirmed “through a sharp Lyman-α break” and by detections of five ultraviolet emission lines, and that the galaxy disappears in the images below 2 micrometres. The Lyman-alpha break is the place where a galaxy’s light is cut off, at the wavelength that the ultraviolet line of {LYMAN_ALPHA_NM} nm has been stretched to. For MoM-z14 that is {micrometreText(n.ultraviolet.observedUm)}, which is what you worked out for Prediction 2 (this page’s own reading). Why light is cut off there is not explained on any plain page read, so this page does not explain it. The earlier record holder, {JADES_GS_Z14_0.name}, was put at {JADES_GS_Z14_0.zNasaEsa} from its break (NASA and ESA, 2024) and at {JADES_GS_Z14_0.zAlma} by two later papers that used a line of oxygen: one galaxy and two methods, which give two numbers.
          </p>
          <p style={paragraphStyle}>
            <strong>7. About the question you were asked.</strong> A telescope built to see the oldest light has to look in the infrared because the expansion of space has stretched that light into it, and it has to be kept very cold because infrared is heat, and a warm telescope would glow in the same light. NASA says exactly this about the early universe: seeing “Cosmic Dawn”, the time about {r.cosmicDawn.fromMillionYears} million to {(r.cosmicDawn.toMillionYears / 1000).toFixed(0)} billion years after the Big Bang, “requires a powerful near- and mid-infrared telescope, which is exactly why Webb was built as it was”.
          </p>
          <p style={paragraphStyle}>
            <strong>8. How sure are we?</strong> The rule {`“every wave arrives (1 + z) times longer”`} is this page’s own working from the definition. The redshifts are the pages’ own and carry uncertainties: MoM-z14’s is ±{MOM_Z14.zError}, and the earlier galaxy’s first value is +{JADES_GS_Z14_0.zUpper} and −{JADES_GS_Z14_0.zLower}. The colour called green, {GREEN_NM} nm, is this page’s own. NASA’s pages disagree a little on Webb’s numbers, such as the top of its range ({WEBB_RANGE.toUm} or 28.8 micrometres) and its instruments’ ranges, so a landing near 5 micrometres could be named under either of two instruments. No newer record than MoM-z14 was found on an official page, which does not prove there is none. The pages were read through a tool that summarises pages, so exact wording should be checked on the pages. This page says nothing about Webb’s funding.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>9. Where next?</strong> The next chapter looks at Euclid, a telescope that is mapping a huge part of the sky, and how much of it it can cover compared with Hubble.
          </p>
          <WebbChapterFieldGuide />
        </div>
      )}
    </div>
  )
}

