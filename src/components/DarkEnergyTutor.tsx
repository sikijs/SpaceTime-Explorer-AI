import { useState } from 'react'
import { DarkEnergyFieldGuide } from './DarkEnergyFieldGuide'
import {
  BEST_FIT_DARK_ENERGY_FRACTION,
  GUESS_REDSHIFT,
  PUBLISHED_DESI_SIGMA_RANGE,
  PUBLISHED_MATTER_SHARE_PLANCK,
  PUBLISHED_RIESS_FARTHER_PERCENT,
  PUBLISHED_DARK_ENERGY_RANGE_PERCENT,
  PUBLISHED_UNIVERSE_SHARES_PERCENT,
  actualGravityEffect,
  actualLooks,
  brightnessExample,
  decelerationParameter,
  gravityGuessMatches,
  looksGuessMatches,
  nearbyAgreementPercent,
  matchingShareBand,
  percentDimmerAtDistanceRatio,
  inverseSquareBrightness,
  planckDarkEnergyShare,
  speedUpStartedBillionYearsAgo,
  switchRedshift,
} from '../physics/darkEnergyExperiment'
import type { GravityGuess, LooksGuess } from '../physics/darkEnergyExperiment'

// Cosmology, Experiment 5, Part 4: the tutor (docs/audit/cosmology/05-draft-wording.md, section 6).
// The observe and compare steps state no outcome and no verdict (CLAUDE.md §12, §13); the explanation marks each guess, and nowhere
// earlier. Every number and every "matches" comes from the physics module.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface DarkEnergyTutorProps {
  predictedGravity: GravityGuess
  predictedLooks: LooksGuess
  onExplained?: () => void
}

const gravityLabels: Record<GravityGuess, string> = {
  slow: 'slow the expansion down',
  speed: 'speed the expansion up',
  none: 'not change the expansion',
}
const looksLabels: Record<LooksGuess, string> = { brighter: 'look brighter', same: 'look the same', dimmer: 'look dimmer' }
const gravityMarks: Record<GravityGuess, string> = { slow: 'white arrow pointing up', speed: 'white arrow pointing down', none: 'white dot on the zero line' }
const looksMarks: Record<LooksGuess, string> = { brighter: 'larger than the dashed ring', same: 'the same size as the dashed ring', dimmer: 'smaller than the dashed ring' }

const paragraph = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

// The question for each step before the explanation. None of them states an outcome or a verdict (§12, §13).
export function tutorPrompt(step: 'observe' | 'compare' | 'conceptual', gravity: GravityGuess, looks: LooksGuess): string {
  if (step === 'observe')
    return 'Look at the blue line (matter only) and the green dashed line (astronomers’ best fit) on the graph, and at the glowing green disks inside their dashed rings. What do you notice as redshift increases?'
  if (step === 'compare')
    return `Your white marks show your two guesses: that gravity alone, in a universe of only matter, would ${gravityLabels[gravity]} (your ${gravityMarks[gravity]} on the panel), and that if the expansion were speeding up a faraway supernova would ${looksLabels[looks]} (your white ring, ${looksMarks[looks]}, and your white marker on the graph). Look at the white marks beside the real pictures. What do you notice?`
  return 'If distant supernovae look dimmer than a slowing universe predicts, what must have happened to the expansion while their light was on its way to us?'
}

export function DarkEnergyTutor({ predictedGravity, predictedLooks, onExplained }: DarkEnergyTutorProps) {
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
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333' }}>{tutorPrompt(tutorStep, predictedGravity, predictedLooks)}</p>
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

      {tutorStep === 'explained' && <DarkEnergyExplanation predictedGravity={predictedGravity} predictedLooks={predictedLooks} />}
    </div>
  )
}

