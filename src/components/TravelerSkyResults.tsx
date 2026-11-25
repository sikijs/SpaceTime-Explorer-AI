import type { CSSProperties } from 'react'
import { DEFAULT_SOURCE_NM } from '../physics/dopplerShift'
import { checkUpRows, runTravelerSky } from '../physics/travelerSky'
import type { BrightnessGuess } from '../physics/travelerSky'
import { formatFactor, formatNm } from './TravelerSkyPictures'

// The Results of Experiment 9, with the reading guide (CLAUDE.md §14), rebuilt in the audit of 2026-11-24 from
// docs/audit/spacetime-geometry/09-draft-wording.md, section 5 (approved by the owner on 2026-11-24, §28.1). Every number comes from the physics module
// (`runTravelerSky`, `checkUpRows`). The learner's guesses are shown beside the results as guesses only: never "matched" or "right" (the tutor does that).

const RESULT_LAB_ANGLES = [0, 30, 60, 90, 120, 150, 180]
const RANGE_LABEL = { ultraviolet: 'ultraviolet (UV)', visible: 'visible', infrared: 'infrared (IR)' } as const
const GUESS_WORDS: Record<BrightnessGuess, string> = { brighter: 'brighter', same: 'the same brightness', dimmer: 'dimmer' }

const text: CSSProperties = { fontSize: '0.875rem', color: 'var(--text-muted)' }
const cell: CSSProperties = { padding: '0.3rem 1rem 0.3rem 0' }
const tableStyle: CSSProperties = { fontSize: '0.875rem', borderCollapse: 'collapse', marginBottom: '1rem' }

function GuessTag({ guess }: { guess: BrightnessGuess }) {
  return (
    <span
      style={{
        marginLeft: '0.5rem',
        padding: '0.05rem 0.4rem',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        color: '#0b1020',
        backgroundColor: '#ffffff',
        border: '2px solid #0b1020',
        borderRadius: '4px',
        whiteSpace: 'nowrap',
      }}
    >
      your guess: {GUESS_WORDS[guess]}
    </span>
  )
}

interface TravelerSkyResultsProps {
  speed: number
  predictedAhead: BrightnessGuess
  predictedSideways: BrightnessGuess
}

