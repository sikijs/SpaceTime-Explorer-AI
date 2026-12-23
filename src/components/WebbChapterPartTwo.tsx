import { COLOUR_JUMPS, COLOUR_SLIDER_NM, HUBBLE_RANGE, landing, REDSHIFT_JUMPS, REDSHIFT_SLIDER, WEBB_PART_TWO_DEFAULTS, WEBB_RANGE } from '../physics/webbChapter'
import { DrawingLanding, drawingLandingCaption, DrawingWaves, drawingWavesCaption, kindOfLight } from './WebbChapterDrawings'
import { micrometreText } from './WebbChapterPictures'

// Our Eyes in Space, Chapter 6 (Webb), Part 2: "Now try it yourself" (pink). Two controls, each with its drawing: a galaxy's redshift and a colour (Drawing A, where the colour lands, and Drawing B, the same stretch as waves).
// The settings are the learner's own trial values: they change the two drawings and nothing else, and the guesses change neither (CLAUDE.md §14). The page that holds Part 2 keeps the state, so that Table 3 in
// Part 3 (build step 5) can follow it; Start over puts it back. Wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Every number comes from the physics module (CLAUDE.md §9).

const small = { fontSize: '0.875rem', color: 'var(--text-muted)' } as const
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const

/** The learner's two trial settings: the redshift, and the colour as a log10 of its wavelength in nanometres, with the id of the jump button that set each (or null for a slider position). */
export interface TrialState {
  z: number
  zJump: string | null
  colourLog: number
  colourJump: string | null
}

export const TRIAL_START: TrialState = {
  z: WEBB_PART_TWO_DEFAULTS.z,
  zJump: 'momz14',
  colourLog: Math.log10(WEBB_PART_TWO_DEFAULTS.emittedNm),
  colourJump: 'green',
}

const sig = (x: number, digits = 4) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })

export function WebbChapterPartTwo({ trial = TRIAL_START, onTrial = () => {} }: { trial?: TrialState; onTrial?: (update: (previous: TrialState) => TrialState) => void }) {
  const { z, zJump, colourLog, colourJump } = trial
  // Each control changes both of its fields in one update, made from the latest state, so that no two quick clicks can undo each other.
  const setZ = (value: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, z: value, zJump: jumpId }))
  const setColour = (log: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, colourLog: log, colourJump: jumpId }))
  // A jump button gives its exact wavelength; a slider position is rounded to 4 figures, so that no float noise (121.59999999999995) reaches the page.
  const jumped = COLOUR_JUMPS.find((j) => j.id === colourJump)
  const emittedNm = jumped ? jumped.nm : Number(Math.pow(10, colourLog).toPrecision(4))
  const l = landing(emittedNm, z)
  const where = l.instruments.length === 0 ? 'under none of the four instruments’ bars' : `under the bar for ${l.instruments.map((i) => i.name).join(', ')}`

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }} data-testid="webb-part-two">
      <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>What we are about to do.</strong> In the pictures above the galaxy was MoM-z14, and the colours were green and ultraviolet. Here you can try other numbers. You choose a galaxy’s redshift, which says how much its light is stretched, and a colour of light, and two drawings then change for your choices:
      </p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', ...small }}>
        <li>
          <strong>Drawing A,</strong> which shows where your colour starts and where it lands on the line of wavelengths, against the ranges that NASA states for Hubble and Webb.
        </li>
        <li>
          <strong>Drawing B,</strong> which shows the same stretch as waves: the wave as it left and as it arrives, to one scale.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>Your guesses do not change the drawings or any table, but these settings do.</strong> The real pictures above do not change, and neither do Tables 1 and 2 in Part 3. Table 3 in Part 3 follows these settings, and while every setting is on its starting value it says “the same”, so change a setting to see it move. These are your own trial values: they do not say that any real galaxy is like this.
      </p>

      <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
        <label htmlFor="webb-z-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Galaxy’s redshift: {z.toFixed(2)}
        </label>
        <input
          id="webb-z-slider"
          type="range"
          min={REDSHIFT_SLIDER.min}
          max={REDSHIFT_SLIDER.max}
          step={0.01}
          value={z}
          onChange={(event) => {
            setZ(Number(event.target.value), null)
          }}
          aria-label="Galaxy's redshift, from 0 to 15"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0 (no stretch)</span>
          <span>15 (a little beyond the record)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to a value that the pages give:</div>
      <div style={{ marginBottom: '1rem' }}>
        {REDSHIFT_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setZ(j.z, j.id)
            }}
            className={`toggle-button${zJump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({j.z})
          </button>
        ))}
      </div>

      <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
        <label htmlFor="webb-colour-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Colour of light: {sig(emittedNm, 3)} nanometres ({kindOfLight(emittedNm)})
        </label>
        <input
          id="webb-colour-slider"
          type="range"
          min={Math.log10(COLOUR_SLIDER_NM.min)}
          max={Math.log10(COLOUR_SLIDER_NM.max)}
          step={0.005}
          value={colourLog}
          onChange={(event) => {
            setColour(Number(event.target.value), null)
          }}
          aria-label="Colour of light, from 100 to 800 nanometres, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>100 nm (far ultraviolet)</span>
          <span>800 nm (a little beyond red)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to a colour:</div>
      <div style={{ marginBottom: '0.5rem' }}>
        {COLOUR_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setColour(Math.log10(j.nm), j.id)
            }}
            className={`toggle-button${colourJump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({sig(j.nm, 4)} nm)
          </button>
        ))}
      </div>
      <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        The ultraviolet line is the one in Prediction 2 (NASA, 121.6 nm). The two ends of the visible band are as in Chapter 0, and the green is this page’s own typical green. The redshifts are the values that the pages give for the two record galaxies; the galaxy JADES-GS-z14-0 has two values because two methods were used on it.
      </p>

      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="webb-landing-readout">
        <strong>Its landing:</strong> {kindOfLight(emittedNm)} light of {sig(emittedNm, 4)} nm from a galaxy of redshift {z.toFixed(2)} is stretched <strong>{l.stretch.toFixed(2)} times</strong> and arrives at <strong>{micrometreText(l.observedUm)}</strong> ({Math.round(l.observedNm).toLocaleString('en-US')} nm). That is {l.insideHubble ? 'inside' : 'outside'} the range that NASA states for Hubble ({HUBBLE_RANGE.fromUm} to {HUBBLE_RANGE.toUm} micrometres) and {l.insideWebb ? 'inside' : 'outside'} the range for Webb ({WEBB_RANGE.fromUm} to {WEBB_RANGE.toUm}), {where}.
      </p>
      <DrawingLanding z={z} emittedNm={emittedNm} />
      {drawingLandingCaption()}
      <DrawingWaves z={z} emittedNm={emittedNm} />
      {drawingWavesCaption()}

      <p style={{ ...small, marginTop: 0 }}>
        These are trial values. The drawings show what the stretch rule gives for the numbers you chose. They do not say what any real galaxy is like.
      </p>
    </div>
  )
}
