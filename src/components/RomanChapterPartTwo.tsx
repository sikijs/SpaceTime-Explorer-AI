import { HUBBLE_IR, TRIAL_JUMPS, TRIAL_RANGES, TRIAL_START, trialReadout, WFI, type TrialCamera } from '../physics/romanChapter'
import { DrawingDetectors, drawingDetectorsCaption, DrawingYardsticks, drawingYardsticksCaption } from './RomanChapterDrawings'

// Our Eyes in Space, Chapter 8 (Roman), Part 2: "Now try it yourself" (pink): "Design your own camera". Three sliders and three jump buttons, with Drawing A (the detectors, to scale beside Hubble's) and Drawing B
// (the camera's picture beside the full Moon and other pictures, to one scale). The settings are the learner's own trial values: they change the two drawings and nothing else, and the guesses change neither
// (CLAUDE.md §14). The page that holds Part 2 keeps the state, so that Table 3 in Part 3 (build step 5) can follow it; Start over puts it back. Wording is Claude's DRAFT of 2026-12-23, for the owner's approval
// (CLAUDE.md §28.1). Every number comes from the physics module (CLAUDE.md §9).

/** The learner's trial camera, and the id of the jump button that set it (or null for a slider position). */
export interface RomanTrialState {
  camera: TrialCamera
  jump: string | null
}
export const ROMAN_TRIAL_START: RomanTrialState = { camera: TRIAL_START, jump: 'roman' }

const small = { fontSize: '0.875rem', color: 'var(--text-muted)' } as const
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const
const num = (x: number, digits = 4) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })

export function RomanChapterPartTwo({ trial = ROMAN_TRIAL_START, onTrial = () => {} }: { trial?: RomanTrialState; onTrial?: (update: (previous: RomanTrialState) => RomanTrialState) => void }) {
  const c = trial.camera
  const r = trialReadout(c)
  // Each control changes its field in one update, made from the latest state, so that no two quick clicks can undo each other.
  const set = (patch: Partial<TrialCamera>) => onTrial((previous) => ({ camera: { ...previous.camera, ...patch }, jump: null }))
  const jump = (id: string, camera: TrialCamera) => onTrial(() => ({ camera, jump: id }))
  const logOf = (x: number) => Math.log10(x)
  const R = TRIAL_RANGES

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }} data-testid="roman-part-two">
      <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>What we are about to do.</strong> In the pictures above you compared Roman’s camera with Hubble’s. Here you design a camera of your own. Three settings decide what it sees: how many detectors it has, how many pixels each detector has along one side, and how much sky one pixel covers. Two drawings then change for your choices:
      </p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', ...small }}>
        <li>
          <strong>Drawing A,</strong> which shows your camera’s detectors as squares beside Hubble’s one detector, with your camera’s pixels, its field and the number of Hubble pictures it holds.
        </li>
        <li>
          <strong>Drawing B,</strong> which shows your camera’s picture beside the full Moon, one Euclid picture, one Webb NIRCam module’s picture and one Hubble infrared picture, to one scale.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>Your guesses do not change the drawings or any table, but these settings do.</strong> The real pictures above do not change, and neither do Tables 1 and 2 in Part 3. Table 3 in Part 3 follows these settings, and while every setting is on its starting value (Roman’s camera) it says “the same”, so change a setting to see it move. These are your own trial values: they do not say that any real camera is like this.
      </p>

      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Jump to a camera that the pages give:</div>
      <div style={{ marginBottom: '1rem' }}>
        {TRIAL_JUMPS.map((j) => (
          <button key={j.id} type="button" onClick={() => jump(j.id, j.camera)} className={`toggle-button${trial.jump === j.id ? ' is-selected' : ''}`} style={buttonStyle}>
            {j.label} ({j.camera.detectors} × {j.camera.pixelsPerSide.toLocaleString('en-US')}² pixels of {j.camera.pixelScaleArcsec}″)
          </button>
        ))}
      </div>

      <p style={{ margin: '0 0 1rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        A note on “Hubble’s infrared camera”: its field is worked out here from 1,014 pixels of the rounded size 0.13″, which gives a little more than the 136″ × 123″ that STScI states, so it reads about 1.04 Hubble pictures and not exactly 1.
      </p>

      <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
        <label htmlFor="roman-detectors-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Detectors: {c.detectors}
        </label>
        <input id="roman-detectors-slider" type="range" min={R.detectors.min} max={R.detectors.max} step={1} value={c.detectors} onChange={(e) => set({ detectors: Number(e.target.value) })} aria-label="Number of detectors, from 1 to 18" style={{ width: '100%', maxWidth: '640px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>1 (Hubble’s infrared camera)</span>
          <span>18 (Roman)</span>
        </div>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="roman-pixels-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Pixels along one side of a detector: {c.pixelsPerSide.toLocaleString('en-US')}
        </label>
        <input id="roman-pixels-slider" type="range" min={logOf(R.pixelsPerSide.min)} max={logOf(R.pixelsPerSide.max)} step={0.002} value={logOf(c.pixelsPerSide)} onChange={(e) => set({ pixelsPerSide: Math.round(Math.pow(10, Number(e.target.value))) })} aria-label="Pixels along one side of a detector, from 1,000 to 4,096, on a log scale" style={{ width: '100%', maxWidth: '640px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>1,000</span>
          <span>4,096 (Roman)</span>
        </div>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor="roman-scale-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Sky covered by one pixel: {num(c.pixelScaleArcsec, 3)} arcsecond
        </label>
        <input id="roman-scale-slider" type="range" min={logOf(R.pixelScaleArcsec.min)} max={logOf(R.pixelScaleArcsec.max)} step={0.002} value={logOf(c.pixelScaleArcsec)} onChange={(e) => set({ pixelScaleArcsec: Number(Math.pow(10, Number(e.target.value)).toPrecision(3)) })} aria-label="Sky covered by one pixel, from 0.05 to 0.25 arcsecond, on a log scale" style={{ width: '100%', maxWidth: '640px' }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0.05″ (finer)</span>
          <span>0.25″ (coarser)</span>
        </div>
        <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          Roman’s pixel covers {WFI.pixelScaleArcsec}″ and Hubble’s infrared pixel about {HUBBLE_IR.pixelScaleArcsec}″ (rounded). An arcsecond is 1/3,600 of a degree.
        </p>
      </div>

      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="roman-trial-readout">
        <strong>Your camera:</strong> {c.detectors} detector{c.detectors === 1 ? '' : 's'} × {c.pixelsPerSide.toLocaleString('en-US')}² pixels = <strong>{r.pixels.toLocaleString('en-US')} pixels</strong> ({num(r.megapixels, 4)} megapixels). Its picture covers <strong>{num(r.fieldDeg2, 4)} square degrees</strong>, which is {num(r.moons, 3)} full Moons’ worth of sky, <strong>{num(r.hubblePictures, 3)} Hubble infrared pictures</strong> and {num(r.timesRomanField, 3)} times Roman’s picture.
      </p>

      <DrawingDetectors camera={c} />
      {drawingDetectorsCaption()}
      <DrawingYardsticks camera={c} />
      {drawingYardsticksCaption()}

      <p style={{ ...small, marginTop: 0 }}>These are trial values. The drawings show what the sums give for the numbers you chose. They do not say what any real camera is like.</p>
    </div>
  )
}
