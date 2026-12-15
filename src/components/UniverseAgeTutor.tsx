import { useState } from 'react'
import { UniverseAgeFieldGuide } from './UniverseAgeFieldGuide'
import { HUBBLE_CONSTANT_KM_PER_S_PER_MPC } from '../physics/hubblesLawExperiment'
import {
  BEST_FIT_DARK_ENERGY_FRACTION,
  OLDEST_STARS_AGE_YEARS,
  PLANCK_LIKE_DARK_ENERGY_FRACTION,
  PLANCK_LIKE_HUBBLE_CONSTANT_KM_PER_S_PER_MPC,
  PUBLISHED_CIMATTI_MORESCO,
  PUBLISHED_HIPPARCOS,
  PUBLISHED_HST_WHITE_DWARFS_2002,
  PUBLISHED_PLANCK,
  PUBLISHED_PRE_HUBBLE_AGE_RANGE,
  PUBLISHED_VALCIN,
  hubbleConstantAgeRows,
  hubbleConstantForAge,
  inputSwapAges,
  markDarkEnergyGuess,
  markMatterOnlyGuess,
  matterOnlyExample,
  universeAgeYears,
} from '../physics/universeAgeExperiment'
import type { DarkEnergyGuess, MatterOnlyGuess } from '../physics/universeAgeExperiment'
import { GlobularClusterFigure } from './UniverseAgeFigures'

// Cosmology, Experiment 6, Part 4: the tutor (docs/audit/cosmology/06-draft-wording.md, section 6).
// The observe and compare steps state no outcome and no verdict (CLAUDE.md §12, §13); the explanation marks each guess, and nowhere
// earlier. Every number and every "matches" comes from the physics module.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface UniverseAgeTutorProps {
  predictedMatterOnly: MatterOnlyGuess
  predictedDarkEnergy: DarkEnergyGuess
  onExplained?: () => void
}

const matterOnlyLabels: Record<MatterOnlyGuess, string> = {
  longer: 'be older than',
  shorter: 'be younger than',
  same: 'be the same age as',
}
const darkEnergyLabels: Record<DarkEnergyGuess, string> = {
  older: 'make the universe older',
  younger: 'make the universe younger',
  same: 'leave the universe the same age',
}
const matterOnlyMarks: Record<MatterOnlyGuess, string> = {
  shorter: 'white arrow pointing left from the purple dot',
  longer: 'white arrow pointing right from the purple dot',
  same: 'white ring round the purple dot',
}
const darkEnergyMarks: Record<DarkEnergyGuess, string> = {
  older: 'white arrow pointing right from the blue dot',
  younger: 'white arrow pointing left from the blue dot',
  same: 'white ring round the blue dot',
}

const paragraph = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const indented = { margin: '0 0 1rem 1.25rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const billions = (years: number) => (years / 1e9).toFixed(2)
const HUBBLE_70 = HUBBLE_CONSTANT_KM_PER_S_PER_MPC
const cellStyle = { border: '1px solid #bbb', padding: '0.35rem 0.6rem', textAlign: 'center', verticalAlign: 'top' } as const

// The question for each step before the explanation. None of them states an outcome or a verdict (§12, §13).
export function tutorPrompt(step: 'observe' | 'compare' | 'conceptual', matterOnly: MatterOnlyGuess, darkEnergy: DarkEnergyGuess): string {
  if (step === 'observe')
    return 'Look at where each line reaches size 1 on the graph. What do you notice about the blue line (matter only), the purple dashed line (the constant-speed picture) and the green line (astronomers’ best fit)? Look at the white marks too: where did each one sit against its dot?'
  if (step === 'compare')
    return `You guessed that a matter-only universe would ${matterOnlyLabels[matterOnly]} Cosmology 2’s constant-speed estimate (your ${matterOnlyMarks[matterOnly]}), and that adding dark energy would ${darkEnergyLabels[darkEnergy]} (your ${darkEnergyMarks[darkEnergy]}). What do you notice when you compare each white mark with the real dots?`
  return 'Cosmology 2’s straight-line estimate came out close to the real age, even though the real expansion rate has changed. Why might it have turned out so close?'
}

export function UniverseAgeTutor({ predictedMatterOnly, predictedDarkEnergy, onExplained }: UniverseAgeTutorProps) {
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
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333' }}>{tutorPrompt(tutorStep, predictedMatterOnly, predictedDarkEnergy)}</p>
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

      {tutorStep === 'explained' && <UniverseAgeExplanation predictedMatterOnly={predictedMatterOnly} predictedDarkEnergy={predictedDarkEnergy} />}
    </div>
  )
}

