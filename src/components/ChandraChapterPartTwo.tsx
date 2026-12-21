import {
  BAND_KEV,
  PART_TWO_DEFAULTS,
  SHELLS,
  SHELL_SLIDER_M,
  shellReadout,
  temperatureReadout,
  TEMPERATURE_JUMPS,
  TEMPERATURE_SLIDER_K,
  type ShellId,
} from '../physics/chandraChapter'
import { DrawingShells, drawingShellsCaption, DrawingTemperature, drawingTemperatureCaption, kelvinText } from './ChandraChapterDrawings'
import { degreesText, keVText } from './ChandraChapterPictures'

// Our Eyes in Space, Chapter 2 (Chandra), Part 2: "Now try it yourself" (pink). Two groups of controls, each with its drawing: a gas temperature (Drawing A) and a shell width (Drawing B).
// The settings are the learner's own trial values: they change the two drawings and nothing else, and the guesses change neither (CLAUDE.md §14). The component keeps its own state, so it starts afresh each time
// Part 2 appears (that is, after Start over and a new Run). Wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1). Every number comes from the physics module (CLAUDE.md §9).

const small = { fontSize: '0.875rem', color: 'var(--text-muted)' } as const
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const

/** The learner's two trial settings. The page that holds Part 2 keeps them, so that Table 2 in Part 3 can follow them; Start over puts them back to `TRIAL_START`. */
export interface TrialState {
  temperatureLog: number
  jump: string | null
  widthM: number
  shell: ShellId | null
}

export const TRIAL_START: TrialState = { temperatureLog: Math.log10(PART_TWO_DEFAULTS.temperatureK), jump: 'cluster', widthM: PART_TWO_DEFAULTS.shellWidthM, shell: 1 }

export function ChandraChapterPartTwo({ trial = TRIAL_START, onTrial = () => {} }: { trial?: TrialState; onTrial?: (update: (previous: TrialState) => TrialState) => void }) {
  const { temperatureLog, jump, widthM, shell } = trial
  // Each control changes both of its fields in one update, and the update is made from the latest state, so that no two quick clicks can undo each other.
  const setTemperature = (log: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, temperatureLog: log, jump: jumpId }))
  const setShellWidth = (width: number, shellId: ShellId | null) => onTrial((previous) => ({ ...previous, widthM: width, shell: shellId }))
  const kelvin = Math.pow(10, temperatureLog)
  const t = temperatureReadout(kelvin)
  const sh = shellReadout(widthM)
  const placeText = t.place === 'inside' ? `inside Chandra’s band (${BAND_KEV.min} to ${BAND_KEV.max} keV)` : t.place === 'below' ? `below Chandra’s band (${BAND_KEV.min} to ${BAND_KEV.max} keV)` : `above Chandra’s band (${BAND_KEV.min} to ${BAND_KEV.max} keV)`

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }} data-testid="chandra-part-two">
      <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>What we are about to do.</strong> In the pictures above the gas was at 50 million kelvin and the mirror shell was the outermost one. Here you can try other numbers. You choose the temperature of a gas, and the width of a mirror shell. Two things then change for your choices:
      </p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', ...small }}>
        <li>
          <strong>Drawing A,</strong> which shows the typical photon energy your gas gives and whether Chandra’s energy band covers it.
        </li>
        <li>
          <strong>Drawing B,</strong> which shows the four real mirror shells and a trial shell of the width you chose, with the angle at which X-rays meet each.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>Your guesses do not change the drawings or any table, but these settings do.</strong> The real pictures above do not change, and neither does Table 1 in Part 3. Table 2 in Part 3 follows these settings, and while both are on their starting values it says “the same”, so change a setting to see it move. These are your own trial values: they do not say that any real gas or any real mirror is like this.
      </p>

      <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
        <label htmlFor="chandra-temperature-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Gas temperature: {kelvinText(kelvin)}
        </label>
        <input
          id="chandra-temperature-slider"
          type="range"
          min={Math.log10(TEMPERATURE_SLIDER_K.min)}
          max={Math.log10(TEMPERATURE_SLIDER_K.max)}
          step={0.01}
          value={temperatureLog}
          onChange={(event) => {
            setTemperature(Number(event.target.value), null)
          }}
          aria-label="Gas temperature, from 0.1 million to 1,000 million kelvin, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0.1 million (cool)</span>
          <span>1,000 million (very hot)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to a real case:</div>
      <div style={{ marginBottom: '1rem' }}>
        {TEMPERATURE_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setTemperature(Math.log10(j.kelvin), j.id)
            }}
            className={`toggle-button${jump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({millionsLabel(j.kelvin)})
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="chandra-temperature-readout">
        <strong>Photon energy:</strong> gas at {kelvinText(kelvin)} gives a typical photon of <strong>{keVText(t.energyKeV)}</strong>, a wavelength of {Number(t.wavelengthNm.toPrecision(3))} nm, which is <strong>{placeText}</strong>.
      </p>
      <DrawingTemperature kelvin={kelvin} />
      {drawingTemperatureCaption()}

      <div style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>
        <label htmlFor="chandra-shell-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Mirror shell width: {Number(widthM.toPrecision(3))} m
        </label>
        <input
          id="chandra-shell-slider"
          type="range"
          min={SHELL_SLIDER_M.min}
          max={SHELL_SLIDER_M.max}
          step={0.005}
          value={widthM}
          onChange={(event) => {
            setShellWidth(Number(event.target.value), null)
          }}
          aria-label="Mirror shell width, from 0.2 to 1.23 metres"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0.2 m (imagined)</span>
          <span>1.23 m (the outermost real shell)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to one of Chandra’s four real shells:</div>
      <div style={{ marginBottom: '1rem' }}>
        {SHELLS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setShellWidth(s.diameterM, s.id)
            }}
            className={`toggle-button${shell === s.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            Shell {s.id} ({s.diameterM} m)
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="chandra-shell-readout">
        <strong>Grazing angle:</strong> a shell {Number(widthM.toPrecision(3))} m wide, with a focal length of 10.07 m, is met by X-rays at <strong>{degreesText(sh.angleDeg)}</strong>, about <strong>{Math.round(sh.headOnRatio)} times shallower than head-on</strong>
        {sh.realShellId === null ? ' (an imagined width)' : ` (the real shell ${sh.realShellId})`}.
      </p>
      <DrawingShells widthM={widthM} />
      {drawingShellsCaption()}

      <p style={{ ...small, marginTop: 0 }}>
        These are trial values. The drawings show what the rule E ≈ kT and the rule angle ≈ r ÷ 4f give for the numbers you chose. They do not say what any real gas or any real telescope is like.
      </p>
    </div>
  )
}

function millionsLabel(kelvin: number): string {
  return `${Number((kelvin / 1e6).toPrecision(3))} million`
}