export function TravelerSkyResults({ speed, predictedAhead, predictedSideways }: TravelerSkyResultsProps) {
  const sky = runTravelerSky(speed)
  const rows = checkUpRows(speed)
  const ahead = sky.stars[0]
  const sideways = sky.stars[6]
  const behind = sky.stars[12]
  return (
    <div>
      <p style={{ ...text, marginTop: 0 }}>
        <strong>What you ran.</strong> A traveler flew through the middle of the ring of 24 stars at {speed}c. Every star sends out the same {DEFAULT_SOURCE_NM} nm light with the same brightness for
        the lab, and the traveler measured each star’s direction, color and brightness.
      </p>
      <p style={text}>
        <strong>Your guesses, shown again.</strong> The star straight ahead: {GUESS_WORDS[predictedAhead]}. The star the lab sees sideways: {GUESS_WORDS[predictedSideways]}. They are tagged in white on
        the table’s rows below, and drawn above the brightness bar in Part 1. The guesses never changed the tables or the pictures. The tutor, in Part 4, compares them with the result.
      </p>

      <p style={{ ...text, marginBottom: '0.25rem' }}>
        <strong>Check-up: this page against Einstein’s published formula.</strong> Einstein’s 1905 paper (section 7) gives how the strength of a light wave, A′² ÷ A², changes for an observer who
        is moving, and section 8 treats A′²/8π as the energy of the light per unit of volume. For light from a far-away star, we take the energy flowing onto a surface facing the star to be
        proportional to that energy per volume. (That step is this page’s reading of the paper, which does not use the word “brightness”.) So the brightness factor should equal A′² ÷ A². The
        page worked out the two numbers by different routes: the paper’s from the wave’s strength, the page’s from counting photons.
      </p>
      <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <table style={tableStyle}>
          <thead>
            <tr>
              {['Star', 'What we would expect (Einstein 1905, §7: A′² ÷ A²)', 'What this page found (B′ ÷ B)', 'Reading'].map((h) => (
                <th key={h} style={{ textAlign: 'left', ...cell }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.labAngle}>
                <td style={cell}>{row.star}</td>
                <td style={cell}>{formatFactor(row.expected)}</td>
                <td style={cell}>{formatFactor(row.found)}</td>
                <td style={cell}>{row.reading}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ ...text, marginBottom: '1.5rem' }}>
        <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>What this table tells us</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <strong>What it is:</strong> the page’s brightness factor beside the number you get from the wave’s strength in Einstein’s published formula, for three stars: straight ahead, the one the
            lab sees sideways, and straight behind.
          </li>
          <li>
            <strong>What it means:</strong> at {speed}c the two agree: {formatFactor(rows[0].expected)} and {formatFactor(rows[0].found)} straight ahead, {formatFactor(rows[1].expected)} and{' '}
            {formatFactor(rows[1].found)} sideways, {formatFactor(rows[2].expected)} and {formatFactor(rows[2].found)} straight behind. They come from different routes: one tracks the strength of a
            light wave, the other counts photons (more often, and more energy each).
          </li>
          <li>
            <strong>Why it matters:</strong> it shows that the page’s number is not an invention of the page: a published formula gives the same number. How sure the check is: both routes use the same
            relativity, so it shows that the page’s counting argument and the paper’s wave argument agree, not that a telescope has measured it. And the step from “strength of the wave” to
            “brightness” is this page’s reading, not a line of the paper.
          </li>
        </ul>
      </div>

      <p style={{ ...text, marginBottom: '0.25rem' }}>
        <strong>The seven stars.</strong> Seven stars from the upper half of the ring, by the angle the lab sees them at. “Color shift factor” is the frequency the traveler measures divided by the
        frequency the lab measures for the same light, and the wavelength and range follow from it (the lab measures {DEFAULT_SOURCE_NM} nm for every star). “Brightness factor” is the brightness the
        traveler measures divided by the brightness the lab measures for the same star.
      </p>
      <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <table style={tableStyle}>
          <thead>
            <tr>
              {['Lab’s angle θ', 'Traveler’s angle θ′', 'Color shift factor f′ ÷ f', 'Wavelength', 'Range', 'Brightness factor B′ ÷ B'].map((h) => (
                <th key={h} style={{ textAlign: 'left', ...cell }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RESULT_LAB_ANGLES.map((labAngle) => {
              const star = sky.stars[labAngle / 15]
              return (
                <tr key={labAngle}>
                  <td style={cell}>
                    {labAngle}°{labAngle === 0 && <GuessTag guess={predictedAhead} />}
                    {labAngle === 90 && <GuessTag guess={predictedSideways} />}
                  </td>
                  <td style={cell}>{star.travelerAngle.toFixed(1)}°</td>
                  <td style={cell}>{star.factor.toFixed(2)}</td>
                  <td style={cell}>{formatNm(star.wavelengthNm)} nm</td>
                  <td style={cell}>{RANGE_LABEL[star.range]}</td>
                  <td style={cell}>{formatFactor(star.brightnessFactor)}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <div style={{ ...text, marginBottom: '1rem' }}>
        <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>What this table tells us</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <strong>What it is:</strong> seven stars from the upper half of the ring, with the angle each is seen at by the lab and by the traveler, the color shift factor, the wavelength and range
            of the light the traveler measures, and the brightness factor.
          </li>
          <li>
            <strong>What it means, with real numbers:</strong> at {speed}c the brightness factor falls steadily from {formatFactor(ahead.brightnessFactor)} for the star straight ahead to{' '}
            {formatFactor(behind.brightnessFactor)} for the star straight behind. On every row it is the color shift factor multiplied by itself: for the star the lab sees sideways,{' '}
            {sideways.factor.toFixed(2)} × {sideways.factor.toFixed(2)} = {formatFactor(sideways.brightnessFactor)}. Both factors are exactly 1 at {sky.travelerCrossingAngle?.toFixed(1)}° in the
            traveler’s sky.
          </li>
          <li>
            <strong>Why it matters:</strong> it is the traveler’s whole sky in one table. Look for the rows where the color and the brightness factors pass 1: it is the same place for both.
          </li>
        </ul>
      </div>
      <ul style={{ ...text, margin: 0, paddingLeft: '1.25rem' }}>
        <li>
          <strong>The counts.</strong> Of the 24 stars, {sky.brighterCount} have a brightness factor above 1 (brighter than the lab measures) and {sky.dimmerCount} have one below 1 (dimmer). Of the same
          24 stars, {sky.towardBlueCount} have a color shift factor above 1 and {sky.towardRedCount} have one below 1.
        </li>
        <li>
          <strong>Where both factors are exactly 1.</strong> In the traveler’s sky, at {sky.travelerCrossingAngle?.toFixed(1)}° from straight ahead (the dashed yellow line in the picture). In the lab’s
          sky, the same stars are at {sky.labCrossingAngle?.toFixed(1)}°.
        </li>
        <li>
          <strong>The number D.</strong> At {speed}c, D = √(1 − {speed}²) = {sky.timeDilationFactor.toFixed(3)}, the same factor that the moving clock of Experiment 3 used.
        </li>
      </ul>
    </div>
  )
}
