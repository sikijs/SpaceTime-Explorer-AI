import {
  dipReadout,
  PART_TWO_DEFAULTS,
  PERIOD_JUMPS,
  PERIOD_SLIDER_DAYS,
  periodReadout,
  PLANET_JUMPS,
  PLANET_SLIDER_EARTH_RADII,
  SECTOR_DAYS,
  STAR_JUMPS,
  STAR_SLIDER_SUN_RADII,
} from '../physics/tessChapter'
import { DrawingCrossing, drawingCrossingCaption, DrawingSector, drawingSectorCaption } from './TessChapterDrawings'
import { percentText, ppmText } from './TessChapterPictures'

// Our Eyes in Space, Chapter 5 (TESS), Part 2: "Now try it yourself" (pink). Three controls in two groups, each with its drawing: a planet's size and a star's size (Drawing A) and an orbit time (Drawing B).
// The settings are the learner's own trial values: they change the two drawings and nothing else, and the guesses change neither (CLAUDE.md §14). The page that holds Part 2 keeps the state, so that Table 3 in
// Part 3 (build step 5) can follow it; Start over puts it back. Wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1). Every number comes from the physics module (CLAUDE.md §9).

const small = { fontSize: '0.875rem', color: 'var(--text-muted)' } as const
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const

/** The learner's three trial settings, each as a log10 of its unit, with the id of the jump button that set it (or null for a slider position). */
export interface TrialState {
  planetLog: number
  planetJump: string | null
  starLog: number
  starJump: string | null
  periodLog: number
  periodJump: string | null
}

export const TRIAL_START: TrialState = {
  planetLog: Math.log10(PART_TWO_DEFAULTS.planetEarthRadii),
  planetJump: 'jupiter',
  starLog: Math.log10(PART_TWO_DEFAULTS.starSunRadii),
  starJump: 'sun',
  periodLog: Math.log10(PART_TWO_DEFAULTS.periodDays),
  periodJump: 'toi700b',
}

const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })

