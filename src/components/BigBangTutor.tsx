import { useState } from 'react'
import type { ReactNode } from 'react'
import { GLOW_FACTS, ageGuessMatches, glowCooling, hubble1929AgeFacts, relativeGapToMeasuredAge, hubbleTimeYears, timeGuessMatches } from '../physics/bigBangExperiment'
import type { AgeGuess, GalaxyTimeRow, TimeGuess } from '../physics/bigBangExperiment'
import { fmtBillions } from './BigBangPictures'
import { BigBangFieldGuide } from './BigBangFieldGuide'

// Cosmology, Experiment 2, Part 4: the tutor (docs/audit/cosmology/02-draft-wording.md, section 7, approved by the owner on 2026-11-14).
// The observe and compare steps state no outcome and no verdict (CLAUDE.md §12, §13); the explanation marks each guess, and nowhere
// earlier. Every number and every "matches" comes from the physics module.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface BigBangTutorProps {
  timeGuess: TimeGuess
  ageGuess: AgeGuess
  // The presets' rows: the ones the white marks are drawn against.
  rows: GalaxyTimeRow[]
  onExplained?: () => void
  // For render tests only: start at a later step (the page never passes it).
  startAt?: TutorStep
}

const timeLabels: Record<TimeGuess, string> = { longer: 'longer', shorter: 'shorter', same: 'the same' }
const ageLabels: Record<AgeGuess, string> = { muchLonger: 'much longer', muchShorter: 'much shorter', close: 'close, but not exact' }

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

