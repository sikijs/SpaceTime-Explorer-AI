import { useState } from 'react'
import {
  COUNTS,
  DEPTH_CHOICES,
  dipReadout,
  EARTH_RADIUS_KM,
  JUPITER_RADIUS_KM,
  markGuesses,
  periodReadout,
  SECTOR_DAYS,
  SUN_RADIUS_KM,
  tessNumbers,
  TESS_ORBIT_DAYS,
  TOI700_PLANETS,
  type DepthChoiceId,
} from '../physics/tessChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { TessChapterFieldGuide } from './TessChapterFieldGuide'
import { percentText, ppmText } from './TessChapterPictures'

// Our Eyes in Space, Chapter 5 (TESS): Part 4, the tutor. The wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1). Three typed questions (observe, compare with the predictions,
// one conceptual question), then the explanation, which marks both guesses first. Every number comes from the physics module (tessChapter.ts), never typed in by hand (CLAUDE.md §9). The predictions are marked only
// in the explanation (CLAUDE.md §12, §13). The tutor says what is known and what is not: the dips and the sector's 27.4 days are this page's own sums; no page read gives TESS's precision, how many dips make a
// candidate, the length of a dip or the chance of a transit, so it says nothing about them; and it keeps the mass to "needs other measurements".
// The field guide (TessChapterFieldGuide.tsx, build step 7) follows the explanation.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface TessChapterTutorProps {
  jupiterGuess: DepthChoiceId | null
  earthGuess: DepthChoiceId | null
  onExplained?: () => void
  // For render tests only: start at a later step so that the explanation can be checked without clicking through the questions.
  initialStep?: TutorStep
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')
const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })

