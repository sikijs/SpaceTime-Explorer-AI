import { BlackHoleFormationFieldGuide } from './BlackHoleFormationFieldGuide'
import { useState } from 'react'
import {
  CHANDRASEKHAR_LIMIT_SOLAR_MASSES,
  NEUTRON_STAR_RADIUS_KM,
  PUBLISHED,
  SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES,
  SURE_NEUTRON_STAR_TOP_SOLAR_MASSES,
  runBlackHoleFormationExperiment,
  whiteDwarfRadiusKm,
} from '../physics/blackHoleFormationExperiment'

import type { LimitAnswer as LimitChoice, SizeAnswer as SizeChoice, ThresholdAnswer as ThresholdChoice } from '../physics/blackHoleFormationExperiment'
type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface BlackHoleFormationTutorProps {
  predictedSize: SizeChoice
  predictedThreshold: ThresholdChoice
  predictedLimit: LimitChoice
  // Whether each prediction matched the model, worked out in the physics module (`markGuesses`). The tutor is where the guesses are marked.
  matches: { size: boolean; threshold: boolean; limit: boolean }
  onExplained?: () => void
}

const sizeClauses: Record<SizeChoice, string> = {
  bigger: 'a white dwarf would get bigger as mass is added',
  same: 'a white dwarf would stay the same size as mass is added',
  smaller: 'a white dwarf would get smaller as mass is added',
}

const thresholdClauses: Record<ThresholdChoice, string> = {
  'about-one': "a core would first become a black hole at about the mass of the Sun",
  'about-three': "a core would first become a black hole at about 3 times the Sun's mass",
  'about-thirty': "a core would first become a black hole at about 30 times the Sun's mass",
}

const limitClauses: Record<LimitChoice, string> = {
  higher: "a neutron star's largest mass would be higher than a white dwarf's",
  same: "a neutron star's largest mass would be the same as a white dwarf's",
  lower: "a neutron star's largest mass would be lower than a white dwarf's",
}

// Three significant figures, with no trailing zeros ("1.35", "8,970", "29.5").
function fmt(value: number): string {
  if (value >= 1000) return Number(value.toPrecision(3)).toLocaleString('en-US')
  return String(Number(value.toPrecision(3)))
}

const fmtKm = (km: number) => `${fmt(km)} km`

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

// Points 9 and 10 of the explanation (added detail, 2026-12-01): how sure the limits are and how they have moved, and the other end of the ladder
// and where the chapter goes next. Exported so that it can be checked without clicking through the tutor.
export function BlackHoleFormationMoreSure() {
  const li = { marginBottom: '0.5rem' } as const
  return (
    <>
      <p style={{ ...paragraphStyle, marginBottom: '0.5rem' }}>
        <strong>9. How sure are the limits, and have they moved?</strong> Here is where each one stands.
      </p>
      <ul style={{ ...paragraphStyle, marginTop: 0, paddingLeft: '1.25rem' }}>
        <li style={li}>
          <strong>The white dwarf limit.</strong> NASA’s and Chandra’s pages say “about 1.4 times the mass of the Sun”; this page uses 1.44. They are the same result at different precision: one derivation (Even and Tohline, 2009) gets 1.4355 with its own constants. This is our reading of the two figures.
        </li>
        <li style={li}>
          <strong>The neutron star limit has moved a great deal.</strong> Oppenheimer and Volkoff’s 1939 paper, for a gas of free neutrons, found that “for masses greater than 3/4 solar masses there are no static equilibrium solutions”. They did not know the forces between neutrons, which matter. Today the heaviest well-measured neutron star, PSR J0952−0607, is 2.35 ± 0.17 Suns (Romani and others, 2022: “the largest well-measured mass found to date”), and 2.35 ± 0.11 in a refit of December 2025. The 2022 paper says the largest mass a neutron star can have is above 2.19 Suns “at 1σ”, and the 2025 refit says above 2.27. Two studies of the 2017 neutron-star merger (GW170817) put it at about 2.16 to 2.17 Suns, with their own uncertainties. Our reading, not a source’s: the range is being squeezed from both sides, so “somewhere between about 2 and 3” on this page is a safe description, and the exact number is still being worked on.
        </li>
        <li style={li}>
          <strong>An object in the gap.</strong> The LIGO–Virgo–KAGRA paper on GW230529 reports a merger with an object of 2.5 to 4.5 Suns, “between the most massive neutron stars and the least massive black holes observed in the Galaxy”, and calls it “further evidence for compact objects existing within the purported lower mass gap”. This is the “not known” stretch of the ladder, met in nature.
        </li>
        <li style={li}>
          <strong>The limit.</strong> This page uses round values (2 and 3 Suns) for a range that is still being measured, and a core’s mass is not a star’s whole mass: NASA’s 8 and 20 Sun figures are for the whole star.
        </li>
      </ul>
      <p style={{ ...paragraphStyle, marginBottom: '0.5rem' }}>
        <strong>10. Is that the only way a black hole forms, and where next?</strong>
      </p>
      <ul style={{ ...paragraphStyle, marginTop: 0, paddingLeft: '1.25rem' }}>
        <li style={li}>
          <strong>Another end of the ladder.</strong> LIGO’s science summary of GW231123, the merger Black Holes 8 uses for its spins, says current theories suggest black holes “between approximately 60 and 130 solar masses should be rare or nonexistent”, a “forbidden” range thought to come from explosions “that either tear heavy stars apart (pair-instability supernovae) or eject a significant portion of their mass before collapse”. The merger’s black holes lie in or above that range, and the paper says this “suggests the formation of black holes from channels beyond standard stellar collapse”. This page’s model starts from a dead core of 3 Suns or more and does not model that.
        </li>
        <li style={li}>
          <strong>Black Holes 10</strong> asks how a black hole might end.
        </li>
        <li style={li}>
          <strong>Black Holes 11</strong> asks how a black hole that is fed gas can outshine a whole galaxy.
        </li>
      </ul>
    </>
  )
}

