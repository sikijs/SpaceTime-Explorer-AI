import { DISTANCE_JUMPS, DISTANCE_SLIDER_PC, distanceReadout, ERROR_JUMPS, ERROR_SLIDER_MICRO_ARCSEC, PART_TWO_DEFAULTS, precisionReadout } from '../physics/gaiaChapter'
import { DrawingRuler, drawingRulerCaption, DrawingViews, drawingViewsCaption } from './GaiaChapterDrawings'
import { shiftText } from './GaiaChapterPictures'

// Our Eyes in Space, Chapter 4 (Gaia), Part 2: "Now try it yourself" (pink). Two groups of controls, each with its drawing: a distance (Drawing A) and a precision (Drawing B, which uses both settings).
// The settings are the learner's own trial values: they change the two drawings and nothing else, and the guesses change neither (CLAUDE.md §14). The page that holds Part 2 keeps the state, so that Table 3 in
// Part 3 (build step 5) can follow it; Start over puts it back. Wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1). Every number comes from the physics module (CLAUDE.md §9).

const small = { fontSize: '0.875rem', color: 'var(--text-muted)' } as const
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const

/** The learner's two trial settings: a distance and a precision, each as a log10 of its unit, with the id of the jump button that set it (or null for a slider position). */
export interface TrialState {
  distanceLog: number
  distanceJump: string | null
  errorLog: number
  errorJump: string | null
}

export const TRIAL_START: TrialState = {
  distanceLog: Math.log10(PART_TWO_DEFAULTS.distanceParsec),
  distanceJump: 'pc10',
  errorLog: Math.log10(PART_TWO_DEFAULTS.errorMicroArcsec),
  errorJump: 'factsheet',
}

const parsecText = (pc: number) => `${Number(pc.toPrecision(3)).toLocaleString('en-US')} parsec${pc === 1 ? '' : 's'}`

export function GaiaChapterPartTwo({ trial = TRIAL_START, onTrial = () => {} }: { trial?: TrialState; onTrial?: (update: (previous: TrialState) => TrialState) => void }) {
  const { distanceLog, distanceJump, errorLog, errorJump } = trial
  // Each control changes both of its fields in one update, made from the latest state, so that no two quick clicks can undo each other.
  const setDistance = (log: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, distanceLog: log, distanceJump: jumpId }))
  const setError = (log: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, errorLog: log, errorJump: jumpId }))
  const distancePc = Math.pow(10, distanceLog)
  const errorMicro = Math.pow(10, errorLog)
  const d = distanceReadout(distancePc)
  const p = precisionReadout(errorMicro, distancePc)
  const percentText = p.percent >= 10 ? Math.round(p.percent).toLocaleString('en-US') : Number(p.percent.toPrecision(2)).toString()
  const timesText = p.shiftOverError >= 10 ? Math.round(p.shiftOverError).toLocaleString('en-US') : Number(p.shiftOverError.toPrecision(2)).toString()

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }} data-testid="gaia-part-two">
      <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>What we are about to do.</strong> In the pictures above the star was 10 parsecs away and Gaia’s precision was 24 microarcseconds. Here you can try other numbers. You choose how far away a star is, and how precisely it is measured. Two drawings then change for your choices:
      </p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', ...small }}>
        <li>
          <strong>Drawing A,</strong> which shows Earth’s orbit, the two views of your star six months apart, and the jump the telescope sees against the far-away stars.
        </li>
        <li>
          <strong>Drawing B,</strong> which shows your star’s shift and your precision on one ruler, and how many times bigger the shift is than the error.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>Your guesses do not change the drawings or any table, but these settings do.</strong> The real pictures above do not change, and neither does Table 1 in Part 3. Table 3 in Part 3 follows these settings, and while both are on their starting values it says “the same”, so change a setting to see it move. These are your own trial values: they do not say that any real star or any real measurement is like this.
      </p>

      <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
        <label htmlFor="gaia-distance-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Star’s distance: {parsecText(distancePc)} ({Number(d.lightYears.toPrecision(3)).toLocaleString('en-US')} light-years)
        </label>
        <input
          id="gaia-distance-slider"
          type="range"
          min={Math.log10(DISTANCE_SLIDER_PC.min)}
          max={Math.log10(DISTANCE_SLIDER_PC.max)}
          step={0.01}
          value={distanceLog}
          onChange={(event) => {
            setDistance(Number(event.target.value), null)
          }}
          aria-label="Star's distance, from 0.5 to 100,000 parsecs, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0.5 parsec (nearer than the nearest star)</span>
          <span>100,000 parsecs (far across the Milky Way)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to a case:</div>
      <div style={{ marginBottom: '1rem' }}>
        {DISTANCE_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setDistance(Math.log10(j.parsec), j.id)
            }}
            className={`toggle-button${distanceJump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({parsecText(j.parsec)})
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="gaia-distance-readout">
        <strong>Its shift:</strong> a star {parsecText(distancePc)} away shifts by <strong>{shiftText(d.shiftArcsec)}</strong>, which is {Number(d.shiftMilliArcsec.toPrecision(3)).toLocaleString('en-US')} milliarcseconds or {Number(d.shiftMicroArcsec.toPrecision(3)).toLocaleString('en-US')} microarcseconds. The two views six months apart differ by twice that, <strong>{shiftText(d.swingArcsec)}</strong>.
      </p>
      <DrawingViews distanceParsec={distancePc} />
      {drawingViewsCaption()}

      <div style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>
        <label htmlFor="gaia-error-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Precision (the error of the measurement): {Number(errorMicro.toPrecision(3))} microarcseconds
        </label>
        <input
          id="gaia-error-slider"
          type="range"
          min={Math.log10(ERROR_SLIDER_MICRO_ARCSEC.min)}
          max={Math.log10(ERROR_SLIDER_MICRO_ARCSEC.max)}
          step={0.01}
          value={errorLog}
          onChange={(event) => {
            setError(Number(event.target.value), null)
          }}
          aria-label="Precision, from 1 to 1,000 microarcseconds, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>1 µas (very precise)</span>
          <span>1,000 µas (much less precise)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to one of ESA’s figures:</div>
      <div style={{ marginBottom: '0.5rem' }}>
        {ERROR_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setError(Math.log10(j.micro), j.id)
            }}
            className={`toggle-button${errorJump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({j.micro} µas)
          </button>
        ))}
      </div>
      <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        The buttons that say “ESA’s prediction” are predictions made before Release 4 (ESA’s table, last updated 2022), not measured values.
      </p>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="gaia-precision-readout">
        <strong>Error beside shift:</strong> an error of {Number(errorMicro.toPrecision(3))} µas on a star {parsecText(distancePc)} away is <strong>{percentText} percent</strong> of its shift, and the shift is <strong>{timesText} times</strong> the error.
      </p>
      <DrawingRuler distanceParsec={distancePc} errorMicroArcsec={errorMicro} />
      {drawingRulerCaption()}

      <p style={{ ...small, marginTop: 0 }}>
        These are trial values. The drawings show what the formula of Picture 1 gives for the numbers you chose. They do not say what any real star or any real measurement is like.
      </p>
    </div>
  )
}