// The explanation, as its own piece so that its marking can be checked for every pair of guesses.
export function DarkEnergyExplanation({ predictedGravity, predictedLooks }: { predictedGravity: GravityGuess; predictedLooks: LooksGuess }) {
  const gravityOk = gravityGuessMatches(predictedGravity)
  const looksOk = looksGuessMatches(predictedLooks)
  const example = brightnessExample(BEST_FIT_DARK_ENERGY_FRACTION)
  const q0None = decelerationParameter(0)
  const shares = PUBLISHED_UNIVERSE_SHARES_PERCENT
  return (
    <div>
      <p style={paragraph}>
        <strong>1. A standard candle&rsquo;s dimness tells us its distance.</strong> A Type Ia supernova gives out about the same amount of light each time, and light spreads out as it travels, so brightness falls with the square of the distance: a supernova that looks one quarter as bright is twice as far away.
      </p>
      <p style={paragraph}>
        <strong>2. Your first guess.</strong> You said that gravity alone, in a universe of only matter, would {gravityLabels[predictedGravity]} (the {gravityMarks[predictedGravity]}). In a universe with only matter, gravity {actualGravityEffect() === 'slow' ? 'slows' : 'changes'} the expansion: matter pulls on other matter, which works against the stretching of space. Think of a
        ball rolling up a hill: the hill&rsquo;s pull slows it down. That is the blue dot at {q0None > 0 ? '+' : ''}
        {q0None.toFixed(2)} on the panel, above the zero line. <strong>{gravityOk ? 'That is what you guessed.' : 'That is not what you guessed.'}</strong>
      </p>
      <p style={paragraph}>
        <strong>3. Your second guess.</strong> You said a faraway supernova would {looksLabels[predictedLooks]} if the expansion were speeding up (the white ring and marker). With astronomers&rsquo; best fit it looks {actualLooks()}: at redshift {GUESS_REDSHIFT} it is {(example.brightness * 100).toFixed(0)} percent as bright as in a matter-only universe, because the extra
        stretching of space has carried it farther away: {example.distanceMpc.toFixed(0)} Mpc instead of {example.matterOnlyDistanceMpc.toFixed(0)}. <strong>{looksOk ? 'That is what you guessed.' : 'That is not what you guessed.'}</strong>
      </p>
      <p style={paragraph}>
        <strong>4. Real distant supernovae look dimmer than a slowing universe predicts.</strong> So they are farther away than a slowing universe says, and the expansion must have sped up while their light was on its way. Two teams found this in 1998. The 2011 Nobel Prize in Physics went to three of the astronomers involved (Saul Perlmutter, Brian Schmidt and Adam Riess),
        &ldquo;for the discovery of the accelerating expansion of the Universe through observations of distant supernovae&rdquo; (the Royal Swedish Academy of Sciences).
      </p>
      <p style={paragraph}>
        <strong>5. Dark energy is the name for whatever drives the speed-up.</strong> NASA gives it about {shares.darkEnergy} percent of the universe&rsquo;s energy, with dark matter about {shares.darkMatter} percent and ordinary matter about {shares.ordinaryMatter} percent. What it is, nobody yet knows. NASA lists four ideas: a built-in energy of empty space, a new kind of changing energy,
        odd &ldquo;defects&rdquo; in space, or a flaw in our theory of gravity. The simplest model, used here, is a constant energy of empty space. As of November 2026, whether it is truly constant is being tested: the DESI survey&rsquo;s 2025 result prefers dark energy that changes with time over a constant one by {PUBLISHED_DESI_SIGMA_RANGE.low} to{' '}
        {PUBLISHED_DESI_SIGMA_RANGE.high} sigma, depending on which supernova list is used, and the Cosmic Horizons experiment on evolving dark energy looks at that question.
      </p>
      <p style={paragraph}>
        <strong>6. Dark energy is a different idea from dark matter</strong> (Cosmology 4). Dark matter has mass and so has gravity; it helps hold galaxies together. Dark energy is whatever makes the expansion of space itself speed up. They were found in different ways (orbit speeds and lensing for dark matter, supernova brightness for dark energy) and they take different shares of the universe (about {shares.darkMatter} and{' '}
        {shares.darkEnergy} percent, NASA). Nobody yet knows what either one is, and the sources read here do not say whether they are connected.
      </p>
      <p style={paragraph}>
        <strong>7. Nearby objects agree in every universe.</strong> For close-by supernovae all the models give almost the same distance (at redshift 0.01, within {nearbyAgreementPercent().toFixed(1)} percent), which is why the simple formula in Cosmology 1 worked for nearby galaxies.
      </p>
      <p style={paragraph}>
        <strong>8. The two teams of 1998.</strong> Two groups of astronomers, working separately, were each measuring distant Type Ia supernovae in the 1990s: the <strong>Supernova Cosmology Project</strong>, led by Saul Perlmutter, and the <strong>High-Z Supernova Search Team</strong>, led by Brian Schmidt and
        Adam Riess. Both found the supernovae <strong>dimmer</strong> than a slowing universe predicts: NASA says the explosions &ldquo;were dimmer than expected&rdquo;, and Berkeley Lab&rsquo;s 1998 report says they were &ldquo;significantly farther away than would be expected from their redshifts&rdquo;. How much farther? The High-Z team&rsquo;s paper (16 faraway supernovae, with 34 nearby ones to compare) found their distances were on average{' '}
        <strong>{PUBLISHED_RIESS_FARTHER_PERCENT.low} to {PUBLISHED_RIESS_FARTHER_PERCENT.high} percent farther than expected in a low-density universe with no cosmological constant</strong>.
      </p>
      <p style={paragraph}>
        <em>A headlight example, with numbers.</em> Suppose you expect a car to be 100 metres away, but its headlights look as dim as a car 115 metres away. By the inverse-square rule the brightness is (100 &divide; 115)&sup2; = {inverseSquareBrightness(1.15).toFixed(2)} of what you expected, so about{' '}
        <strong>{percentDimmerAtDistanceRatio(1.15).toFixed(0)} percent dimmer</strong>. At 110 metres it is (100 &divide; 110)&sup2; = {inverseSquareBrightness(1.1).toFixed(2)}, about <strong>{percentDimmerAtDistanceRatio(1.1).toFixed(0)} percent dimmer</strong>. A distance only 10 to 15 percent too far makes a supernova look clearly dimmer.
        Remember that this page compares with a universe of matter only, which is a different yardstick from the paper&rsquo;s, so the two sets of percentages are not meant to match. The Supernova Cosmology Project&rsquo;s paper (1999) used 42 supernovae and found a matter share of 0.28 for a flat universe.
      </p>
      <p style={paragraph}>
        <strong>9. When did the speed-up start?</strong> NASA says: &ldquo;Nine billion years after the universe began, its expansion started to speed up&rdquo;. The universe is about 13.8 billion years old, so that was about {speedUpStartedBillionYearsAgo().toFixed(1)} billion years ago (our subtraction, not NASA&rsquo;s). An older NASA page, on Hubble&rsquo;s 2006
        supernovae, says &ldquo;about five to six billion years ago&rdquo;, so the sources give a <strong>range, not a single date</strong>. In this page&rsquo;s model, with a {Math.round(BEST_FIT_DARK_ENERGY_FRACTION * 100)} percent share, the switch comes at redshift <strong>{(switchRedshift(BEST_FIT_DARK_ENERGY_FRACTION) ?? 0).toFixed(2)}</strong> (calculated here from the model&rsquo;s own formula: slowing and speeding up balance when (1 + z)&sup3; = 2 &times; {BEST_FIT_DARK_ENERGY_FRACTION.toFixed(2)} &divide; {(1 - BEST_FIT_DARK_ENERGY_FRACTION).toFixed(2)} = {((2 * BEST_FIT_DARK_ENERGY_FRACTION) / (1 - BEST_FIT_DARK_ENERGY_FRACTION)).toFixed(2)}, and that number raised to one third is {(1 + (switchRedshift(BEST_FIT_DARK_ENERGY_FRACTION) ?? 0)).toFixed(2)}).
        So the faraway supernova in Picture 1 (redshift 0.8) sent its light <strong>before</strong> the switch, and the nearer two (0.5 and 0.2) <strong>after</strong> it. This is a calculation inside a simplified model; no plain official page gives a published redshift for the switch to set it beside.
        <em> Everyday picture:</em> a driver brakes, then presses the accelerator. The speedometer falls to a lowest reading and then rises. The switch is the moment it stops falling, not the moment the car is fastest.
      </p>
      <p style={paragraph}>
        <strong>10. How sure is the {Math.round(BEST_FIT_DARK_ENERGY_FRACTION * 100)} percent?</strong> It is a rounded number. NASA gives &ldquo;approximately {PUBLISHED_DARK_ENERGY_RANGE_PERCENT.low} to {PUBLISHED_DARK_ENERGY_RANGE_PERCENT.high}%&rdquo;, and its &ldquo;Building Blocks&rdquo; page says {shares.darkEnergy}. The Planck satellite&rsquo;s 2018 analysis gives a matter share of {PUBLISHED_MATTER_SHARE_PLANCK.value} &plusmn; {PUBLISHED_MATTER_SHARE_PLANCK.uncertainty}, which for a flat universe leaves 1 &minus; {PUBLISHED_MATTER_SHARE_PLANCK.value} = <strong>{planckDarkEnergyShare().toFixed(3)}, about {(planckDarkEnergyShare() * 100).toFixed(1)} percent, for dark energy</strong> (our subtraction; the Planck abstract does not state it).
        The page&rsquo;s {Math.round(BEST_FIT_DARK_ENERGY_FRACTION * 100)} percent sits at the top of NASA&rsquo;s range, {(BEST_FIT_DARK_ENERGY_FRACTION * 100 - planckDarkEnergyShare() * 100).toFixed(1)} percentage points above that. This page counts a share as matching the best fit when its brightness at redshift 0.5 is within 5 percent of the best fit&rsquo;s, which is about {Math.round(matchingShareBand().low * 100)} to {Math.round(matchingShareBand().high * 100)} percent (this page&rsquo;s own rule), and {(planckDarkEnergyShare() * 100).toFixed(1)} is inside that band.
        Whether the share is the same at all times is a separate question, which DESI&rsquo;s 2025 result (point 5) is testing.
      </p>
      <p style={paragraph}>
        <strong>11. Where to go next.</strong> Cosmic Horizons 1 asks why two ways of measuring the expansion rate today disagree. Cosmic Horizons 2 asks whether dark energy changes with time. Cosmology 6 puts the whole expansion history together to ask how old the universe is, and Cosmology 10 asks how it might end. This page used none of their results.
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }}>
        <strong>12. Not covered here:</strong> what dark energy is (an open question), radiation in the early universe, curved universes, and how real supernova data are corrected for dust and for small differences between supernovae. Remember that this experiment used a flat universe, a constant dark energy and perfectly equal supernovae, and that the best fit is a model, not raw data.
      </p>
      <DarkEnergyFieldGuide />
    </div>
  )
}