// The explanation, as its own piece so that its marking can be checked for every pair of guesses.
export function UniverseAgeExplanation({ predictedMatterOnly, predictedDarkEnergy }: { predictedMatterOnly: MatterOnlyGuess; predictedDarkEnergy: DarkEnergyGuess }) {
  const first = markMatterOnlyGuess(predictedMatterOnly)
  const second = markDarkEnergyGuess(predictedDarkEnergy)
  const matter = matterOnlyExample()
  const hubbleTimeBillions = billions(matter.hubbleTimeYears)
  const bestAge = universeAgeYears(BEST_FIT_DARK_ENERGY_FRACTION)
  const swap = inputSwapAges()
  const ageRows = hubbleConstantAgeRows()
  return (
    <div>
      <p style={paragraph}>
        <strong>1. The age depends on the whole expansion history, not only today&rsquo;s rate.</strong> Like the bathtub: knowing today&rsquo;s flow is not enough if the tap was turned up or down along the way.
      </p>
      <p style={paragraph}>
        <strong>2. With matter only, the universe comes out young.</strong> You guessed that a matter-only universe would {matterOnlyLabels[predictedMatterOnly]} Cosmology 2&rsquo;s estimate (the {matterOnlyMarks[predictedMatterOnly]}). The graph shows the blue dot at {billions(first.ageYears)}, {first.actual === 'shorter' ? 'left of' : 'not left of'} the purple dot at {billions(first.referenceAgeYears)}.{' '}
        <strong>{first.matches ? 'That is what you guessed.' : 'That is not what you guessed.'}</strong> The &ldquo;age&rdquo; is simply how long it took the universe to grow from nothing to its size today. To find it, you need to know how fast it was growing at every moment along the way.
      </p>
      <p style={indented}>
        <em>Why the speed changes.</em> Matter pulls on other matter with gravity, and that pull works against the expansion, like a ball thrown upward that slows as it rises. So in a matter-only universe the expansion has been slowing down all along. Run the film backward and the same thing means that long ago the universe was expanding <em>faster</em> than it is today.
      </p>
      <p style={indented}>
        <em>Why that makes it young.</em> Cosmology 2&rsquo;s Hubble time (about {hubbleTimeBillions} billion years) pretends the universe always grew at today&rsquo;s speed. But it actually grew faster at the start, so it covered the distance in less time. The exact answer for a matter-only universe is two thirds of the Hubble time: (2 ÷ 3) × {hubbleTimeBillions} ≈ {billions(matter.ageYears)} billion years.
      </p>
      <p style={indented}>
        <em>A car trip.</em> Suppose you must drive 100 km, and your speed at the end of the trip is 50 km/h. If you had driven at that speed the whole way, the trip would take 2 hours. But suppose you drove the first 50 km at 100 km/h and then slowed to 50 km/h for the second half. That takes 0.5 hours plus 1 hour, so 1.5 hours, which is less than 2. Driving faster early on made the trip shorter than &ldquo;distance ÷ today&rsquo;s speed&rdquo; suggests. That is the matter-only universe.
      </p>
      <p style={paragraph}>
        <strong>3. Adding dark energy gives an older universe.</strong> You guessed that adding dark energy would {darkEnergyLabels[predictedDarkEnergy]} (the {darkEnergyMarks[predictedDarkEnergy]}). The green dot is at {billions(second.ageYears)}, {second.actual === 'older' ? 'right of' : 'not right of'} the blue dot at {billions(second.referenceAgeYears)}. <strong>{second.matches ? 'That is what you guessed.' : 'That is not what you guessed.'}</strong> To be clear about the words: there is only one real universe, and we are not changing it. We are comparing two possible universes that have the same expansion rate today, one with matter only and one with matter plus dark energy, and asking how long each would have needed to reach today&rsquo;s size. &ldquo;Older&rdquo; means the longer time. Dark energy works the other way from matter: it pushes the expansion to speed up. It has had its greatest effect in recent times, because as space expands, matter thins out and its slowing pull weakens, while dark energy does not thin out.
      </p>
      <p style={indented}>
        <em>What that does to the past.</em> We keep today&rsquo;s expansion speed the same in every version, because we can measure it. If the expansion has been speeding up toward today, then to arrive at that same speed it must have been <em>slower</em> in the past than the matter-only universe was. A slower early expansion means more time was needed to reach today&rsquo;s size. So the universe is older.
      </p>
      <p style={indented}>
        <em>The same car trip, the other way.</em> Again the trip is 100 km and your speed at the end is 50 km/h. This time you start slowly and speed up: the first 50 km at 25 km/h takes 2 hours, and the second 50 km at 50 km/h takes 1 hour. That is 3 hours, longer than the 2 hours of driving at 50 km/h the whole way. Starting slowly made the trip longer. Adding dark energy does the same to the universe, so more dark energy means an older universe.
      </p>
      <p style={indented}>
        <em>The real universe is a mixture.</em> It was fast at first, slowing under gravity, and then began speeding up. The early quickness shortens the trip and the later speeding up lengthens it, and the two largely offset each other. With about {Math.round(BEST_FIT_DARK_ENERGY_FRACTION * 100)}% dark energy the result is about {billions(bestAge)} billion years, close to the Hubble time of about {hubbleTimeBillions}. Point 5 returns to this.
      </p>
      <p style={paragraph}>
        <strong>4. The real answer matches the measurements.</strong> With about {Math.round(BEST_FIT_DARK_ENERGY_FRACTION * 100)}% dark energy, this model gives about {billions(bestAge)} billion years. With the slightly lower Hubble constant (about 67.4) and dark energy share (about 68.5%) that the real fit uses, it gives about 13.8 billion years, matching the measured age (Planck 2018: {(PUBLISHED_PLANCK.ageYears / 1e9).toFixed(3)} ± {(PUBLISHED_PLANCK.ageUncertaintyYears / 1e9).toFixed(3)}).
      </p>
      <p style={paragraph}>
        <strong>5. Cosmology 2&rsquo;s estimate was close by coincidence.</strong> The early slowdown makes the age shorter than the Hubble time, and the later speed-up makes it longer again. The two effects roughly cancel. It was a useful estimate, not the real method.
      </p>
      <p style={paragraph}>
        <strong>6. The universe cannot be younger than the oldest things in it.</strong> That is how a matter-only universe, only about 9 billion years old, is ruled out: it would be younger than the oldest objects in a 2023 study (each older than about {(OLDEST_STARS_AGE_YEARS / 1e9).toFixed(1)} billion years, the study&rsquo;s selection), so it cannot be the real one.
      </p>
      <p style={paragraph}>
        <strong>7. Why {billions(swap.thisPage)} and not {(PUBLISHED_PLANCK.ageYears / 1e9).toFixed(3)}?</strong> This page&rsquo;s best fit uses {HUBBLE_70} km/s per Mpc (Cosmology 1&rsquo;s value) and a {Math.round(BEST_FIT_DARK_ENERGY_FRACTION * 100)} percent dark energy share. Planck&rsquo;s analysis found {PLANCK_LIKE_HUBBLE_CONSTANT_KM_PER_S_PER_MPC} and {PLANCK_LIKE_DARK_ENERGY_FRACTION * 100} percent. The same formula gives:
      </p>
      <div style={{ overflowX: 'auto', margin: '0 0 1rem 1.25rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr>
              <th style={cellStyle} />
              <th style={cellStyle}>share {Math.round(BEST_FIT_DARK_ENERGY_FRACTION * 100)} percent</th>
              <th style={cellStyle}>share {PLANCK_LIKE_DARK_ENERGY_FRACTION * 100} percent</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th style={cellStyle}>{HUBBLE_70} km/s per Mpc</th>
              <td style={cellStyle}>{billions(swap.thisPage)}</td>
              <td style={cellStyle}>{billions(swap.onlyShare)}</td>
            </tr>
            <tr>
              <th style={cellStyle}>{PLANCK_LIKE_HUBBLE_CONSTANT_KM_PER_S_PER_MPC} km/s per Mpc</th>
              <td style={cellStyle}>{billions(swap.onlyHubbleConstant)}</td>
              <td style={cellStyle}>
                <strong>{billions(swap.both)}</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={indented}>
        Lowering only the Hubble constant adds {billions(swap.hubbleConstantEffectYears)} billion years; lowering only the share takes away about {billions(-swap.shareEffectYears)} ({billions(swap.thisPage)} to {billions(swap.onlyShare)} in the rounded table); lowering both moves the age by +{billions(swap.bothEffectYears)}, from {billions(swap.thisPage)} to {billions(swap.both)} (the two effects do not simply add). So the gap to Planck&rsquo;s {(PUBLISHED_PLANCK.ageYears / 1e9).toFixed(3)} ± {(PUBLISHED_PLANCK.ageUncertaintyYears / 1e9).toFixed(3)} comes from the two numbers we fed in, not from the formula: with Planck&rsquo;s two numbers it gives {billions(swap.both)}.
        <em> A recipe picture:</em> two bakers follow the same recipe, but one has a little more flour and a slightly hotter oven. The recipe is not wrong; the loaves differ because the ingredients do.
      </p>
      <p style={paragraph}>
        <strong>8. Why the Hubble constant matters so much.</strong> NASA says the age &ldquo;depends upon the current density of the Universe and on the composition of the Universe&rdquo;, and for a flat universe of mostly matter gives 2/(3 H0), the two-thirds rule you used. Whatever the contents, a faster rate today means less time to reach today&rsquo;s size. With Planck&rsquo;s share held at {PLANCK_LIKE_DARK_ENERGY_FRACTION * 100} percent, this page&rsquo;s formula gives (calculated here):
      </p>
      <div style={{ overflowX: 'auto', margin: '0 0 1rem 1.25rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem' }}>
          <thead>
            <tr>
              <th style={cellStyle}>Hubble constant (km/s per Mpc)</th>
              {ageRows.map((r) => (
                <th key={r.hubbleConstant} style={cellStyle}>
                  {r.hubbleConstant}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th style={cellStyle}>Age (billion years)</th>
              {ageRows.map((r) => (
                <td key={r.hubbleConstant} style={cellStyle}>
                  {billions(r.ageYears)}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p style={indented}>
        NASA gives &ldquo;around 70-76&rdquo; for the space-telescope measurements and &ldquo;about 67-68&rdquo; for the microwave background: the <strong>Hubble tension</strong>, taught in Cosmic Horizons 1. The oldest objects add a clue of their own: Cimatti and Moresco (2023) found &ldquo;H0 &lt; {PUBLISHED_CIMATTI_MORESCO.hubbleConstantLimitIndividual}&rdquo; from their most accurate ages and &ldquo;H0 &lt; {PUBLISHED_CIMATTI_MORESCO.hubbleConstantLimitAveraged} with a probability of {PUBLISHED_CIMATTI_MORESCO.limitAveragedProbabilityPercent}%&rdquo; from averaged ages, assuming a matter share of {PUBLISHED_CIMATTI_MORESCO.matterShare}.
        In this page&rsquo;s formula the age drops below {(OLDEST_STARS_AGE_YEARS / 1e9).toFixed(1)} at about <strong>{hubbleConstantForAge(OLDEST_STARS_AGE_YEARS).toFixed(1)} km/s per Mpc</strong> (calculated here, for a share of {PLANCK_LIKE_DARK_ENERGY_FRACTION * 100} percent). These are two different models, so the numbers are not meant to match.
        <em> A trip picture:</em> the same 100 km, driven at an average of 50 or 60 km/h: 2 hours or 1 hour 40 minutes. A higher speed means a shorter trip.
      </p>
      <p style={paragraph}>
        <strong>9. The oldest objects, and how firm {(OLDEST_STARS_AGE_YEARS / 1e9).toFixed(1)} is.</strong> The universe cannot be younger than the oldest things in it: NASA&rsquo;s 2002 Hubble page says &ldquo;stars could not be older than the universe itself&rdquo;. The estimates have moved a lot. NASA says that before Hubble the universe&rsquo;s age was estimated &ldquo;anywhere from {(PUBLISHED_PRE_HUBBLE_AGE_RANGE.lowYears / 1e9).toFixed(1)} billion years to {(PUBLISHED_PRE_HUBBLE_AGE_RANGE.highYears / 1e9).toFixed(1)} billion years&rdquo;; ESA&rsquo;s 1997 Hipparcos announcement gave &ldquo;other estimates&rdquo; of the oldest stars as {(PUBLISHED_HIPPARCOS.earlierEstimateYears / 1e9).toFixed(1)} billion years against Hipparcos&rsquo;s {(PUBLISHED_HIPPARCOS.hipparcosYears / 1e9).toFixed(0)}; in 2002 Hubble&rsquo;s white dwarfs in the cluster M4 came out &ldquo;{(PUBLISHED_HST_WHITE_DWARFS_2002.lowYears / 1e9).toFixed(0)} to {(PUBLISHED_HST_WHITE_DWARFS_2002.highYears / 1e9).toFixed(0)} billion years old&rdquo;.
      </p>
      <GlobularClusterFigure />
      <p style={indented}>
        Today, the Valcin and others papers find the oldest globular clusters to be <strong>{(PUBLISHED_VALCIN.y2025.clusterYears / 1e9).toFixed(2)} &plusmn; {(PUBLISHED_VALCIN.y2025.statYears / 1e9).toFixed(2)} &plusmn; {(PUBLISHED_VALCIN.y2025.sysYears / 1e9).toFixed(2)} billion years</strong> (2025) and <strong>{(PUBLISHED_VALCIN.y2026.clusterYears / 1e9).toFixed(2)} &plusmn; {(PUBLISHED_VALCIN.y2026.statYears / 1e9).toFixed(2)} &plusmn; {(PUBLISHED_VALCIN.y2026.sysYears / 1e9).toFixed(2)}</strong> (2026; each trio is the value, then the statistical and the systematic uncertainty), and, after allowing a conservative delay for the first clusters to form, a universe of{' '}
        <strong>{(PUBLISHED_VALCIN.y2025.universeYears / 1e9).toFixed(2)}</strong> (2025) and <strong>{(PUBLISHED_VALCIN.y2026.universeYears / 1e9).toFixed(2)} &plusmn; {(PUBLISHED_VALCIN.y2026.statYears / 1e9).toFixed(2)} &plusmn; {(PUBLISHED_VALCIN.y2026.sysYears / 1e9).toFixed(2)}</strong> (2026). So the marker is not firm: it is one study&rsquo;s selection cut, and independent work puts the clusters&rsquo; ages about as high.{' '}
        <strong>This page&rsquo;s best fit passes the {(OLDEST_STARS_AGE_YEARS / 1e9).toFixed(1)} marker by only {billions(universeAgeYears(BEST_FIT_DARK_ENERGY_FRACTION) - OLDEST_STARS_AGE_YEARS)} billion years</strong>, so it is a rough test, not a measurement.
      </p>
      <p style={paragraph}>
        <strong>10. Where to go next.</strong> Cosmic Horizons 1 asks why two ways of measuring the expansion rate today disagree, which point 8 touched. Cosmic Horizons 5 asks how early galaxies can form: NASA&rsquo;s 2026 Webb page says the galaxy MoM-z14 is seen &ldquo;only 280 million years after the universe began&rdquo;, which concerns how galaxies form, not the universe&rsquo;s age. Cosmology 10 asks how the universe might end, using the same expansion history.
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }}>
        <strong>11. Not covered here:</strong> radiation and inflation&rsquo;s effect on the age, curved universes, how star ages are measured, and how Planck fits many numbers at once to the whole microwave sky. Remember too that this experiment used a flat universe with only matter and a constant dark energy, and an illustrative Hubble constant.
      </p>
      <UniverseAgeFieldGuide />
    </div>
  )
}