export function BigBangTutor({ timeGuess, ageGuess, rows, onExplained, startAt = 'observe' }: BigBangTutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>(startAt)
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
  const h1929 = hubble1929AgeFacts()
  const timeMatches = timeGuessMatches(timeGuess, rows)
  const ageMatches = ageGuessMatches(ageGuess)
  const gapPercent = (relativeGapToMeasuredAge() * 100).toFixed(1)


  return (
    <div
      style={{
        marginTop: '1rem',
        padding: '1.5rem',
        border: '1px solid #d9e8f5',
        borderRadius: '8px',
        backgroundColor: '#f0f7ff',
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let&rsquo;s reflect on what you observed</h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={paragraph}>
            {tutorStep === 'observe' && 'Look at the three galaxies, the ruler and the three bars. What do you notice about where the galaxies ended up, and when?'}
            {tutorStep === 'compare' &&
              `You guessed that a farther galaxy's time would be ${timeLabels[timeGuess]}, and that this page's answer would come out ${ageLabels[ageGuess]}. Look at your white markers beside the real bars and the zoom strip. What do you notice?`}
            {tutorStep === 'conceptual' && 'If every galaxy, no matter how far away, points back to the same moment, what might that suggest about the universe’s whole history?'}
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
          <p style={paragraph}>
            <strong>1. Running Hubble&rsquo;s Law backward.</strong> The time for any galaxy to reach zero distance from us is 1 divided by the Hubble constant, the same number whatever its distance: the <strong>Hubble time</strong>. Here that is {fmtBillions(hubbleTimeYears())} billion
            years for every galaxy. <strong>Your first guess</strong> was {timeLabels[timeGuess]}. {timeMatches ? 'That matches the real bars.' : 'That does not match the real bars.'}
          </p>
          <p style={paragraph}>
            Here is why it comes out the same: a galaxy twice as far moves twice as fast, so it covers twice the distance in the same time, and the time back to zero cancels. Picture dots on a balloon being let down: every dot gets closer to every other dot, and they all meet at the
            same moment. NASA&rsquo;s &ldquo;Ask an Astrophysicist&rdquo; pages say it the same way: at a time of 1 divided by the Hubble constant, all the galaxies were virtually at the same place, assuming their speeds were constant.
          </p>
          <p style={paragraph}>
            <strong>2. Close to the measured age, but not the real derivation.</strong> This page&rsquo;s answer is {fmtBillions(hubbleTimeYears())} billion years, about {gapPercent} percent more than the age of about 13.8 billion years measured by others.{' '}
            <strong>Your second guess</strong> was {ageLabels[ageGuess]}. {ageMatches ? 'That matches the real gap.' : 'That does not match the real gap.'} This is informative, but it is not how the age is found: the real expansion has changed over time (matter slowed it; dark
            energy has been speeding it up), so today&rsquo;s rate run backward does not retrace the real history.
          </p>
          <p style={paragraph}>
            <strong>3. This shared moment is popularly called &ldquo;the Big Bang&rdquo;.</strong> It was not an explosion in one place with a centre, and it was not centred on Earth or the Milky Way. NASA&rsquo;s John Mather says the universe has no centre and the Big Bang happened
            everywhere at once, &ldquo;a process happening in time, not a point in time&rdquo; (see the links). An observer on any other galaxy would see the same pattern.
          </p>
          <p style={paragraph}>
            <strong>4. Not covered here:</strong> the real expanding-universe model (general relativity&rsquo;s cosmology), how the expansion rate has actually changed, and dark energy: later topics.
          </p>
          <p style={paragraph}>
            <strong>5. The puzzle from the introduction.</strong> Remember the matching sky? That is the <strong>horizon problem</strong>, and <strong>cosmic inflation</strong> is one proposed answer. It is a current theory, not a settled fact: NASA&rsquo;s pages say we do not know what
            triggered it, and that scientists are still looking for signs of it.
          </p>
          <p style={paragraph}>
            <strong>6. How the real age was measured.</strong> The 13.8 billion years is not found by running Hubble&rsquo;s Law backward. ESA says Planck mapped the early glow, and that the age comes from the composition and the expansion
            rate read out of that map. ESA&rsquo;s page on the Hubble constant says the method is to analyse the glow and then apply &ldquo;a cosmological model&rdquo; to predict today&rsquo;s expansion rate: the 2018 Planck paper&rsquo;s value is
            67.4 &plusmn; 0.5 km/s per Mpc, against this page&rsquo;s 70. ESA&rsquo;s 2013 release gave an age of 13.82 billion years. The glow was set free, ESA says, when the universe had cooled to around {GLOW_FACTS.releaseTemperatureK.toLocaleString('en-US')} K,
            after about {GLOW_FACTS.releaseAgeYears.toLocaleString('en-US')} years; today it is about {GLOW_FACTS.todayTemperatureK} K, about {Math.round(glowCooling()).toLocaleString('en-US')} times cooler (this page&rsquo;s division of ESA&rsquo;s two numbers). The model
            Planck used includes how the expansion rate changed over time, which this page does not (point 4). Cosmology 3 looks at the glow and Cosmology 6 asks how old the universe is.
          </p>
          <p style={paragraph}>
            <strong>7. Hubble&rsquo;s own age, and why it changed.</strong> In Cosmology 1 you saw that Hubble&rsquo;s 1929 constant was about 500 km/s per Mpc. Running this page&rsquo;s rule with 500 gives a Hubble time of{' '}
            {h1929.billions.toFixed(2)} billion years, about {Math.round(h1929.shareOfPageAnswer * 100)}% of this page&rsquo;s answer. NASA says: &ldquo;Edwin Hubble first estimated the universe was only 2 billion years old.&rdquo; A review in NASA/IPAC&rsquo;s
            database adds that this was younger than the geological estimates of the Earth&rsquo;s age then, about 3.5 billion years (a technical page; the agent has not seen a plain one that says so). The distances were later found to be larger (Cosmology 1,
            point 6), which lowers the constant and lengthens the time.
          </p>
          <p style={{ ...paragraph, marginBottom: 0 }}>
            <strong>To read more.</strong>{' '}
            <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background">ESA: &ldquo;Planck and the cosmic microwave background&rdquo;</ExternalLink> (the glow, 380,000 years, 3,000 K then and 2.7 K now,
            differences of about 1 part in 100,000; plain); <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_reveals_an_almost_perfect_Universe">ESA: &ldquo;Planck reveals an almost perfect Universe&rdquo;</ExternalLink> (the
            2013 release, with the age and the expansion rate read from the map; plain); <ExternalLink href="https://sci.esa.int/web/planck/-/60504-measurements-of-the-hubble-constant">ESA Planck: &ldquo;Measurements of the Hubble constant&rdquo;</ExternalLink> (the
            glow plus a model gives the expansion rate; plain, short); <ExternalLink href="https://science.nasa.gov/missions/hubble/hubble-uncovers-oldest-clocks-in-space-to-read-age-of-universe/">NASA: &ldquo;Hubble Uncovers Oldest &lsquo;Clocks&rsquo; in Space to Read Age
            of Universe&rdquo;</ExternalLink> (Hubble&rsquo;s first estimate of 2 billion years; plain); <ExternalLink href="https://imagine.gsfc.nasa.gov/ask_astro/cosmology.html">NASA GSFC: &ldquo;Ask an Astrophysicist&rdquo;</ExternalLink> (the Hubble time in a plain
            question and answer; the page is long and its answers date from 1996 to 2011); <ExternalLink href="https://ned.ipac.caltech.edu/level5/Freedman2/Freed1.html">Caltech/IPAC NED: Freedman, &ldquo;Determination of Cosmological Parameters&rdquo;</ExternalLink> (the 2 billion
            years and the Earth&rsquo;s age; technical); <ExternalLink href="https://ned.ipac.caltech.edu/level5/Sept02/Kinney/Kinney4_2.html">Caltech/IPAC NED: Kinney, &ldquo;Cosmology, Inflation, and the Physics of Nothing&rdquo;, section 4.2</ExternalLink> (why distant
            patches of the early glow could not have been in contact; upper-undergraduate level, the only source found for the horizon problem); <ExternalLink href="https://www.esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB">ESA: &ldquo;Planck CMB&rdquo;</ExternalLink> (the
            map, with its credit and terms). Checked on 30 November 2026.
          </p>
          <BigBangFieldGuide />
        </div>
      )}
    </div>
  )
}
