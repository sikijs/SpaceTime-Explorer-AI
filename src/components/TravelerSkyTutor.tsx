import { useState } from 'react'
import { everydayFrequencyFactorOf, DEFAULT_SOURCE_NM } from '../physics/dopplerShift'
import { everydayBrightnessFactorOf, outcomeOfFactor, runTravelerSky } from '../physics/travelerSky'
import type { TravelerSkyStar } from '../physics/travelerSky'
import { MoreOnTravelerSky } from './TravelerSkyMore'
import { TravelerSkyFieldGuide } from './TravelerSkyFieldGuide'

type Prediction = 'brighter' | 'same' | 'dimmer'
type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface TravelerSkyTutorProps {
  speed: number
  predictedAhead: Prediction
  predictedSideways: Prediction
  onExplained?: () => void
}

const predictionWords: Record<Prediction, string> = { brighter: 'brighter', same: 'the same brightness', dimmer: 'dimmer' }

const paragraphStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

// Two decimals, or three for a factor below 0.1 (so that 0.005 does not show as 0.01).
const number = (value: number) => (value >= 0.1 ? value.toFixed(2) : value.toFixed(3))


// Drawing T1: the two effects for the star straight ahead and the star straight behind. Every number comes from the physics module.
function TwoEffectsDrawing({ aheadFactor, behindFactor, aheadBrightness, behindBrightness, speed }: { aheadFactor: number; behindFactor: number; aheadBrightness: number; behindBrightness: number; speed: number }) {
  const rows = [
    { label: 'Star straight ahead', factor: aheadFactor, result: aheadBrightness, y: 60 },
    { label: 'Star straight behind', factor: behindFactor, result: behindBrightness, y: 150 },
  ]
  const width = (factor: number) => Math.max(8, Math.min(120, factor * 60))
  return (
    <div style={{ marginBottom: '1rem' }}>
      <svg
        viewBox="0 0 640 220"
        style={{ display: 'block', width: '100%', maxWidth: '640px', height: 'auto', border: '1px solid #ccc', borderRadius: '8px', backgroundColor: '#0b1020' }}
        role="img"
        aria-label={`Drawing T1. At ${speed}c, for the star straight ahead the photons arrive ${number(aheadFactor)} times as often and each carries ${number(aheadFactor)} times the energy, so the brightness factor is ${number(aheadBrightness)}. For the star straight behind the two numbers are ${number(behindFactor)} and the brightness factor is ${number(behindBrightness)}.`}
      >
        <text x="12" y="24" fill="#e2e8f0" fontSize="18" fontWeight="bold">Drawing T1: the two effects at {speed}c</text>
        {rows.map((row) => (
          <g key={row.label}>
            <text x="12" y={row.y - 14} fill="#e2e8f0" fontSize="15" fontWeight="bold">{row.label}</text>
            <text x="12" y={row.y + 12} fill="#94a3b8" fontSize="13">photons each second</text>
            <rect x="12" y={row.y + 18} width={width(row.factor)} height="14" fill="#38bdf8" />
            <text x={20 + width(row.factor)} y={row.y + 30} fill="#38bdf8" fontSize="14">×{number(row.factor)}</text>
            <text x="250" y={row.y + 12} fill="#94a3b8" fontSize="13">energy of each photon</text>
            <rect x="250" y={row.y + 18} width={width(row.factor)} height="14" fill="#c4b5fd" />
            <text x={258 + width(row.factor)} y={row.y + 30} fill="#c4b5fd" fontSize="14">×{number(row.factor)}</text>
            <text x="452" y={row.y + 28} fill="#e2e8f0" fontSize="20">=</text>
            <text x="476" y={row.y + 28} fill="#facc15" fontSize="16" fontWeight="bold">brightness ×{number(row.result)}</text>
          </g>
        ))}
        <text x="12" y="212" fill="#94a3b8" fontSize="12">Bar lengths are for comparison only (a longer bar is a larger number). The numbers are exact.</text>
      </svg>
    </div>
  )
}

