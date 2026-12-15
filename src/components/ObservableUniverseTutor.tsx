import { useState } from 'react'
import { ObservableUniverseFieldGuide } from './ObservableUniverseFieldGuide'
import {
  PLANCK_AGE_YEARS,
  PUBLISHED_DAVIS_LINEWEAVER_2004,
  PUBLISHED_JADES_GS_Z14_0,
  PUBLISHED_MOMZ14,
  PUBLISHED_NASA_SIZE,
  REAL_CMB_SOURCE_DISTANCE_TODAY_LIGHT_YEARS,
  checkUp,
  galaxyA,
  gottRadiusLightYears,
  markLeftGuess,
  markTodayGuess,
  modelLightLeftYearsRounded,
  planckDistanceToOldestLightLightYears,
  planckDistanceUncertaintyLightYears,
  realGalaxyThreeDistances,
  sourceB,
  workedExamples,
} from '../physics/observableUniverseExperiment'
import type { LeftGuess, TodayGuess } from '../physics/observableUniverseExperiment'

// Cosmology, Experiment 8, Part 4: the tutor (docs/audit/cosmology/08-draft-wording.md, section 6, approved by the owner on 2026-11-15).
// The observe and compare steps state no outcome and no verdict (CLAUDE.md §12, §13); the explanation marks each guess, and nowhere
// earlier. Every number and every "matches" comes from the physics module.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface ObservableUniverseTutorProps {
  predictedToday: TodayGuess
  predictedLeft: LeftGuess
  onExplained?: () => void
}

const todayLabels: Record<TodayGuess, string> = {
  less: 'less than 10 billion light-years away',
  about: 'about 10 billion light-years away',
  more: 'more than 10 billion light-years away',
}
const leftLabels: Record<LeftGuess, string> = {
  thirteen: 'about 13 billion light-years away',
  few: 'a few billion light-years away',
  closer: 'far closer than that, under 100 million light-years away',
}
const todayMarks: Record<TodayGuess, string> = {
  less: 'white arrow pointing left from the line at 10 billion',
  about: 'white ring on the line at 10 billion',
  more: 'white arrow pointing right from the line at 10 billion',
}
const leftMarks: Record<LeftGuess, string> = {
  thirteen: 'white line at 13 billion on Source B’s green row',
  few: 'white arrow at the right edge of the zoomed panel',
  closer: 'white bracket from 0 to 100 million in the zoomed panel',
}

const paragraph = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const bil = (lightYears: number, digits = 1) => (lightYears / 1e9).toFixed(digits)

// The question for each step before the explanation. None of them states an outcome or a verdict (§12, §13).
export function tutorPrompt(step: 'observe' | 'compare' | 'conceptual', today: TodayGuess, left: LeftGuess): string {
  const b = sourceB()
  if (step === 'observe')
    return 'Compare the three bars for Galaxy A and for Source B on the first picture, and the three curves on the graph. Look at your white marks too: where did each one sit against the real bars? What do you notice?'
  if (step === 'compare')
    return `You guessed that Galaxy A would be ${todayLabels[today]} today (your ${todayMarks[today]}), and that Source B was ${leftLabels[left]} when the light left (your ${leftMarks[left]}). What do you notice when you compare each white mark with the real bars?`
  return `The oldest light left its source only about ${bil(b.lightTravelYears)} billion years ago, but that source is now about ${bil(b.distanceTodayLightYears)} billion light-years away. How can that be, if nothing can travel faster than light?`
}

