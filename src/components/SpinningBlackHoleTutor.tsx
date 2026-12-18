import { SpinningBlackHoleFieldGuide } from './SpinningBlackHoleFieldGuide'
import { useState } from 'react'
import { BLACK_HOLE_PRESETS, PART_ONE_PRESET_ID, PART_ONE_SPIN, energyReleasedSteps, runSpinningBlackHoleExperiment } from '../physics/spinningBlackHoleExperiment'
import type { EdgeAnswer as EdgeChoice, EnergyAnswer as EnergyChoice, HorizonAnswer as HorizonChoice } from '../physics/spinningBlackHoleExperiment'
type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface SpinningBlackHoleTutorProps {
  predictedWith: EdgeChoice
  predictedAgainst: EdgeChoice
  predictedHorizon: HorizonChoice
  predictedEnergy: EnergyChoice
  // Whether each prediction matched the model at Part 1's spin, worked out in the physics module (`markGuesses`). The tutor is where the guesses are marked.
  matches: { with: boolean; against: boolean; horizon: boolean; energy: boolean }
  onExplained?: () => void
}

const edgeClauses: Record<EdgeChoice, string> = {
  closer: 'it would be closer to the black hole',
  same: 'it would be in the same place',
  farther: 'it would be farther from the black hole',
}

const horizonClauses: Record<HorizonChoice, string> = {
  bigger: 'get bigger',
  same: 'stay the same size',
  smaller: 'get smaller',
}

const energyClauses: Record<EnergyChoice, string> = {
  with: 'the probe circling with the spin would give up more energy',
  against: 'the probe circling against the spin would give up more energy',
  same: 'the two probes would give up the same energy',
}

// Three significant figures, with no trailing zeros ("1.16", "34.2", "0.718").
function fmt(value: number): string {
  return String(Number(value.toPrecision(3)))
}

const fmt2 = (value: number) => value.toFixed(2)
const pct = (fraction: number) => `${(fraction * 100).toFixed(1)}%`

const KM_PER_AU = 149_597_870.7
function fmtDistance(km: number): string {
  if (km >= 7.5e6) return `${fmt(km / KM_PER_AU)} AU`
  return `${fmt(km)} km`
}

// The two spins the explanation uses: Part 1's spin (the specification's reference case), and the fast one for the horizon.
const REFERENCE_SPIN = PART_ONE_SPIN
const FAST_SPIN = 0.99

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

// Points 9 and 10 of the explanation (added detail, 2026-12-01): how real spins are found and how sure they are, and where the chapter goes next.
// Exported so that it can be checked without clicking through the tutor.
export function SpinningBlackHoleRealSpins() {
  const li = { marginBottom: '0.5rem' } as const
  return (
    <>
      <p style={{ ...paragraphStyle, marginBottom: '0.5rem' }}>
        <strong>9. How are the spins of real black holes found, and how sure are they?</strong> There are three main ways, and then a word on how sure each is.
      </p>
      <ul style={{ ...paragraphStyle, marginTop: 0, paddingLeft: '1.25rem' }}>
        <li style={li}>
          <strong>From X-rays near the disk.</strong> NASA’s NuSTAR page says Einstein’s theory “predicts the faster a black hole spins, the closer the accretion disk lies to the black hole”, and that astronomers look for the warping this causes in the light of iron atoms circling in the disk. This is the idea of this page’s last safe orbit moving inward. The XRISM page of Japan’s space agency (28 January 2026), about the black hole in the galaxy MCG–6-30-15, says it plainly: for a non-rotating black hole “the accretion disk cannot extend inward beyond three times the radius of the event horizon”, while for a rapidly rotating one “the disk can extend much closer”. It gives no spin value, only that the black hole “may be rapidly rotating”.
        </li>
        <li style={li}>
          <strong>From the ripples of a merger.</strong> Reynolds’ 2020 review says most black holes before a merger are found to be slowly spinning, with a notable exception; GW231123, in the real-black-holes block above, is a merger with both black holes spinning fast.
        </li>
        <li style={li}>
          <strong>From pictures.</strong> The Event Horizon Telescope’s paper on Sagittarius A* says its comparisons “disfavor” “non-spinning black holes and those with retrograde accretion disks”, and gives no spin value. The review says the M87* image alone does not constrain the spin strongly, with agreement possible for {'−0.94 < a < +0.94'} (a 2020 statement, before the later EHT papers; the 2025 EHT release gives no spin for M87*).
        </li>
        <li style={li}>
          <strong>How sure.</strong> The review says spins are quoted with 90 percent ranges and many are lower limits, that the thickness of the disk could shift an X-ray result by about 0.1, and that rapidly spinning black holes are over-represented in any sample limited by brightness (our paraphrase of its cautions). So a measured spin is a range, with assumptions, as in the examples above.
        </li>
        <li style={li}>
          <strong>This page’s own formulas.</strong> The horizon and the last safe orbit are the ones printed in the review, which cites Bardeen, Press and Teukolsky (1972): the last safe orbit is 6 gravitational radii with no spin, 1 with spin 1 going with the spin, and 9 going against it, and the energy released is about 5.7 percent of the rest-mass energy with no spin and about 42 percent at spin 1. Our check: this page’s values at spins 0, 0.5, 0.9 and 0.99 agree with the review’s formula.
        </li>
        <li style={li}>
          <strong>The limit.</strong> This page calculates for one idealized black hole, a measured spin of a real one is a result with its own assumptions, and the pages used here give no measured spin for M87* or Sagittarius A*.
        </li>
      </ul>
      <p style={paragraphStyle}>
        <strong>10. Where this goes next.</strong> Black Holes 9 asks where a black hole comes from; Reynolds’ review calls a black hole’s spin “a window into the processes by which a black hole was born and grew”. Black Holes 11 asks why quasars outshine galaxies, which depends on the energy that falling matter gives up (point 6 here).
      </p>
      <SpinningBlackHoleFieldGuide />
    </>
  )
}