export function TessChapterTutor({ jupiterGuess, earthGuess, onExplained, initialStep = 'observe' }: TessChapterTutorProps) {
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

  const n = tessNumbers()
  const marks = markGuesses(jupiterGuess, earthGuess)
  const label = (id: string | null) => (id === null ? 'nothing' : lowerFirst(DEPTH_CHOICES.find((c) => c.id === id)!.label))
  const ratio = JUPITER_RADIUS_KM / SUN_RADIUS_KM
  const earthRatio = EARTH_RADIUS_KM / SUN_RADIUS_KM
  const half = dipReadout(1, 0.5)
  const toi = TOI700_PLANETS.map((p) => ({ ...p, r: periodReadout(p.periodDays) }))
  const bigTwice = dipReadout(2, 1).depth / dipReadout(1, 1).depth

  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }} data-testid="tess-tutor">
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>
      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          {tutorStep === 'observe' && (
            <>
              <p style={paragraphStyle}>
                Look at <strong>Picture 1</strong>: where does the cyan diamond sit on the upper scale, and what is it measuring? Then look at <strong>Picture 2</strong>: where does the cyan diamond sit in panel A, and what do the two curves in panel B show?
              </p>
              <p style={paragraphStyle}>Tell me what you see, in your own words. There is no wrong answer here.</p>
            </>
          )}
          {tutorStep === 'compare' && (
            <>
              <p style={paragraphStyle}>Now bring your guesses back. They are drawn in white on the real pictures, so you can see each guess next to the real numbers.</p>
              <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>The white arrow and the box “YOUR GUESS (Prediction 1)” in Picture 1</strong> is your guess for how much a Jupiter-size planet dims a Sun-size star. How does it sit beside the cyan diamond?
                </li>
                <li>
                  <strong>The white box “YOUR GUESS (Prediction 2)” in panel A of Picture 2, and the white dashed dip in panel B,</strong> are your guess for an Earth-size planet. How does the box sit beside the cyan diamond, and how does the white dashed dip compare with the cyan line?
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
                One last question before the explanation. A friend says: <strong>“A deeper dip means a heavier planet.”</strong> What does a dip actually tell us about a planet, and what does it not tell us?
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
            <strong>Your predictions.</strong> For Prediction 1 you answered <em>{label(marks.jupiter.guess)}</em>. A Jupiter-size planet in front of a Sun-size star blocks {percentText(n.jupiterPercent)} of its light, which is nearest to <em>{label(marks.jupiter.answer)}</em>, so{' '}
            {marks.jupiter.matched ? 'your prediction matched.' : 'your prediction did not match.'} For Prediction 2 you answered <em>{label(marks.earth.guess)}</em>. An Earth-size planet blocks {percentText(n.earthPercent)}, which is nearest to <em>{label(marks.earth.answer)}</em>, so{' '}
            {marks.earth.matched ? 'your prediction matched.' : 'your prediction did not match.'} Nothing here is graded.
          </p>
          <p style={paragraphStyle}>
            <strong>1. What a transit is.</strong> NASA says: “TESS stares at patches of the sky, watching for dips in starlight caused by orbiting planets, an event called a transit”. A planet goes round its star, and each time it passes in front of the star, as we look, it hides a little of the star’s face and the star’s light drops for a while. Because the planet comes round again and again, the dips come again and again with the same gap between them. NASA’s “What’s a transit?” page says the dip tells us about the planet’s size and its orbit.
          </p>
          <p style={paragraphStyle}>
            <strong>2. How deep the dip is.</strong> The share of light that is blocked is the share of the star’s face that the planet covers. The NASA Exoplanet Archive words it as “the ratio of the projected area of the planet to that of the star”, and ESA’s Hack an Exoplanet says the same; no plain NASA page was found that states it, so the sums here are this page’s own. The area of a disc grows with the square of its radius, so the share is the planet’s radius over the star’s, squared. For Jupiter: {JUPITER_RADIUS_KM.toLocaleString('en-US')} ÷ {SUN_RADIUS_KM.toLocaleString('en-US')} = {ratio.toFixed(4)}, and {ratio.toFixed(4)} × {ratio.toFixed(4)} = {n.jupiterDepth.toFixed(5)}, which is {percentText(n.jupiterPercent)}, about one hundredth. For Earth: {EARTH_RADIUS_KM} ÷ {SUN_RADIUS_KM.toLocaleString('en-US')} = {earthRatio.toFixed(6)}, squared = {n.earthDepth.toExponential(3).replace('e-5', ' × 10⁻⁵')}, which is {percentText(n.earthPercent)}, or {ppmText(n.earthPpm)}. Jupiter’s dip is {sig(n.jupiterOverEarth, 4)} times Earth’s, because Jupiter’s radius is {sig(JUPITER_RADIUS_KM / EARTH_RADIUS_KM, 4)} times Earth’s and {sig(JUPITER_RADIUS_KM / EARTH_RADIUS_KM, 4)} squared is that number. Doubling a planet’s width makes the dip {bigTwice} times as deep. Halving the star’s width does the same: an Earth-size planet that dims the Sun by {percentText(n.earthPercent)} would dim a star half as wide by {percentText(half.percent)}. A daily-life comparison, this page’s own: a coin held in front of a lamp hides more of the lamp the closer the coin’s width is to the lamp’s.
          </p>
          <p style={paragraphStyle}>
            <strong>3. Why a small planet is hard to find.</strong> An Earth-size planet’s dip of {ppmText(n.earthPpm)} is a very small change in a star’s brightness, about {Math.round(n.jupiterOverEarth)} times smaller than a Jupiter-size planet’s. To see it, a telescope has to measure a star’s brightness very precisely. How precisely TESS does that is not given on any page read, so this page does not say whether TESS could see a dip of this size.
          </p>
          <p style={paragraphStyle}>
            <strong>4. The orbit and the sector.</strong> TESS stares at one strip of sky for about {SECTOR_DAYS} days (NASA says “at least 27 days”; the {SECTOR_DAYS} is two of its own {TESS_ORBIT_DAYS}-day orbits, this page’s own sum) and then turns to the next. A planet gives a dip each time it goes round, so a longer orbit gives fewer dips in a sector. NASA gives TOI-700’s three planets orbit times of {toi.map((p) => p.periodDays).join(', ')} days. In one sector they can give {toi.map((p) => `${p.r.fewest} to ${p.r.most}`).join(', ')} dips, depending on when the first one falls. The third, TOI-700 d, takes {toi[2].periodDays} days, longer than the sector. NASA’s Goddard overview, written before launch, says that sectors overlap near the poles of the ecliptic “for sensitivity to smaller and longer period planets”. No page read says how many dips are needed to call a candidate real, so this page does not.
          </p>
          <p style={paragraphStyle}>
            <strong>5. From a dip to a planet.</strong> A star where TESS saw a dip worth a closer look becomes a TESS Object of Interest, a TOI. Most are candidates: they could be planets, but not yet confirmed, and some turn out to be false positives, dips that are not planets at all (NASA Exoplanet Archive). NASA’s page on the 1,000-planet milestone says the follow-up community has dedicated “tens of thousands of hours” to follow-up observations, using “photometry, spectroscopy, high-resolution imaging, and precise radial-velocity measurements to turn distant signals into confirmed worlds”. NASA’s count as of {COUNTS.nasa2025.date} was {COUNTS.nasa2025.confirmed} confirmed planets and {withCommas(COUNTS.nasa2025.candidates)} candidates; the NASA Exoplanet Archive said on {COUNTS.archive2026.date} that {withCommas(COUNTS.archive2026.confirmed)} planets had been discovered with TESS data and {withCommas(COUNTS.archive2026.candidates)} candidates were waiting to be confirmed. These are counts at two dates, and they change.
          </p>
          <p style={paragraphStyle}>
            <strong>6. About the question you were asked.</strong> A dip tells us how much of the star the planet covers, and so how big the planet is next to its star. With the star’s size known, that gives the planet’s size. It does not give the planet’s weight. A ball of feathers and a ball of lead of the same width cast the same shadow, and so two planets of the same size make the same dip however heavy they are (this comparison is this page’s own). A mass has to be found another way: NASA’s follow-up list includes precise radial-velocity measurements, which track the planet’s tug on its star, and NASA calls TOI-700 “a prime candidate for precise mass measurements”. A dip also tells us the orbit time, from the gap between dips, and with the star’s mass NASA says that gives the size of the orbit.
          </p>
          <p style={paragraphStyle}>
            <strong>7. How sure are we?</strong> The dips are worked out from NASA’s radii with the area rule, which assumes a star as bright at its edge as in its middle and a planet crossing its middle; real dips are rounder and depend on where the planet crosses. The sector’s {SECTOR_DAYS} days is a sum, and NASA says only “at least 27”. TOI-700’s real star is smaller than the Sun, so its planets’ real dips are deeper than the ones shown with a Sun-size star. The counts are dated, and the pages were read through a tool that summarises pages, so exact wording should be checked on the pages.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>8. Where next?</strong> The next chapter looks at the James Webb Space Telescope: how the light of a very distant galaxy is stretched on its way to us, and where in the spectrum it lands when it reaches Webb.
          </p>
          <TessChapterFieldGuide />
        </div>
      )}
    </div>
  )
}