export function ObservableUniverseTutor({ predictedToday, predictedLeft, onExplained }: ObservableUniverseTutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>('observe')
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

  return (
    <div style={{ marginTop: '1rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }}>
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let&rsquo;s reflect on what you observed</h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333' }}>{tutorPrompt(tutorStep, predictedToday, predictedLeft)}</p>
          <textarea
            value={responseInput}
            onChange={(e) => setResponseInput(e.target.value)}
            placeholder="Type your thoughts here..."
            style={{ width: '100%', minHeight: '100px', padding: '0.75rem', fontSize: '0.875rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit', resize: 'vertical' }}
          />
          <button
            type="button"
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

      {tutorStep === 'explained' && <ObservableUniverseExplanation predictedToday={predictedToday} predictedLeft={predictedLeft} />}
    </div>
  )
}

// The explanation, as its own piece so that its marking can be checked for every pair of guesses.
export function ObservableUniverseExplanation({ predictedToday, predictedLeft }: { predictedToday: TodayGuess; predictedLeft: LeftGuess }) {
  const first = markTodayGuess(predictedToday)
  const second = markLeftGuess(predictedLeft)
  const w = workedExamples()
  const rows = Object.fromEntries(checkUp().map((r) => [r.id, r]))
  const cmbToday = bil(w.todayLightYears)
  const mom = realGalaxyThreeDistances(PUBLISHED_MOMZ14.redshift)
  const jades = realGalaxyThreeDistances(PUBLISHED_JADES_GS_Z14_0.redshift)
  const gA = galaxyA()
  const planckDistance = planckDistanceToOldestLightLightYears()
  const gottPercentAbovePlanck = ((REAL_CMB_SOURCE_DISTANCE_TODAY_LIGHT_YEARS - planckDistance) / planckDistance) * 100
  const travelled = bil(w.travelLightYears)
  const leftMillions = Math.round(w.leftLightYears / 1e6)
  const speedKmPerS = (Math.round(w.recessionSpeedKmPerS / 1000) * 1000).toLocaleString('en-US')
  return (
    <div>
      <p style={paragraph}>
        <strong>1. The observable universe is the part whose light has reached us.</strong> It is not an edge of space, only a limit on what we can see, because light from farther away has not had time to arrive.
      </p>
      <p style={paragraph}>
        <strong>2. How far the light travelled is only its travel time multiplied by the speed of light.</strong> You guessed that Galaxy A would be {todayLabels[predictedToday]} today (the {todayMarks[predictedToday]}). Galaxy A&rsquo;s light has been travelling for about {bil(first.galaxyATravelledLightYears)} billion years, so it has covered about {bil(first.galaxyATravelledLightYears)} billion light-years (the blue bar). But the galaxy is {bil(first.galaxyATodayLightYears)} billion light-years away today (the gold bar), which is {bil(first.todayMinusTravelledLightYears)} billion farther than the light&rsquo;s journey, and {first.galaxyATodayLightYears > first.referenceLightYears ? 'more' : 'less'} than 10 billion.{' '}
        <strong>{first.matches ? 'That is what you guessed.' : 'That is not what you guessed.'}</strong> For the oldest light the same sum gives {travelled} billion years × 1 light-year per year = {travelled} billion light-years (the blue bar for Source B).
      </p>
      <p style={paragraph}>
        <strong>3. While the light travelled, the space it crossed stretched.</strong> That carried the source away, so the source ended up much farther than the light&rsquo;s own journey. A comparison: an ant starts at one end of a rubber band and walks toward the other end at a steady pace while the band is stretched. When the ant arrives, the two ends of the band are much farther apart than the total length of the ant&rsquo;s steps. The light is the ant, your source is the end of the band the ant started from, and Earth is the end it walks toward. Like any comparison it is not exact, but it shows the idea. For the oldest light, the light&rsquo;s journey adds up to {travelled} billion light-years, while the distance between the source and Earth grew to {cmbToday} billion. That is {cmbToday} ÷ {travelled} ≈ {sourceB().todayOverTravelled.toFixed(2)} times as far.
      </p>
      <p style={paragraph}>
        <strong>4. The oldest light&rsquo;s source was very close when the light left.</strong> You guessed that Source B was {leftLabels[predictedLeft]} when the light left (the {leftMarks[predictedLeft]}). The model gives about {leftMillions} million light-years (the green bar in the zoomed panel).{' '}
        <strong>{second.matches ? 'That is what you guessed.' : 'That is not what you guessed.'}</strong> Every distance grew by the same factor as the universe&rsquo;s size, which is 1 + the redshift: {leftMillions} million × {w.stretchingFactor.toFixed(1)} ≈ {cmbToday} billion.
      </p>
      <p style={paragraph}>
        <strong>5. This is not faster-than-light travel.</strong> The light always moved at the speed of light through the space around it. What grew was the space between us and the source. NASA&rsquo;s &ldquo;Ask an Astrophysicist&rdquo; page says the same: expansion is of space itself, and it &ldquo;is not in contradiction with the limit for zero mass particles, ultimate speed&rdquo;. Cosmology 1 gave Hubble&rsquo;s Law, which says the farther away a galaxy is, the faster the distance to it is growing. Today that growth rate is H0 × distance, which for the oldest light&rsquo;s source is {w.hubbleConstant} km/s per Mpc × about {Math.round(w.distanceTodayMpc).toLocaleString('en-US')} Mpc ≈ {speedKmPerS} km/s, about {w.recessionSpeedOverC.toFixed(1)} times the speed of light. That does not break relativity, because it is not a speed through space: nothing is moving through space that fast.
      </p>
      <p style={paragraph}>
        <strong>6. The answer depends on the whole expansion history, not only on the age.</strong> As in Cosmology 6, how fast the universe expanded at each moment matters. Each stretch of the light&rsquo;s journey was stretched further by all the expansion that happened after it, so the total depends on the full history. If space had not stretched at all, the distance today would simply equal the distance the light travelled. The factor of {sourceB().todayOverTravelled.toFixed(2)} for the oldest light is the whole history&rsquo;s effect.
      </p>
      <p style={paragraph}>
        <strong>7. The model is close to the published values, not exact.</strong> This model gives {cmbToday} billion light-years for the oldest light&rsquo;s source, against about 45.2 to 45.7 in the published figures read for this page (the edge of the observable universe is about 46.1 to 46.5). It puts the oldest light&rsquo;s departure about {modelLightLeftYearsRounded().toLocaleString('en-US')} years after the Big Bang, against 370,000 to 380,000, and the universe&rsquo;s age at {bil(rows.d.model, 2)} billion years, against {bil(PLANCK_AGE_YEARS, 2)}. The model is a little off because it leaves out radiation, which matters most at the earliest times, and uses a Hubble constant of 70. Remember too that this experiment used the oldest light as a stand-in for the farthest we can see with light; the true edge is slightly farther.
      </p>
      <p style={paragraph}>
        <strong>8. A real galaxy, with the three distances.</strong> In January 2026 NASA announced that Webb had confirmed <strong>MoM-z14</strong>, a galaxy with a redshift of <strong>{PUBLISHED_MOMZ14.redshift}</strong>, seen &ldquo;only {Math.round(PUBLISHED_MOMZ14.yearsAfterBigBang / 1e6)} million years after the universe began&rdquo;. NASA says its light has been travelling &ldquo;for about {bil(PUBLISHED_MOMZ14.lightTravelYears)} of the universe&rsquo;s estimated {bil(PUBLISHED_MOMZ14.ageYears)} billion years&rdquo;, and adds that &ldquo;discussion of physical distances and &lsquo;years ago&rsquo; becomes tricky when looking this far&rdquo;. NASA&rsquo;s page gives no distance in light-years. This page&rsquo;s model (a Hubble constant of 70, 70 percent dark energy) can work it out for any redshift (calculated here, not from NASA): for a redshift of {PUBLISHED_MOMZ14.redshift} the light has travelled about <strong>{bil(mom.lightTravelYears)} billion years</strong> (the model&rsquo;s universe is {bil(rows.d.model, 2)} billion years old, not NASA&rsquo;s {bil(PUBLISHED_MOMZ14.ageYears)}, which is why it differs from NASA&rsquo;s {bil(PUBLISHED_MOMZ14.lightTravelYears)}), the galaxy is about <strong>{bil(mom.distanceTodayLightYears)} billion light-years away today</strong>, and it was about <strong>{bil(mom.distanceWhenLightLeftLightYears)} billion light-years away when the light left</strong>. Today&rsquo;s distance is about <strong>{mom.todayOverTravelled.toFixed(1)} times</strong> the {bil(mom.lightTravelYears)} billion light-years the light travelled ({bil(mom.distanceTodayLightYears)} &divide; {bil(mom.lightTravelYears)}), like this page&rsquo;s Galaxy A, whose {bil(gA.lightTravelYears, 0)} billion years of light came from {bil(gA.distanceTodayLightYears)} billion light-years away today. The galaxy in the introduction&rsquo;s picture, JADES-GS-z14-0 (redshift {PUBLISHED_JADES_GS_Z14_0.redshift}, {PUBLISHED_JADES_GS_Z14_0.yearsAfterBigBang / 1e6} million years after the Big Bang, NASA and ESA), gives almost the same numbers ({bil(jades.distanceTodayLightYears)} and {bil(jades.lightTravelYears)}).
        <em> News and this page:</em> a headline that says a galaxy is &ldquo;13.5 billion light-years away&rdquo; is quoting the first of the three distances, how far its light travelled.
      </p>
      <p style={paragraph}>
        <strong>9. How sure is the 46 billion?</strong> This page&rsquo;s {bil(REAL_CMB_SOURCE_DISTANCE_TODAY_LIGHT_YEARS)} billion light-years for the oldest light&rsquo;s source today is <strong>Gott and others&rsquo; 14,000 Mpc</strong> (2005, with WMAP-era values). Davis and Lineweaver (2004) give about {bil(PUBLISHED_DAVIS_LINEWEAVER_2004.particleHorizonLightYears, 0)} for the particle horizon with (Ω_M, Ω_Λ) = (0.3, 0.7). <strong>From Planck&rsquo;s own numbers</strong> (Table 2: r* = 144.57 Mpc and 100θ* = 1.04119, with θ* defined as r* divided by the comoving distance) the oldest light&rsquo;s source is 13,885 Mpc, <strong>about {bil(planckDistance, 2)} &plusmn; {bil(planckDistanceUncertaintyLightYears(), 2)} billion light-years</strong> away today (calculated here). So the figure depends a little on which measurements of the universe&rsquo;s contents and expansion rate are used: {bil(gottRadiusLightYears())} and {bil(planckDistance)} differ by about {((gottRadiusLightYears() / planckDistance - 1) * 100).toFixed(1)} percent ({gottPercentAbovePlanck.toFixed(1)} percent for the rounded 45.7). NASA&rsquo;s 2025 page says the observable universe is &ldquo;about {bil(PUBLISHED_NASA_SIZE.diameter2025LightYears, 0)} billion light-years across&rdquo;, about {bil(PUBLISHED_NASA_SIZE.diameter2025LightYears / 2, 0)} billion each way. The 46.5 in this page&rsquo;s check-up is Wikipedia&rsquo;s figure for the edge; it was not found in Gott and others&rsquo; text. This page&rsquo;s own model, with a Hubble constant of 70, gives {cmbToday} for the oldest light&rsquo;s source.
      </p>
      <p style={paragraph}>
        <strong>10. Beyond the edge, and what we will never see.</strong> NASA says: &ldquo;we&rsquo;re pretty sure that the universe is even bigger than what we can see ... we don&rsquo;t actually know if the universe is finite or infinite.&rdquo; The edge of what we can see is not a wall; it is how far light has had time to come, and it moves outward as time goes on. But because the expansion is speeding up (Cosmology 5), some galaxies are already too far for any new light to reach us: Davis and Lineweaver say galaxies at redshift about {PUBLISHED_DAVIS_LINEWEAVER_2004.eventHorizonRedshift} &ldquo;are currently crossing our event horizon. These are the most distant objects from which we will ever be able to receive information about the present day.&rdquo; NASA&rsquo;s Ask an Astrophysicist (2011) says that &ldquo;light emitted from galaxies a certain distance from us will never be able to reach us due to the accelerating expansion&rdquo;.
        <em> A picture:</em> a runner on a track that is stretching faster than they can run: the finish line may recede for ever.
      </p>
      <p style={paragraph}>
        <strong>11. Where to go next.</strong> Cosmology 3 showed the oldest light itself, and Cosmology 5 and 10 ask what dark energy does to the future. Cosmic Horizons 5 asks how early galaxies like MoM-z14 can form. This page used none of their results.
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }}>
        <strong>12. Not covered here:</strong> what lies beyond the edge, how fast the edge grows, how redshifts are measured, and why galaxies this early are so bright. Remember too that this experiment used a flat universe with only matter and a constant dark energy, and an illustrative Hubble constant.
      </p>
      <ObservableUniverseFieldGuide />
    </div>
  )
}