export function BlackHoleFormationTutor({ predictedSize, predictedThreshold, predictedLimit, matches, onExplained }: BlackHoleFormationTutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>('observe')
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
  const verdict = (right: boolean) => (right ? 'right' : 'off this time')
  const mark = (n: number, right: boolean) => `Your guess ${n}: ${verdict(right)}.`

  // Numbers for the explanation come from the experiment's own model, never typed in by hand.
  const light = whiteDwarfRadiusKm(0.6)
  const heavy = whiteDwarfRadiusKm(1.4)
  const lowNeutron = runBlackHoleFormationExperiment(1.6)
  const threeSuns = runBlackHoleFormationExperiment(3)
  const tenSuns = runBlackHoleFormationExperiment(10)
  // A neutron star of 1.4 Suns, as in Black Holes 1: its radius over the horizon radius of 1.4 Suns.
  const experimentOneRatio = NEUTRON_STAR_RADIUS_KM / runBlackHoleFormationExperiment(1.4).horizonRadiusKm

  return (
    <div
      style={{
        marginTop: '2rem',
        padding: '1.5rem',
        border: '1px solid #d9e8f5',
        borderRadius: '8px',
        backgroundColor: '#f0f7ff',
      }}
    >
      {/* Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1). Follows the tutor sequence in the specification: observe,
          compare with the predictions, one conceptual question, then the explanation. */}
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>
        Let's reflect on what you observed
      </h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={paragraphStyle}>
            {tutorStep === 'observe' &&
              'Look at the ladder and the size picture. Find the white YOUR GUESS marks. Try a few masses in Part 2. What changes in the pictures as the core gets heavier, and where does the ball stop?'}
            {tutorStep === 'compare' &&
              `Find your three white marks: guess 1 on the white dwarf graph, and guesses 2 and 3 on the ladder. You guessed that ${sizeClauses[predictedSize]}; that ${thresholdClauses[predictedThreshold]}; and that ${limitClauses[predictedLimit]}. Which of your white marks sit where the real curve or edge ended up, and which do not? What do you notice?`}
            {tutorStep === 'conceptual' && 'A heavier white dwarf is smaller, not bigger. Why might adding mass make it shrink?'}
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
          <p style={paragraphStyle}>
            <strong>1. A dead core has only one thing left to push outward.</strong> Once a star's fuel is gone, the push that
            came from the fuel is gone too. All that is left is a push that comes from squeezing particles together. Gravity
            pulls the core inward, and that push is all that can hold it up.
          </p>
          <p style={paragraphStyle}>
            <strong>2. Electrons cannot all be in the same state, so squeezing them makes them push back.</strong> This is
            stated here, not derived. The comparison from the introduction: seats in a theatre, one person per seat. A small
            crowd can sit in the best seats, at the front. A bigger crowd has to use seats farther back. For electrons, "farther
            back" means more energy and more motion, and so more push. The push is called degeneracy pressure. This is only a
            comparison, but it shows why squeezing the electrons more makes them push harder.
          </p>
          <p style={paragraphStyle}>
            <strong>3. A heavier white dwarf is smaller.</strong> More mass pulls harder, so the electrons have to be squeezed
            tighter, into less room, before their push is strong enough to match gravity. In the model, a white dwarf of 0.6 Suns
            has a radius of {fmtKm(light)}, and one of 1.4 Suns has {fmtKm(heavy)}. The same mass, squeezed harder, takes up less
            room. {mark(1, matches.size)} You guessed that {sizeClauses[predictedSize]}.
          </p>
          <p style={paragraphStyle}>
            <strong>4. Near {CHANDRASEKHAR_LIMIT_SOLAR_MASSES} Suns the electrons give out.</strong> As the core is squeezed
            tighter and tighter, the electrons are forced to move at close to the speed of light, and nothing can move faster
            than that (Relativity of Time and Motion, Experiment 5). So they cannot push back any harder, however tight the
            squeeze, and gravity wins. That is the Chandrasekhar limit, {CHANDRASEKHAR_LIMIT_SOLAR_MASSES} Suns, and the white
            dwarf's radius falls to zero there, as in the graph. This is stated here, not derived.
          </p>
          <p style={paragraphStyle}>
            <strong>5. Neutrons take over, and they have a limit too.</strong> Squeezed harder still, electrons and protons are
            pushed together into neutrons. Neutrons cannot all be in the same state either, so they push back in the same way,
            and they can hold up a much smaller, denser core: a neutron star, about {NEUTRON_STAR_RADIUS_KM} km in radius (about {2 * NEUTRON_STAR_RADIUS_KM} km across). But its
            push also gives out. Its largest mass is not known exactly, because the matter inside a neutron star is not fully
            understood: neutron stars of {PUBLISHED.heavyNeutronStarMasses[0]} and {PUBLISHED.heavyNeutronStarMasses[1]} Suns have been measured (NICER and Romani and others), and the theory says the limit is somewhere between about 2 and {SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES} (some newer studies point to the lower end). NASA’s page on neutron stars describes what happens as the core collapses: it is “crushing together every proton and electron into a neutron”, and NASA adds that a core of between about 1 and 3 solar masses can be stopped by neutrons. That is why
            the model shows a stretch between about {SURE_NEUTRON_STAR_TOP_SOLAR_MASSES} and {SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES} Suns as
            not known. {mark(3, matches.limit)} You guessed that {limitClauses[predictedLimit]}.
          </p>
          <p style={paragraphStyle}>
            <strong>6. Beyond that, nothing known holds the core up.</strong> It keeps shrinking until it is inside its own
            horizon, the boundary around a black hole of that mass, inside which nothing can get out, not even light. That is a black hole. The ratio of the held-up core's radius to its horizon radius shows how close a core
            gets to this: for a neutron star of 1.4 Suns, as in Black Holes 1, it is {fmt(experimentOneRatio)}; for one of 1.6
            Suns, {fmt(lowNeutron.radiusOverHorizon as number)}; and for one of {SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES} Suns, if it
            could exist, only {fmt(threeSuns.radiusOverHorizon as number)}. For a core of 10 Suns the horizon radius is{' '}
            {fmtKm(tenSuns.horizonRadiusKm)}, and nothing known stops it from getting smaller than that. (A form of matter that
            could hold up a heavier core has been suggested, but none has been seen, and this experiment does not model one.) {mark(2, matches.threshold)} You guessed that {thresholdClauses[predictedThreshold]}.
          </p>
          <p style={paragraphStyle}>
            <strong>7. What is settled, and what is not.</strong> The white dwarf's limit is well established. The neutron star's
            largest mass is a range, not a number. Which stars end up as black holes is not settled either: stars with at least
            about 20 to 25 times the Sun's mass at birth generally do, but the boundary is not sharp. This experiment does not
            model that. It starts from the dead core and asks only what can hold it up.
          </p>
          <p style={paragraphStyle}>
            <strong>8. The honest limits.</strong> This was a thought experiment about a core that has cooled, is not spinning
            and is at rest. A real core collapses in a fraction of a second, and the 10-second squeeze you watched was only a
            way of showing the result. The explosion that can follow a collapse, which stars end as which, and everything
            inside the horizon were not modeled. The limits were given, not derived, and the sizes are round or fitted numbers.
          </p>
          <BlackHoleFormationMoreSure />
          <BlackHoleFormationFieldGuide />
        </div>
      )}
    </div>
  )
}
