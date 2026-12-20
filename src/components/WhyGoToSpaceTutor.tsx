import { useState } from 'react'
import { WhyGoToSpaceFieldGuide } from './WhyGoToSpaceFieldGuide'
import { bandOpacityRange, guessResults, guessesMatchedCount, resultRows, telescopeRows, VERDICT_LABELS, verdictMarginPoints, type Guesses, type LightBandId, type Verdict } from '../physics/whyGoToSpace'

// Our Eyes in Space, Chapter 0: Part 4, the tutor. The wording is Claude's DRAFT of 2026-12-20, for the owner's approval (CLAUDE.md §28.1). Observe, compare with the predictions, then the explanation.
// Every number comes from the physics module (whyGoToSpace.ts), never typed in by hand (CLAUDE.md §9). The predictions are marked only in the explanation (CLAUDE.md §12, §13). The tutor does not say
// which gas takes in which kind of light beyond what the pages read say; it says nothing about heights, because NASA's picture has no height axis.
// Sources for the plain facts in the explanation, all read on 2026-12-20 through a summarising tool (re-check exact wording before relying on it): NASA's Hubble page "Why Have a Telescope in Space?"
// (the air stops certain wavelengths; air distortion; no city light); NASA's spectrum page on ultraviolet ("about 95 percent" of UV-B absorbed by ozone); the Chandra X-ray Center's page on X-ray absorption
// (an X-ray meets as many atoms as in a 5-metre wall of concrete); NASA's Earth Observatory page on remote sensing (gases in the air cause "absorption bands"; part of the mid-infrared and all of the far-infrared are
// nearly opaque); NASA Goddard's "Imagine the Universe" (some infrared gets through; ground infrared telescopes stand on high, dry sites). Unsourced here: the tinted-glass comparison.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface WhyGoToSpaceTutorProps {
  guesses: Guesses
  onExplained?: () => void
  // For render tests only: start at a later step so that the explanation can be checked without clicking through the questions.
  initialStep?: TutorStep
}

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const pct = (x: number) => `${Math.round(x * 100)}%`
const verdictWord = (v: Verdict) => VERDICT_LABELS[v].replace(' the ground', '').toLowerCase()