export function SpinningBlackHoleTutor({ predictedWith, predictedAgainst, predictedHorizon, predictedEnergy, matches, onExplained }: SpinningBlackHoleTutorProps) {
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

  // Numbers for the explanation come from the experiment's own model, for a spin of 0.9 (REFERENCE_SPIN, the specification's reference
  // case), never typed in by hand.
  const reference = runSpinningBlackHoleExperiment(PART_ONE_PRESET_ID, REFERENCE_SPIN)
  const fast = runSpinningBlackHoleExperiment(PART_ONE_PRESET_ID, FAST_SPIN)
  const withSteps = energyReleasedSteps(REFERENCE_SPIN, 'with')
  const againstSteps = energyReleasedSteps(REFERENCE_SPIN, 'against')
  const noSpinSteps = energyReleasedSteps(0, 'with')
  const holes = BLACK_HOLE_PRESETS.map((p) => runSpinningBlackHoleExperiment(p.id, REFERENCE_SPIN))
  const label = (h: (typeof holes)[number]) => h.preset.label.replace(/^A /, 'a ')
  const verdict = (right: boolean) => (right ? 'right' : 'off this time')
  const mark = (n: number, right: boolean) => `Your guess ${n}: ${verdict(right)}.`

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
          compare with the predictions, one conceptual question, then the explanation. "Frame dragging" and the honey
          comparison appear only in the explanation (§12, §15; Decision 5 and success criterion 7). */}
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>
        Let's reflect on what you observed
      </h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={paragraphStyle}>
            {tutorStep === 'observe' &&
              'Look at the map and the graph. Find the white YOUR GUESS marks. What happens to the green ring and the rose ring as the black hole spins up? Which way does each move? Now try a different spin in Part 2 and compare.'}
            {tutorStep === 'compare' &&
              `Find your four white marks: guesses 1, 2 and 3 on the map and the graph, and guess 4 on the energy picture. You guessed that, circling with the spin, ${edgeClauses[predictedWith]}; that, circling against the spin, ${edgeClauses[predictedAgainst]}; that the horizon would ${horizonClauses[predictedHorizon]}; and that ${energyClauses[predictedEnergy]}. Which of your white marks sit where the real ring, line or bar ended up, and which do not? What do you notice?`}
            {tutorStep === 'conceptual' &&
              `At a spin of ${REFERENCE_SPIN}, a probe circling with the spin has its last safe orbit at ${fmt2(reference.lastSafeWith)} reference radii, closer in than the ${fmt(reference.noSpinLastSafe)} of Black Holes 3. A probe circling against the spin has it at ${fmt2(reference.lastSafeAgainst)}, farther out. It is the same black hole with the same mass. Why might the direction of the probe's circling matter?`}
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
            <strong>1. A black hole can spin, and one number describes how much.</strong> The spin runs from 0 (not
            spinning, the black holes of Black Holes 1 to 7) up to just under 1, the most spin a black hole of that mass can
            have. A spin of {REFERENCE_SPIN} is {Math.round(REFERENCE_SPIN * 100)}% of that limit. It cannot be seen turning, because a black hole has no
            surface. It shows up in the gravity around it.
          </p>
          <p style={paragraphStyle}>
            <strong>2. The space around a spinning black hole is dragged around with it.</strong> This effect has a name:{' '}
            <strong>frame dragging</strong>. It is stated here, not derived. A comparison from daily life: turn a spoon in a
            jar of honey. The honey close to the spoon swirls around with it, and the honey farther away swirls more slowly.
            In the same way, the space close to a spinning black hole is carried around in the direction of the spin, and
            the carrying is stronger the closer you are. This is only a comparison. Space is not honey, and nothing rubs: the
            point is only the swirl. The honey picture is not ours: NASA’s Gravity Probe B page puts it this way: “as a celestial body spins on its axis, it drags local spacetime around with it, much like a spinning ball in bowl of molasses would drag around some of the molasses as it spins.”
          </p>
          <p style={paragraphStyle}>
            <strong>3. Why the direction matters.</strong> Think of a ball rolled around in the swirling honey. If it goes
            the same way as the swirl, the honey carries it along. If it goes the other way, it has to push against the
            honey. A probe circling with the spin is helped by the dragging, and it can keep a circular orbit closer in. A
            probe circling against the spin has to fight it, and needs more room. This is a picture of what the formulas
            say, not a derivation of them.
          </p>
          <p style={paragraphStyle}>
            <strong>4. The numbers.</strong> With no spin, the last safe orbit is at {fmt(reference.noSpinLastSafe)} reference radii (Black Holes 3). At a
            spin of {REFERENCE_SPIN}, a probe circling with the spin has it at {fmt2(reference.lastSafeWith)}, and a probe circling
            against the spin has it at {fmt2(reference.lastSafeAgainst)}. For the 10-Sun black hole, where one reference
            radius is about {fmt(reference.referenceRadiusKm)} km, that is about{' '}
            {Math.round(reference.lastSafeWith * reference.referenceRadiusKm)} km and about{' '}
            {Math.round(reference.lastSafeAgainst * reference.referenceRadiusKm)} km from the center. The second is{' '}
            {fmt(reference.lastSafeAgainst / reference.lastSafeWith)} times the first, for the same black hole with the same
            mass. {mark(1, matches.with)} You guessed that, circling with the spin, {edgeClauses[predictedWith]}. {mark(2, matches.against)} You guessed that, circling against
            the spin, {edgeClauses[predictedAgainst]}.
          </p>
          <p style={paragraphStyle}>
            <strong>5. The horizon gets smaller as the spin grows.</strong> At a spin of {REFERENCE_SPIN} it is {fmt2(reference.horizon)}{' '}
            reference radii instead of 1, and at {FAST_SPIN} it is {fmt2(fast.horizon)}. The black hole's mass did not change.
            The formulas give a smaller horizon for the same mass when it spins. At {FAST_SPIN}, the last safe orbit for a
            probe circling with the spin is at {fmt2(fast.lastSafeWith)}, which is closer in than 1, the horizon of a black
            hole that does not spin. That is not a contradiction: this black hole's horizon is smaller, at{' '}
            {fmt2(fast.horizon)}, and the last safe orbit stays outside it at every spin. {mark(3, matches.horizon)} You guessed that the horizon would{' '}
            {horizonClauses[predictedHorizon]}.
          </p>
          <p style={paragraphStyle}>
            <strong>6. Closer in means more energy given up.</strong> A probe that slowly spirals down to its last safe orbit
            gives up {pct(noSpinSteps.released)} of its rest-mass energy with no spin. At a spin of {REFERENCE_SPIN} it gives up{' '}
            {pct(withSteps.released)} circling with the spin, which is {fmt(withSteps.released / noSpinSteps.released)} times
            as much, and {pct(againstSteps.released)} circling against it. Like a ball that rolls farther down a hill, a probe
            that gets closer in has gone farther down gravity's hill, so it has given up more. (This is for a gradual descent.
            Where the energy goes is not modeled.) {mark(4, matches.energy)} You guessed that {energyClauses[predictedEnergy]}.
          </p>
          <p style={paragraphStyle}>
            <strong>7. It does not depend on the black hole's mass.</strong> In reference radii, the last safe orbit with the
            spin is {fmt2(reference.lastSafeWith)} for {label(holes[0])}, {label(holes[1])} and {label(holes[2])} alike. Only
            the distance in kilometers differs: {fmtDistance(holes[0].lastSafeWith * holes[0].referenceRadiusKm)},{' '}
            {fmtDistance(holes[1].lastSafeWith * holes[1].referenceRadiusKm)} and{' '}
            {fmtDistance(holes[2].lastSafeWith * holes[2].referenceRadiusKm)}.
          </p>
          <p style={paragraphStyle}>
            <strong>8. The honest limits.</strong> This was a thought experiment about a small probe circling in the flat
            sheet through the black hole's equator. It placed the horizon and the last safe orbits with given formulas. It
            did not follow a probe's path, and it did not cover tilted orbits. It did not model the ergosphere. NASA describes it as a flattened region around a spinning
            black hole where “the black hole’s rotation drags space-time along with it”, so that everything there is forced to move the same way, and says that “the faster
            the black hole spins, the larger its ergosphere becomes”. Astronomers estimate the spins of real
            black holes, and how they do that is not covered here. The equations were given, not derived, and are for a
            spinning black hole with no electric charge. The spin stayed below 1. Nothing inside the horizon was modeled.
          </p>
          <SpinningBlackHoleRealSpins />
        </div>
      )}
    </div>
  )
}