export function TessChapterPartTwo({ trial = TRIAL_START, onTrial = () => {} }: { trial?: TrialState; onTrial?: (update: (previous: TrialState) => TrialState) => void }) {
  const { planetLog, planetJump, starLog, starJump, periodLog, periodJump } = trial
  // Each control changes both of its fields in one update, made from the latest state, so that no two quick clicks can undo each other.
  const setPlanet = (log: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, planetLog: log, planetJump: jumpId }))
  const setStar = (log: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, starLog: log, starJump: jumpId }))
  const setPeriod = (log: number, jumpId: string | null) => onTrial((previous) => ({ ...previous, periodLog: log, periodJump: jumpId }))
  const planet = Math.pow(10, planetLog)
  const star = Math.pow(10, starLog)
  const period = Math.pow(10, periodLog)
  const d = dipReadout(planet, star)
  const p = periodReadout(period)

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }} data-testid="tess-part-two">
      <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>What we are about to do.</strong> In the pictures above the planets were Jupiter-size and Earth-size and the star was Sun-size. Here you can try other numbers. You choose the size of a planet, the size of a star, and how long the planet takes to go round. Two drawings then change for your choices:
      </p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', ...small }}>
        <li>
          <strong>Drawing A,</strong> which shows your planet crossing your star and the dip it makes.
        </li>
        <li>
          <strong>Drawing B,</strong> which shows how many dips of your planet would fall in one sector of TESS’s staring, beside the three planets of TOI-700.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.5rem', ...small }}>
        <strong>Your guesses do not change the drawings or any table, but these settings do.</strong> The real pictures above do not change, and neither do Tables 1 and 2 in Part 3. Table 3 in Part 3 follows these settings, and while every setting is on its starting value it says “the same”, so change a setting to see it move. These are your own trial values: they do not say that any real planet or any real star is like this.
      </p>

      <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
        <label htmlFor="tess-planet-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Planet’s size: {sig(planet)} Earth radii
        </label>
        <input
          id="tess-planet-slider"
          type="range"
          min={Math.log10(PLANET_SLIDER_EARTH_RADII.min)}
          max={Math.log10(PLANET_SLIDER_EARTH_RADII.max)}
          step={0.01}
          value={planetLog}
          onChange={(event) => {
            setPlanet(Number(event.target.value), null)
          }}
          aria-label="Planet's size, from 0.5 to 20 Earth radii, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0.5 Earth radius (smaller than Earth)</span>
          <span>20 Earth radii (bigger than Jupiter)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to a real planet (sizes from NASA):</div>
      <div style={{ marginBottom: '1rem' }}>
        {PLANET_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setPlanet(Math.log10(j.earthRadii), j.id)
            }}
            className={`toggle-button${planetJump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({sig(j.earthRadii)} Earth radii)
          </button>
        ))}
      </div>

      <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
        <label htmlFor="tess-star-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Star’s size: {sig(star)} Sun radii
        </label>
        <input
          id="tess-star-slider"
          type="range"
          min={Math.log10(STAR_SLIDER_SUN_RADII.min)}
          max={Math.log10(STAR_SLIDER_SUN_RADII.max)}
          step={0.01}
          value={starLog}
          onChange={(event) => {
            setStar(Number(event.target.value), null)
          }}
          aria-label="Star's size, from 0.2 to 3 Sun radii, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>0.2 Sun radius (a small star)</span>
          <span>3 Sun radii (a big star)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to the one real star with a size in these pages:</div>
      <div style={{ marginBottom: '0.5rem' }}>
        {STAR_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setStar(Math.log10(j.sunRadii), j.id)
            }}
            className={`toggle-button${starJump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({sig(j.sunRadii)} Sun radius)
          </button>
        ))}
      </div>
      <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        No page read gives the radius of any other star, so the Sun is the only star with a button. The three planets of TOI-700 really orbit a smaller star than the Sun (NASA calls it an M dwarf), so in front of their own star their dips would be deeper than the ones shown here with the Sun.
      </p>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="tess-dip-readout">
        <strong>Its dip:</strong> a planet of {sig(planet)} Earth radii in front of a star of {sig(star)} Sun radii blocks <strong>{percentText(d.percent)}</strong> of the star’s light, which is <strong>{ppmText(d.ppm)}</strong>.
      </p>
      <DrawingCrossing planetEarthRadii={planet} starSunRadii={star} />
      {drawingCrossingCaption()}

      <div style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>
        <label htmlFor="tess-period-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
          Orbit time: {sig(period)} days
        </label>
        <input
          id="tess-period-slider"
          type="range"
          min={Math.log10(PERIOD_SLIDER_DAYS.min)}
          max={Math.log10(PERIOD_SLIDER_DAYS.max)}
          step={0.01}
          value={periodLog}
          onChange={(event) => {
            setPeriod(Number(event.target.value), null)
          }}
          aria-label="Orbit time, from 1 to 400 days, on a log scale"
          style={{ width: '100%', maxWidth: '640px' }}
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <span>1 day (very close to its star)</span>
          <span>400 days (a long way out)</span>
        </div>
      </div>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to one of TOI-700’s planets (orbit times from NASA):</div>
      <div style={{ marginBottom: '1rem' }}>
        {PERIOD_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setPeriod(Math.log10(j.days), j.id)
            }}
            className={`toggle-button${periodJump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {j.label} ({j.days} days)
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="tess-period-readout">
        <strong>Dips in one sector:</strong> a planet that goes round every {sig(period)} days shows <strong>{p.fewest === p.most ? `${p.most} dip${p.most === 1 ? '' : 's'}` : `${p.fewest} to ${p.most} dips`}</strong> in one {SECTOR_DAYS}-day sector{p.longerThanSector ? ', because its orbit takes longer than the sector' : ''}.
      </p>
      <DrawingSector periodDays={period} />
      {drawingSectorCaption()}

      <p style={{ ...small, marginTop: 0 }}>
        These are trial values. The drawings show what the area rule and the sector’s length give for the numbers you chose. They do not say what any real planet or any real star is like.
      </p>
    </div>
  )
}