export function WhyGoToSpaceTutor({ guesses, onExplained, initialStep = 'observe' }: WhyGoToSpaceTutorProps) {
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

  const rows = resultRows()
  const share = (id: LightBandId) => rows.find((r) => r.id === id)!.share!
  const telescopes = telescopeRows()
  const telShare = (name: string) => telescopes.find((t) => t.name === name)!.share
  const results = guessResults(guesses)
  const matched = guessesMatchedCount(guesses)
  const irDip = bandOpacityRange('infrared')!.min
  const irMargin = Math.round(verdictMarginPoints('infrared')!)

  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }}>
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>
      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          {tutorStep === 'observe' && (
            <>
              <p style={paragraphStyle}>
                Look at <strong>Picture 1</strong>. Find the cyan dots in the row “Mostly blocked”, the row “Partly” and the row “Mostly reaches the ground”. Which kinds of light are in each row? Then look at <strong>Picture 2</strong> and slide the pink marker from the shortest
                wavelength to the longest. What do you notice about the shape as the marker moves?
              </p>
              <p style={paragraphStyle}>Tell me what you see, in your own words. There is no wrong answer here.</p>
            </>
          )}
          {tutorStep === 'compare' && (
            <>
              <p style={paragraphStyle}>Now bring your guesses back. They are drawn in white on Picture 1, so you can see each guess next to the real result.</p>
              <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
                <li>
                  <strong>Each white ring, joined to its “YOUR GUESS” box in Picture 1,</strong> is your guess for one kind of light. For which kinds does the ring sit in a different row from the cyan dot beside it?
                </li>
                <li>
                  <strong>Table 1, in Part 3,</strong> lists the same seven kinds, with your guess shown in a bracket on each row. Which result surprised you most, and what had you expected?
                </li>
              </ul>
              <p style={paragraphStyle}>I won’t say yet which of your guesses were close. Tell me what you notice first.</p>
            </>
          )}
          {tutorStep === 'conceptual' && (
            <>
              <p style={paragraphStyle}>
                One last question before the explanation. Suppose you built a much bigger X-ray telescope, with a mirror far larger than any built so far, and stood it on the ground. Would that fix the problem for X-rays? Tell me why you think so.
              </p>
              <p style={paragraphStyle}>Make a guess, even if you are not sure. You can look at the X-ray row of Table 1 and at the X-ray part of Picture 2 to help you think.</p>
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
            <strong>Your predictions.</strong> You guessed {matched} of the seven kinds of light the same way as NASA’s picture gives them. Nothing here is graded: a guess that differs from the picture is useful, because it shows where everyday experience points one way
            and the air does something else. One by one:
          </p>
          <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
            {results.map((r) => (
              <li key={r.id}>
                <strong>{r.name}:</strong> you guessed <em>{r.guess !== null ? verdictWord(r.guess) : 'nothing'}</em>; the picture gives <em>{verdictWord(r.real)}</em>, so your guess {r.matched ? 'matched.' : 'did not match.'}
              </li>
            ))}
          </ul>
          <p style={paragraphStyle}>
            <strong>1. What the air does, in one picture.</strong> Tinted window glass lets sunlight in while blocking much of the heat and ultraviolet. It is clear to some kinds of light and dark to others. Picture 1 shows that Earth’s air is a layer like that, and Picture 2 shows it
            in detail: for visible light the shape is low ({pct(share('visible'))} of the range gets through), for X-rays and ultraviolet it is at the top ({pct(share('xray'))} and {pct(share('ultraviolet'))} get through), and for infrared, microwaves and long radio waves it rises and falls,
            so only some stretches get through ({pct(share('infrared'))}, {pct(share('microwave'))} and {pct(share('radio'))}).
          </p>
          <p style={paragraphStyle}>
            <strong>2. What takes the light in.</strong> The air is made of gases. NASA’s Earth Observatory says that gases in the air cause “absorption bands”: stretches of wavelengths that are taken in, with “windows” between them where light passes.
            Two examples that the pages I read give: NASA says about 95 percent of the ultraviolet light called UV-B is taken in by ozone, and the Chandra X-ray Center says an X-ray passing down through the air meets as many atoms as it would in a 5-metre wall of concrete. That is
            why X-ray telescopes are placed above the air. The pages I read do not say which gas takes in which part of the infrared, so I will not claim it.
          </p>
          <p style={paragraphStyle}>
            <strong>3. What this means for telescopes.</strong> A telescope on the ground can only use the wavelengths that get through. Chandra looks at X-rays, where {pct(telShare('Chandra'))} of its range would get through, so it has to fly. Planck looks at microwaves: only {pct(telShare('Planck'))} of its range
            would get through. Hubble looks from ultraviolet to near-infrared, and about {pct(telShare('Hubble'))} of that range would get through, the ultraviolet part being the part that does not. Webb looks in the infrared, where about {pct(telShare('Webb'))} of its range would get through: the picture
            has a few narrow dips, the lowest being about {pct(irDip)} blocked. NASA’s Imagine the Universe page says that some infrared does get through, and that infrared telescopes on the ground stand on high, dry sites. Gaia, Euclid, Roman and TESS look where most of their range gets through at the ground ({pct(telShare('Gaia'))}, {pct(telShare('Euclid'))}, {pct(telShare('Roman'))} and {pct(telShare('TESS'))}), so the air’s blocking does not explain on its own why they fly; the chapters on them ask what each was built to do. Above the air, all of every range gets through, which is what the right-hand panel of Picture 2 shows.
          </p>
          <p style={paragraphStyle}>
            <strong>4. About the question you were asked.</strong> A bigger mirror gathers more of the light that arrives at it. For X-rays, Table 1 shows that {pct(share('xray'))} of the range gets through the air, so almost no X-rays arrive to be gathered, and a bigger mirror would gather more of almost
            nothing. For visible light, where {pct(share('visible'))} of the range gets through, a bigger mirror does help, and how much it helps is the question of the next chapter. So the hook’s sentence holds for X-rays: a bigger mirror is not the fix, and going above the air is.
          </p>
          <p style={paragraphStyle}>
            <strong>5. Two more reasons, not shown in the pictures.</strong> NASA’s page on Hubble gives other reasons to fly: the air makes images blurry, and a telescope in space has no city lights to compete with. Neither is shown here, because this chapter only looks at what the air takes in. The
            next chapter takes up how sharp a space telescope can see.
          </p>
          <p style={paragraphStyle}>
            <strong>6. How sure are we?</strong> The numbers come from NASA’s picture of the air, which is an illustration for one clear day at sea level, so each is approximate. The verdicts use a rule made for this page: infrared’s {pct(share('infrared'))} is the closest to one of its lines, and it is still {irMargin} points
            away. Real days vary with weather and place. The picture has no height axis, so nothing here says how high a telescope has to go. The pages I read were summarised by a tool, so exact wording should be checked against the pages.
          </p>
          <p style={{ ...paragraphStyle, marginBottom: 0 }}>
            <strong>7. Where next?</strong> The next chapter looks at the telescope most people know: the Hubble Space Telescope. How much more light does its mirror gather than an eye, and how sharp a picture can it make?
          </p>
          <WhyGoToSpaceFieldGuide />
        </div>
      )}
    </div>
  )
}