// Draft wording for the owner's review (CLAUDE.md §28.1), from the specification's "AI Tutor Behavior": observe, compare with the
// predictions, one conceptual question, then the explanation after the learner has responded. The explanation begins by marking each
// prediction as matched or not matched (the owner's choice for Experiment 8, followed here), and nowhere earlier. Every number comes from
// the physics module (`runTravelerSky`, `everydayBrightnessFactorOf`, `everydayFrequencyFactorOf`), never typed in by hand (CLAUDE.md §9).
// No real-world example is used, because none has a source check (the specification's Decision 10).
export function TravelerSkyTutor({ speed, predictedAhead, predictedSideways, onExplained }: TravelerSkyTutorProps) {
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

  const two = (value: number) => value.toFixed(2)
  const one = (value: number) => value.toFixed(1)
  const sky = runTravelerSky(speed)
  const D = sky.timeDilationFactor
  const ahead: TravelerSkyStar = sky.stars[0]
  const sideways: TravelerSkyStar = sky.stars[6]
  const behind: TravelerSkyStar = sky.stars[12]
  // A factor above 1 is brighter than the lab sees the star, below 1 dimmer, and exactly 1 the same (decided in the physics module).
  const outcomeOf = (star: TravelerSkyStar): Prediction => outcomeOfFactor(star.brightnessFactor)
  const everydayFrequency = (labAngle: number) => everydayFrequencyFactorOf(labAngle, speed)
  const everydayBrightness = (labAngle: number) => everydayBrightnessFactorOf(labAngle, speed)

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
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let's reflect on what you observed</h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={paragraphStyle}>
            {tutorStep === 'observe' &&
              'Look at the traveler’s sky, the brightness bar with its three real marks and your white markers, and the tables. What do you notice about the glow and the numbers of the stars in the traveler’s sky, compared with the lab’s? Compare it with the colors.'}
            {tutorStep === 'compare' &&
              `You predicted that the star straight ahead would look ${predictionWords[predictedAhead]} and the sideways star ${predictionWords[predictedSideways]}: those are your two white markers above the bar. In this run, the straight-ahead star’s real mark is ×${number(ahead.brightnessFactor)} and the star we follow (the sideways one) is ×${number(sideways.brightnessFactor)}. Look at each white marker and the real mark of the same star. What do you notice?`}
            {tutorStep === 'conceptual' &&
              'The stars have not changed. So why would a star that is neither ahead nor behind look brighter? And why would the brightness change by more than the color did?'}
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
          {/* The predictions are marked here, in the explanation, and nowhere earlier, so the learner reasons first (CLAUDE.md §12). */}
          <p style={paragraphStyle}>
            <strong>Your predictions.</strong> Now that you have thought about it, here is how each one compared with the result.
            For the star straight ahead you predicted <em>{predictionWords[predictedAhead]}</em>, and the traveler measured a brightness factor of{' '}
            {number(ahead.brightnessFactor)}, which is <em>{predictionWords[outcomeOf(ahead)]}</em>. {predictedAhead === outcomeOf(ahead) ? 'Your prediction matched.' : 'Your prediction did not match.'}{' '}
            For the star the lab sees sideways you predicted <em>{predictionWords[predictedSideways]}</em>, and the factor was{' '}
            {number(sideways.brightnessFactor)}, which is <em>{predictionWords[outcomeOf(sideways)]}</em>. {predictedSideways === outcomeOf(sideways) ? 'Your prediction matched.' : 'Your prediction did not match.'}{' '}
            Either way, the parts below explain why.
          </p>
          <p style={paragraphStyle}>
            <strong>1. What the results show, in your own numbers.</strong> At {speed}c, the traveler measured the star straight ahead at{' '}
            {number(ahead.brightnessFactor)} times the lab’s brightness, the star we follow at {number(sideways.brightnessFactor)} times, and the star
            straight behind at {number(behind.brightnessFactor)} times. Of the 24 stars, {sky.brighterCount} were brighter than the lab measures
            and {sky.dimmerCount} were dimmer, and the brightness factor passed through 1 at {one(sky.travelerCrossingAngle ?? 0)}° from straight
            ahead in the traveler’s sky. The color shift factors of the same three stars were {two(ahead.factor)}, {two(sideways.factor)} and{' '}
            {two(behind.factor)}.
          </p>
          <p style={paragraphStyle}>
            <strong>2. An everyday example: rain.</strong> We kept this until now so that it would not hint at your predictions. Run into the rain and two things happen at once: more raindrops hit you each
            second, and each one hits harder. The rain has not changed. Run away from it and both go the other way: fewer drops, each
            weaker. Starlight does something like this. The two effects work together, so the change is bigger than either one alone. (The
            numbers for light are not the rain’s, but the idea of two effects at once is the same.)
          </p>
          <p style={paragraphStyle}>
            <strong>3. The two effects, with simple math.</strong> Light from a star reaches you as a stream of photons, tiny packets of
            light. If the traveler flies toward a star, the photons arrive more often by the factor f′ ÷ f, the same number as the color’s
            shift factor in Experiment 8. And each photon carries more energy by the same factor, because a bluer light’s photons carry
            more energy. The energy that arrives each second is the number of photons times the energy of each, so it changes by that
            factor twice. At {speed}c, for the star straight ahead, f′ ÷ f = {two(ahead.factor)}: {two(ahead.factor)} times as often, and{' '}
            {two(ahead.factor)} times the energy each, so {two(ahead.factor)} × {two(ahead.factor)} = {number(ahead.brightnessFactor)} times the energy each
            second. For the star straight behind, f′ ÷ f = {two(behind.factor)}, so {two(behind.factor)} × {two(behind.factor)} ={' '}
            {number(behind.brightnessFactor)}.
          </p>
          <TwoEffectsDrawing aheadFactor={ahead.factor} behindFactor={behind.factor} aheadBrightness={ahead.brightnessFactor} behindBrightness={behind.brightnessFactor} speed={speed} />
          <p style={paragraphStyle}>
            <strong>4. Why the sideways star is brighter: time dilation, twice.</strong> This star is the puzzling one. The traveler is not flying toward it or away from it, so you
            might expect nothing to change. Here is why something does, in four steps.
          </p>
          <p style={paragraphStyle}>
            <strong>Step A: what everyday thinking says.</strong> The two effects in item 3 come from moving toward or away from a star: flying toward it makes photons arrive more often
            and hit harder, and flying away does the opposite. The everyday rule for each effect is (1 + β cos θ), where cos θ is about how much of your motion points toward the star. For
            a star the lab sees exactly sideways, cos 90° = 0, so the rule gives {two(everydayFrequency(90))} for each effect. The everyday brightness factor is{' '}
            {two(everydayFrequency(90))} × {two(everydayFrequency(90))} = {two(everydayBrightness(90))}, which means no change. A traveler who is only crossing sideways in front of the
            starlight is neither running into it nor running away from it.
          </p>
          <p style={paragraphStyle}>
            <strong>Step B: what is left over, the traveler’s slow clock.</strong> In Experiment 3 you saw that a moving clock runs slow. The traveler’s clock runs slow by the factor D, and at{' '}
            {speed}c, D = {two(D)}. Here is where that number comes from, as in Experiment 3: D = √(1 − β²), where β is the speed as a fraction of the speed of light. At {speed}c,
            β = {speed}, so β² = {speed} × {speed} = {number(speed * speed)}, then 1 − {number(speed * speed)} = {number(1 - speed * speed)}, and D = √{number(1 - speed * speed)} = {two(D)}. That means that when the lab’s clock shows 1 second, the traveler’s clock shows only {two(D)} seconds. Turned around, one second on the traveler’s clock
            takes {two(1 / D)} seconds on the lab’s clock. Everything the traveler counts is counted “per second of the traveler’s own clock”, so the traveler counts over a longer stretch of
            the lab’s time than the lab does.
          </p>
          <p style={paragraphStyle}>
            <strong>An everyday comparison for Step B.</strong> Suppose a tap drips steadily, once every real second, and you time it with a watch that runs slow, so that one “watch second”
            takes {two(1 / D)} real seconds. Per watch second you count {two(1 / D)} drips, even though the tap has not changed. The drips did not speed up; your clock slowed down. The traveler’s slow
            clock does the same to everything it counts.
          </p>
          <p style={paragraphStyle}>
            <strong>Step C: the slow clock acts on both effects.</strong> It raises each of the two effects, not just one.
          </p>
          <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
            <li>
              <strong>How often photons arrive.</strong> Counted per second of the traveler’s clock, more photons arrive, by the factor 1 ÷ D = {two(1 / D)}.
            </li>
            <li>
              <strong>The energy of each photon.</strong> A photon’s energy goes with the frequency of its light (as in the introduction, energy = h × frequency), and frequency is a
              count of wave crests per second. Counted per second of the traveler’s clock, the traveler gets {two(1 / D)} times as many crests, so the traveler measures the light’s frequency,
              and so each photon’s energy, at {two(1 / D)} times the lab’s value. This is the same number as the color’s shift factor for this star in Experiment 8: the sideways star is
              bluer, by {two(1 / D)}.
            </li>
          </ul>
          <p style={paragraphStyle}>
            <strong>Step D: put them together, with made-up numbers.</strong> Suppose the lab’s sensor receives 100 photons each second, each with 1 unit of energy, so the lab measures 100
            units of energy each second.
          </p>
          <ul style={{ ...paragraphStyle, paddingLeft: '1.25rem' }}>
            <li>
              <strong>Photons per second.</strong> Counted per second of the traveler’s clock, 100 × {two(1 / D)} = {Math.round(100 / D)} photons arrive.
            </li>
            <li>
              <strong>Energy of each photon.</strong> 1 × {two(1 / D)} = {two(1 / D)} units.
            </li>
            <li>
              <strong>Energy each second.</strong> {Math.round(100 / D)} × {two(1 / D)} = {number(100 * sideways.brightnessFactor)} units, which is {number(sideways.brightnessFactor)} times the lab’s 100 units.
              This is the brightness factor in the table: (1 ÷ {two(D)}) × (1 ÷ {two(D)}) = {two(1 / D)} × {two(1 / D)} = {number(sideways.brightnessFactor)}.
            </li>
          </ul>
          <p style={paragraphStyle}>
            <strong>What this tells us.</strong> The star the lab sees sideways looks brighter to the traveler only because of the slow clock, and the slow clock affects the count of photons
            and the energy of each one, so its effect is applied twice. The color of this star was changed once, by {two(1 / D)}. Its brightness is changed by that number twice over, which is{' '}
            {number(sideways.brightnessFactor)}. This is also why, for this star, a traveler who is not moving toward or away from it still sees it change: time dilation (Experiment 3)
            reaches into what the traveler sees.
          </p>
          <p style={paragraphStyle}>
            <strong>5. The worked formula.</strong> B′ ÷ B = (f′ ÷ f)² = ((1 + β cos θ) ÷ D)². For the star the lab sees sideways, cos 90° =
            0, so B′ ÷ B = (1 ÷ {two(D)})² = {number(sideways.brightnessFactor)}. (This is the same change of a ray’s energy that gave the angle in
            Experiment 7 and the color in Experiment 8, and light’s energy is proportional to its frequency.)
          </p>
          <p style={paragraphStyle}>
            <strong>6. Direction, color and brightness are one calculation.</strong> The same change of a ray’s energy gave the direction
            (Experiment 7), the color (Experiment 8) and now the brightness. Because the brightness factor is the square of the color’s
            factor, a star is brighter exactly when it is bluer and dimmer exactly when it is redder. The line where blue turns to red is
            also where brighter turns to dimmer: the dashed yellow line in the picture, at {one(sky.travelerCrossingAngle ?? 0)}° from straight
            ahead in the traveler’s sky.
          </p>
          <p style={paragraphStyle}>
            <strong>7. What was shown, and what was not.</strong> You saw single points of one pure {DEFAULT_SOURCE_NM} nm color, on a flat
            slice of the sky. Brightness meant what an instrument facing the star measures, not what an eye reports (an eye cannot see the
            ultraviolet and infrared light that many of these stars have shifted into). You did not see the glow of the whole sky or the
            brightness of anything with a size, which change differently. The stars themselves have not changed. Neither the lab’s sky nor
            the traveler’s is the real sky: each observer measures the light that reaches them.
          </p>
          <MoreOnTravelerSky />
          <TravelerSkyFieldGuide />
        </div>
      )}
    </div>
  )
}
