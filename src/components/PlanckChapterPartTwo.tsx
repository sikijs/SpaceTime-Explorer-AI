import { COOLING_STAGES, DETECTOR_SLIDER_K, detectorReadout, GLOW_JUMPS, GLOW_SLIDER_K, glowReadout, PART_TWO_DEFAULTS } from '../physics/planckChapter'
import { DrawingCurves, drawingCurvesCaption, DrawingGlow, drawingGlowCaption, placeText } from './PlanckChapterDrawings'
import { glowText, kelvinText, wavelengthText } from './PlanckChapterPictures'

// Our Eyes in Space, Chapter 3 (Planck), Part 2: "Now try it yourself" (pink). Two groups of controls, each with its drawing: a glow temperature (Drawing A) and a detector temperature (Drawing B).
// The settings are the learner's own trial values: they change the two drawings and nothing else, and the guesses change neither (CLAUDE.md §14). The page that holds Part 2 keeps the state, so that Table 2 in
// Part 3 (build step 5) can follow it; Start over puts it back. Wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1). Every number comes from the physics module (CLAUDE.md §9).

const small = { fontSize: '0.875rem', color: 'var(--text-muted)' } as const
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const

/** The learner's two trial settings: a glow temperature and a detector temperature, each as a log10 of kelvin, with the id of the jump button that set it (or null for a slider position). */
export interface TrialState {
  glowLog: number
  glowJump: string | null
  detectorLog: number
  stage: string | null
}

export const TRIAL_START: TrialState = { glowLog: Math.log10(PART_TWO_DEFAULTS.glowK), glowJump: 'afterglow', detectorLog: Math.log10(PART_TWO_DEFAULTS.detectorK), stage: 'hfi' }

export function PlanckChapterPartTwo({ trial = TRIAL_START, onTrial = () => {} }: { trial?: TrialState; onTrial?: (update: (previous: TrialState) => TrialState) => void }) {
  const { glowLog, glowJump, detectorLog, stage } = trial
  // Each control changes both of its fields in one update, made from the latest state, so that no two quick clicks can undo each other.
  const setGlow = (log: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, glowLog: log, glowJump: jumpId }))
  const setDetector = (log: number, stageId: string | null) => onTrial((previous) => ({ ...previous, detectorLog: log, stage: stageId }))
  const glowK = Math.pow(10, glowLog)
  const detectorK = Math.pow(10, detectorLog)
  const g = glowReadout(glowK)
  const d = detectorReadout(detectorK)

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }} data-testid="planck-part-two">
      <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>What we are about to do.</strong> In the pictures above the glow was the sky’s afterglow and the detectors were Planck’s. Here you can try other numbers. You choose the temperature of a glow, and the temperature of a detector. Two drawings then change for your choices:
      </p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', ...small }}>
        <li>
          <strong>Drawing A,</strong> which shows the wavelength at which your glow is brightest and whether Planck’s two instruments look at it.
        </li>
        <li>
          <strong>Drawing B,</strong> which shows the glow of a body at the detector temperature you chose, as a curve beside the sky’s, and how many times brighter or dimmer it is at the afterglow’s brightest wavelength.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>Your guesses do not change the drawings or any table, but these settings do.</strong> The real pictures above do not change, and neither does Table 1 in Part 3. Table 2 in Part 3 follows these settings, and while both are on their starting values it says “the same”, so change a setting to see it move. These are your own trial values: they do not say that any real glow or any real detector is like this.
      </p>

      <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
        <label htmlFor="planck-glow-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Glow temperature: {kelvinText(glowK)}
        </label>
        <input
          id="planck-glow-slider"
          type="range"
          min={Math.log10(GLOW_SLIDER_K.min)}
          max={Math.log10(GLOW_SLIDER_K.max)}
          step={0.01}
          value={glowLog}
          onChange={(event) => {
            setGlow(Number(event.target.value), null)
          }}
          aria-label="Glow temperature, from 0.1 to 10,000 kelvin, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0.1 K (very cold)</span>
          <span>10,000 K (very hot)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to a real case:</div>
      <div style={{ marginBottom: '1rem' }}>
        {GLOW_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setGlow(Math.log10(j.kelvin), j.id)
            }}
            className={`toggle-button${glowJump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({kelvinText(j.kelvin)})
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="planck-glow-readout">
        <strong>Brightest wavelength:</strong> a glow at {kelvinText(glowK)} is brightest at <strong>{wavelengthText(g.peakWavelengthMm)}</strong>, a frequency of {Math.round(g.peakFrequencyGHz).toLocaleString('en-US')} GHz, which is <strong>{placeText(g.place)}</strong>.
      </p>
      <DrawingGlow kelvin={glowK} />
      {drawingGlowCaption()}

      <div style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>
        <label htmlFor="planck-detector-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Detector temperature: {kelvinText(detectorK)}
        </label>
        <input
          id="planck-detector-slider"
          type="range"
          min={Math.log10(DETECTOR_SLIDER_K.min)}
          max={Math.log10(DETECTOR_SLIDER_K.max)}
          step={0.01}
          value={detectorLog}
          onChange={(event) => {
            setDetector(Number(event.target.value), null)
          }}
          aria-label="Detector temperature, from 0.05 to 300 kelvin, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0.05 K (colder than HFI’s)</span>
          <span>300 K (the warm end)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to one of Planck’s real stages:</div>
      <div style={{ marginBottom: '1rem' }}>
        {COOLING_STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setDetector(Math.log10(s.kelvin), s.id)
            }}
            className={`toggle-button${stage === s.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {s.short} ({kelvinText(s.kelvin)})
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="planck-detector-readout">
        <strong>Its own glow:</strong> a body at {kelvinText(detectorK)} glows <strong>{glowText(d.times)}</strong> at the afterglow’s brightest wavelength, and is <strong>{d.timesColderThanSky >= 1 ? `${Number(d.timesColderThanSky.toPrecision(3))} times colder than the sky` : `${Number((1 / d.timesColderThanSky).toPrecision(3))} times hotter than the sky`}</strong>.
      </p>
      <DrawingCurves kelvin={detectorK} />
      {drawingCurvesCaption()}

      <p style={{ ...small, marginTop: 0 }}>
        These are trial values. The drawings show what Wien’s law and Planck’s law give for the numbers you chose. They do not say what any real glow or any real detector is like.
      </p>
    </div>
  )
}
