import { AREA_JUMPS, AREA_SLIDER_DEG2, areaReadout, cameraReadout, ESA_TIMES_HUBBLE, EUCLID_FIELD_ESA_DEG2, EUCLID_PART_TWO_DEFAULTS, HUBBLE_CAMERAS, type HubbleCamera } from '../physics/euclidChapter'
import { DrawingArea, drawingAreaCaption, DrawingFields, drawingFieldsCaption } from './EuclidChapterDrawings'
import { percentOfSkyText, squareDegreesText } from './EuclidChapterPictures'

// Our Eyes in Space, Chapter 7 (Euclid), Part 2: "Now try it yourself" (pink). Two controls, each with its drawing: an area (Drawing A) and a Hubble camera (Drawing B). The settings are the learner's own trial
// values: they change the two drawings and nothing else, and the guesses change neither (CLAUDE.md §14). The page that holds Part 2 keeps the state, so that Table 3 in Part 3 (build step 5) can follow it; Start
// over puts it back. Wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Every number comes from the physics module (CLAUDE.md §9).

const small = { fontSize: '0.875rem', color: 'var(--text-muted)' } as const
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const

/** The learner's two trial settings: the area as a log10 of its square degrees with the id of the jump button that set it (or null for a slider position), and the Hubble camera. */
export interface TrialState {
  areaLog: number
  areaJump: string | null
  camera: HubbleCamera['id']
}

export const TRIAL_START: TrialState = {
  areaLog: Math.log10(EUCLID_PART_TWO_DEFAULTS.areaDeg2),
  areaJump: 'first',
  camera: EUCLID_PART_TWO_DEFAULTS.camera,
}

const sig = (x: number, digits = 4) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })
const count = (x: number) => (x >= 100 ? Math.round(x) : Number(x.toPrecision(3))).toLocaleString('en-US', { maximumFractionDigits: 3 })

/** The learner's area in square degrees: a jump button gives its exact value; a slider position is rounded to 3 figures, so that no float noise reaches the page. */
export function trialAreaDeg2(trial: TrialState): number {
  const jumped = AREA_JUMPS.find((j) => j.id === trial.areaJump)
  return jumped ? jumped.areaDeg2 : Number(Math.pow(10, trial.areaLog).toPrecision(3))
}

export function EuclidChapterPartTwo({ trial = TRIAL_START, onTrial = () => {} }: { trial?: TrialState; onTrial?: (update: (previous: TrialState) => TrialState) => void }) {
  const { areaLog, areaJump, camera } = trial
  // Each control changes its fields in one update, made from the latest state, so that no two quick clicks can undo each other.
  const setArea = (log: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, areaLog: log, areaJump: jumpId }))
  const setCamera = (id: HubbleCamera['id']) => onTrial((previous) => ({ ...previous, camera: id }))
  const area = trialAreaDeg2(trial)
  const r = areaReadout(area, camera)
  const c = cameraReadout(camera)

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }} data-testid="euclid-part-two">
      <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>What we are about to do.</strong> In the pictures above the areas were the six-year survey and the first big release. Here you can try other numbers. You choose an area of sky, and a camera of the Hubble Space Telescope to compare with Euclid’s, and two drawings then change for your choices:
      </p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', ...small }}>
        <li>
          <strong>Drawing A,</strong> which shows your area as a patch of the whole sky, with its share of the sky and how many full Moons, Euclid pictures and Hubble pictures it comes to.
        </li>
        <li>
          <strong>Drawing B,</strong> which shows one Euclid picture, the full Moon and one picture of the Hubble camera you chose, to one scale.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>Your guesses do not change the drawings or any table, but these settings do.</strong> The real pictures above do not change, and neither do Tables 1 and 2 in Part 3. Table 3 in Part 3 follows these settings, and while every setting is on its starting value it says “the same”, so change a setting to see it move. These are your own trial values: they do not say that any real survey is like this.
      </p>

      <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
        <label htmlFor="euclid-area-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Area of sky: {squareDegreesText(area)}
        </label>
        <input
          id="euclid-area-slider"
          type="range"
          min={Math.log10(AREA_SLIDER_DEG2.min)}
          max={Math.log10(AREA_SLIDER_DEG2.max)}
          step={0.005}
          value={areaLog}
          onChange={(event) => {
            setArea(Number(event.target.value), null)
          }}
          aria-label="Area of sky, from 0.5 to 41,253 square degrees, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0.5 (one Euclid picture)</span>
          <span>41,253 (the whole sky)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to an area that the pages give:</div>
      <div style={{ marginBottom: '1rem' }}>
        {AREA_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setArea(Math.log10(j.areaDeg2), j.id)
            }}
            className={`toggle-button${areaJump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({sig(j.areaDeg2, 5)})
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="euclid-area-readout">
        <strong>Its size:</strong> {squareDegreesText(area)} is <strong>{percentOfSkyText(r.sharePercent)}</strong> of the whole sky. It would take <strong>{count(r.moons)} full Moons</strong>, {count(r.euclidPictures)} Euclid pictures of {EUCLID_FIELD_ESA_DEG2} square degrees (with no overlap) or {count(r.hubblePictures)} pictures of Hubble’s {c.camera.name} camera to cover it.
      </p>
      <DrawingArea areaDeg2={area} camera={camera} />
      {drawingAreaCaption()}

      <div style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Choose a Hubble camera to compare (sizes from STScI’s handbooks):</div>
      <div style={{ marginBottom: '0.5rem' }}>
        {HUBBLE_CAMERAS.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() => {
              setCamera(h.id)
            }}
            className={`toggle-button${camera === h.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {h.name} ({h.widthArcsec} × {h.heightArcsec} arcseconds)
          </button>
        ))}
      </div>
      <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        The start is the UVIS camera, which is the one that reproduces ESA’s “{ESA_TIMES_HUBBLE} times”; no page read says which camera ESA meant. NASA’s own WFC3 page rounds UVIS to 160 × 160 arcseconds.
      </p>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="euclid-camera-readout">
        <strong>Its field:</strong> Hubble’s {c.camera.name} camera sees {c.camera.widthArcsec} by {c.camera.heightArcsec} arcseconds, which is {sig(c.fieldDeg2, 4)} square degrees. Euclid’s picture is <strong>{count(c.ratioEsa)} times</strong> as big with ESA’s {EUCLID_FIELD_ESA_DEG2} square degrees, and {count(c.ratioAbout)} times with about 0.55.
      </p>
      <DrawingFields camera={camera} />
      {drawingFieldsCaption()}

      <p style={{ ...small, marginTop: 0 }}>
        These are trial values. The drawings show what the sums give for the numbers you chose. They do not say what any real survey is like.
      </p>
    </div>
  )
}
