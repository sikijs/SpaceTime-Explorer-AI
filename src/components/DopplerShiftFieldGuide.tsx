import { useState } from 'react'
import type { ReactNode } from 'react'
import { GUIDE_SPEED_SLIDER, SPEED_OF_LIGHT_KM_PER_S, guideSpeedFraction, guideSpeedMarks, EARTH_ORBITAL_SPEED_KM_PER_S } from '../physics/aberration'
import {
  HALF_TONE_FREQUENCY_RATIO,
  PEGASI_51_VELOCITY_MODULATION_M_PER_S,
  PHYSICS_TODAY_LOCAL_CMB_MOTION_KM_PER_S,
  SMALLEST_RESOLVED_VELOCITY_M_PER_S,
  VISIBLE_MAX_NM,
  VISIBLE_MIN_NM,
  bandOfNm,
  halfToneFractionOfSoundSpeed,
  halfToneSpeedForLightKmPerS,
  headOnWavelengthChangeNm,
  speedForColourChange,
  wavelengthsAtSpeed,
} from '../physics/dopplerShift'
import type { LightDirection } from '../physics/dopplerShift'
import { colorOfWavelength } from './DopplerShiftPictures'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 8: the opening hook and "The history and the size of the shift field guide" (Step 10, 19 December 2026), shown after the tutor's added detail so that it
// gives away nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/08-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). One picture: a photographic portrait of Christian Doppler (Wikimedia Commons, tagged public domain on an age basis; photographer and date unknown).
// Sources read on 19 December 2026 (through helpers, not by me): Nolte, "The fall and rise of the Doppler effect" (Physics Today, March 2020); ESA's "Christian Doppler" page (last update 1 September 2019; the site
// says it is under review); AIP's "How to Measure Velocities in the Heavens"; Becker, "How William Huggins shaped astrophysics" (Astronomy, 2018, updated 2023); Wikimedia Commons' file page for the portrait.

const BASE = import.meta.env.BASE_URL
export const DOPPLER_PORTRAIT_IMAGE = `${BASE}images/spacetime-doppler/christian-doppler-portrait.jpg`

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const plain = (n: number, digits = 3) => String(Number(n.toPrecision(digits)))
// The page's own colours for the three stars: ahead dashed orange, the sideways star we follow yellow, behind purple (the learner has seen them in Parts 1 and 2).
const AHEAD = '#fb923c'
const SIDEWAYS = '#facc15'
const BEHIND = '#a78bfa'
const TRIAL = '#f472b6'
const LAB = '#e5e7eb'

// 0.0379 -> "0.0379 nm"; 275 -> "275 nm"; 7,970,000 -> "8.0 mm" (a wavelength).
export function wavelengthText(nm: number): string {
  if (nm >= 1e6) return `${plain(nm / 1e6)} mm`
  return `${plain(nm, 3)} nm`
}
const speedText = (kmPerS: number) => (kmPerS >= 1000 ? `${Math.round(kmPerS).toLocaleString('en-US')} km/s` : `${plain(kmPerS)} km/s`)
const percentOfC = (speed: number) => `${plain(speed * 100, 3)} percent of the speed of light`

// The opening hook, placed at the very top of the introduction. It says nothing about which way the colour moves, nor about the sideways star (CLAUDE.md §12).
export function DopplerHook() {
  return (
    <div data-testid="doppler-hook" style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}>
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>In October 1852, an academy in Vienna ruled that a theory must be abandoned as false. Ten years earlier its author had told it to five members of a learned society.</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        Physics Today, the magazine of the American Institute of Physics, says that Christian Doppler read his paper on 25 May 1842 to &ldquo;a meager assembly of only five regular members of the society&rdquo;. ESA says he suggested that the coloured appearance of some stars was caused by their motion relative to the Earth.
        The article says that in October 1852 the academy&rsquo;s verdict was that the theory must be &ldquo;abandoned, since it is false, as has been demonstrated&rdquo;, and that ten days later Doppler lost his directorship of the Vienna Physics Institute.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        Was he right? This chapter puts the question to a traveler: does <em>your own motion</em> change the colour of starlight? Guess first, then see.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: David Nolte, &ldquo;The fall and rise of the Doppler effect&rdquo;, Physics Today, March 2020 (read on 19 December 2026 through a helper), and ESA&rsquo;s &ldquo;Christian Doppler&rdquo; page (last update 1 September 2019; ESA&rsquo;s site says it is under review). As of December 2026.
      </p>
    </div>
  )
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'summary' | 'debated' }) {
  const text = kind === 'measured' ? 'Real measurements and records, as published' : kind === 'page-numbers' ? 'Figures calculated on this page' : kind === 'debated' ? 'Still debated, or still open' : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own picture, "Where does the light land?" ----
// A logarithmic ruler of wavelength from 0.01 nm to 10 million nm (10 mm), 72 pixels for each step of ten, with the visible range painted in its colours.
const R = { left: 56, perStep: 72, minExp: -2, maxExp: 7, y: 120 }
const rx = (nm: number) => R.left + (Math.log10(nm) - R.minExp) * R.perStep
const RIGHT = R.left + (R.maxExp - R.minExp) * R.perStep

function LandingRuler({ speed }: { speed: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const w = wavelengthsAtSpeed(speed)
  const dirs: { id: LightDirection; label: string; colour: string; row: number }[] = [
    { id: 'ahead', label: 'straight ahead', colour: AHEAD, row: 0 },
    { id: 'sideways', label: 'sideways (the lab’s)', colour: SIDEWAYS, row: 1 },
    { id: 'behind', label: 'straight behind', colour: BEHIND, row: 2 },
  ]
  const bands: { from: number; to: number; label: string }[] = [
    { from: 0.01, to: 10, label: 'X-rays' },
    { from: 10, to: VISIBLE_MIN_NM, label: 'ultraviolet' },
    { from: VISIBLE_MAX_NM, to: 1e6, label: 'infrared' },
    { from: 1e6, to: 1e7, label: 'microwaves' },
  ]
  const slices = Array.from({ length: 30 }, (_, i) => VISIBLE_MIN_NM + (i / 30) * (VISIBLE_MAX_NM - VISIBLE_MIN_NM))
  const ticks = [-2, 0, 2, 4, 6]
  const alt = `A ruler of wavelength from 0.01 nanometres to 10 million nanometres on a log scale, with X-rays, ultraviolet, the visible colours, infrared and microwaves marked. A grey tick marks the lab's colour, 550 nanometres. For a traveler at ${percentOfC(speed)}, three dots show where that light lands: straight ahead at ${wavelengthText(w.ahead)} (${bandOfNm(w.ahead)}), sideways at ${wavelengthText(w.sideways)} (${bandOfNm(w.sideways)}) and straight behind at ${wavelengthText(w.behind)} (${bandOfNm(w.behind)}).`
  return (
    <svg viewBox="0 0 760 300" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Where does the light land? A 550 nm star, seen by a traveler</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here. Each step along the ruler is ten times the last, so it spans nine steps of ten.</text>
      {bands.map((b) => (
        <g key={b.label}>
          <rect x={rx(b.from)} y={R.y - 14} width={rx(b.to) - rx(b.from)} height={28} fill="#1e293b" stroke="#334155" />
          <text x={(rx(b.from) + rx(b.to)) / 2} y={R.y - 20} fill={muted} fontSize={10} textAnchor="middle">{b.label}</text>
        </g>
      ))}
      {slices.map((nm) => (
        <rect key={nm} x={rx(nm)} y={R.y - 14} width={Math.max(1, rx(nm + (VISIBLE_MAX_NM - VISIBLE_MIN_NM) / 30) - rx(nm) + 0.5)} height={28} fill={colorOfWavelength(nm)} />
      ))}
      <text x={rx(550)} y={R.y - 38} fill={LAB} fontSize={10} fontWeight="bold" textAnchor="middle">visible · the lab’s color, 550 nm (grey tick)</text>
      {ticks.map((e) => (
        <g key={e}>
          <line x1={rx(10 ** e)} y1={R.y + 14} x2={rx(10 ** e)} y2={R.y + 20} stroke={muted} />
          <text x={rx(10 ** e)} y={R.y + 32} fill={muted} fontSize={10} textAnchor="middle">{e === 0 ? '1 nm' : e === 2 ? '100 nm' : e === 4 ? '10,000 nm' : e === 6 ? '1 mm' : '0.01 nm'}</text>
        </g>
      ))}
      <line x1={rx(550)} y1={R.y - 32} x2={rx(550)} y2={R.y + 14} stroke={LAB} strokeWidth={2} />
      <text x={RIGHT} y={R.y + 52} fill={muted} fontSize={10} textAnchor="end">wavelength →</text>
      {dirs.map((d) => {
        const x = rx(w[d.id])
        const y = 190 + d.row * 34
        return (
          <g key={d.id}>
            <line x1={x} y1={R.y + 14} x2={x} y2={y - 12} stroke={d.colour} strokeDasharray="2 4" />
            <circle cx={x} cy={R.y} r={7} fill="none" stroke={d.colour} strokeWidth={3} />
            <text x={Math.min(Math.max(x, 190), 600)} y={y} fill={d.colour} fontSize={11} fontWeight="bold" textAnchor="middle">{d.label}: {wavelengthText(w[d.id])} ({bandOfNm(w[d.id])})</text>
          </g>
        )
      })}
      <text x={16} y={292} fill={muted} fontSize={10}>orange, yellow, purple: the page’s three stars · grey tick: the lab’s color</text>
    </svg>
  )
}

function LandingSection() {
  const [exponent, setExponent] = useState<number>(GUIDE_SPEED_SLIDER.startExponent)
  const marks = guideSpeedMarks()
  const speed = guideSpeedFraction(exponent)
  const kmPerS = speed * SPEED_OF_LIGHT_KM_PER_S
  const w = wavelengthsAtSpeed(speed)
  const sixty = wavelengthsAtSpeed(0.6)
  const lhc = wavelengthsAtSpeed(marks[4].speed)
  const earthChange = headOnWavelengthChangeNm(EARTH_ORBITAL_SPEED_KM_PER_S)
  const isOn = (s: number) => Math.abs(Math.log10(speed) - Math.log10(s)) < 0.006
  const [fromNm, setFromNm] = useState<number>(650)
  const [toNm, setToNm] = useState<number>(550)
  const dirs: { id: LightDirection; label: string }[] = [
    { id: 'ahead', label: 'a star straight ahead' },
    { id: 'sideways', label: 'the sideways star' },
    { id: 'behind', label: 'a star straight behind' },
  ]
  return (
    <>
      <p style={paragraph}>
        The page found that a traveler sees the stars ahead bluer, the stars behind redder, and even the sideways star bluer. How far do real speeds move a colour? Here is the page&rsquo;s own rule, applied to a green-yellow star of 550 nm, for a planet, a spacecraft, a particle and the page&rsquo;s traveler.
        (A daily-life comparison: a siren&rsquo;s note changes as the ambulance passes, and the change is bigger the faster it goes. For light the change is tiny until the speed gets to a good fraction of the speed of light, because light is so much faster than anything we build.)
      </p>
      <LandingRuler speed={speed} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>The ruler</strong> shows wavelength, the distance between one crest of a light wave and the next. A nanometre (nm) is a billionth of a metre. Each step along the ruler is ten times the last, so the visible colours, painted in their own hues between 400 and 700 nm, are a narrow strip.</li>
          <li><strong>The grey tick</strong> is the colour every star has in the lab: 550 nm. The bands above the ruler (X-rays, ultraviolet, infrared, microwaves) have rough edges that are general knowledge, not from a page read.</li>
          <li><strong>The three rings</strong> are where the traveler sees that same light: the star straight ahead (orange), the sideways star (yellow) and the star straight behind (purple), the same colours as in Parts 1 and 2. A shorter wavelength is bluer; a longer one is redder.</li>
          <li><strong>The buttons and slider below</strong> set the traveler&rsquo;s speed (trial values). At a slow speed all three rings sit on the grey tick; the picture shows that the shift is tiny, not that it is missing.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> At 0.6c the page&rsquo;s factor for the star straight ahead is (1 + 0.6) ÷ 0.8 = 2. The wavelength is 550 ÷ 2 = {plain(sixty.ahead)} nm, ultraviolet. For the sideways star it is 1 ÷ 0.8 = 1.25, so 550 ÷ 1.25 = {plain(sixty.sideways)} nm; behind it is (1 − 0.6) ÷ 0.8 = 0.5, so 550 ÷ 0.5 = {plain(sixty.behind)} nm, infrared.
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The Earth’s speed, all three rings on the grey tick.', means: `At ${EARTH_ORBITAL_SPEED_KM_PER_S} km/s a star straight ahead is moved by only ${plain(Math.abs(earthChange))} nm, about ${plain(300 / Math.abs(earthChange), 2)} times smaller than the visible strip is wide (our comparison, 300 nm).`, matters: 'Doppler’s idea that motion could change the colour of a star was right in principle and hopeless to see by eye at the speeds stars and planets have.' },
            { look: 'The 0.6c rings: ultraviolet, a violet-blue, infrared.', means: `The star ahead lands at ${plain(sixty.ahead)} nm, the sideways star at ${plain(sixty.sideways)} nm and the star behind at ${plain(sixty.behind)} nm.`, matters: 'At this speed most of the sky has left the visible range. The sideways star is the odd one: it is the only one that shifts without the traveler moving toward or away from it.' },
            { look: 'The proton’s rings, far to the left and far to the right.', means: `A proton in a 6.8 TeV beam sees the star ahead at ${wavelengthText(lhc.ahead)} (${bandOfNm(lhc.ahead)}), the sideways star at ${wavelengthText(lhc.sideways)} and the star behind at ${wavelengthText(lhc.behind)} (${bandOfNm(lhc.behind)}).`, matters: 'Green starlight becomes X-rays in front and microwaves behind. This is why the effect is a working tool in particle accelerators and not just a curiosity.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the Earth&rsquo;s 29.78 km/s (NASA), Parker Solar Probe&rsquo;s 430,000 miles an hour (NASA), the Sun&rsquo;s 369 km/s through the microwave background (Planck), and a 6.8 TeV proton (CERN). <em>Calculated here:</em> every wavelength, from this page&rsquo;s rule. <em>Imagined for the question:</em> the lab&rsquo;s 550 nm colour for every star and your trial speed. <em>Not claimed:</em> that any instrument has seen these wavelengths for these travelers.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a speed (trial values)</p>
        <div role="group" aria-label="Choose a real speed" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {marks.map((m) => (
            <button key={m.id} type="button" onClick={() => setExponent(Math.log10(m.speed * SPEED_OF_LIGHT_KM_PER_S))} aria-pressed={isOn(m.speed)} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: isOn(m.speed) ? 'bold' : 'normal', border: isOn(m.speed) ? `2px solid ${TRIAL}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {m.label}
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Speed: <strong>{speedText(kmPerS)}</strong> ({plain(speed, 3)} of the speed of light)
          <input type="range" min={GUIDE_SPEED_SLIDER.minExponent} max={GUIDE_SPEED_SLIDER.maxExponent} step={GUIDE_SPEED_SLIDER.step} value={exponent} onChange={(e) => setExponent(Number(e.target.value))} aria-label="Trial speed in kilometres a second, from 1 up to the speed of light; each step multiplies it by the same amount" style={{ display: 'block', width: '100%', maxWidth: '520px' }} />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          A 550 nm star straight ahead lands at <strong>{wavelengthText(w.ahead)}</strong> ({bandOfNm(w.ahead)}); the sideways star at <strong>{wavelengthText(w.sideways)}</strong> ({bandOfNm(w.sideways)}); a star straight behind at <strong>{wavelengthText(w.behind)}</strong> ({bandOfNm(w.behind)}).
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values for the thought experiment. They do not say any real thing moves at this speed.</p>
      </div>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>How fast to turn one colour into another? (trial values)</p>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          The lab&rsquo;s colour: <strong>{fromNm} nm</strong> ({bandOfNm(fromNm)})
          <input type="range" min={VISIBLE_MIN_NM} max={VISIBLE_MAX_NM} step={10} value={fromNm} onChange={(e) => setFromNm(Number(e.target.value))} aria-label="The lab's colour, a wavelength from 400 to 700 nanometres" style={{ display: 'block', width: '100%', maxWidth: '520px' }} />
        </label>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          The colour the traveler should see: <strong>{toNm} nm</strong> ({bandOfNm(toNm)})
          <input type="range" min={VISIBLE_MIN_NM} max={VISIBLE_MAX_NM} step={10} value={toNm} onChange={(e) => setToNm(Number(e.target.value))} aria-label="The colour the traveler should see, a wavelength from 400 to 700 nanometres" style={{ display: 'block', width: '100%', maxWidth: '520px' }} />
        </label>
        <ul style={{ margin: '0 0 0.25rem', paddingLeft: '1.25rem' }}>
          {dirs.map((d) => {
            const s = speedForColourChange(fromNm, toNm, d.id)
            return (
              <li key={d.id}>
                <strong>{d.label}:</strong>{' '}
                {s === null ? <>no speed does it ({d.id === 'sideways' ? 'the sideways star can only be seen at a shorter wavelength' : 'a star behind can only be seen at a longer wavelength'})</> : s === 0 ? <>no speed needed (the same colour)</> : <>{plain(s, 3)} of the speed of light, {speedText(s * SPEED_OF_LIGHT_KM_PER_S)}</>}
              </li>
            )
          })}
        </ul>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>The speeds come from the page&rsquo;s rule: ahead, speed = (f² − 1) ÷ (f² + 1) with f the ratio of wavelengths; sideways, speed = √(1 − 1 ÷ f²); behind, the mirror image of ahead. The colours 650, 550 and 450 nm are this page&rsquo;s round choices for red, green and blue, not published band edges. Trial values only.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Where a 550 nm star lands, for five real speeds</caption>
          <thead>
            <tr>
              <th style={cell}>Who</th>
              <th style={cell}>Speed</th>
              <th style={{ ...cell, color: AHEAD }}>Straight ahead</th>
              <th style={{ ...cell, color: SIDEWAYS }}>Sideways</th>
              <th style={{ ...cell, color: BEHIND }}>Straight behind</th>
            </tr>
          </thead>
          <tbody>
            {marks.map((m) => {
              const x = wavelengthsAtSpeed(m.speed)
              return (
                <tr key={m.id}>
                  <td style={cell}>{m.label}</td>
                  <td style={cell}>{speedText(m.speed * SPEED_OF_LIGHT_KM_PER_S)}</td>
                  <td style={cell}>{wavelengthText(x.ahead)} ({bandOfNm(x.ahead)})</td>
                  <td style={cell}>{wavelengthText(x.sideways)} ({bandOfNm(x.sideways)})</td>
                  <td style={cell}>{wavelengthText(x.behind)} ({bandOfNm(x.behind)})</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the wavelength a green-yellow star takes for five real speeds, from the page&rsquo;s own rule. <strong>What it means</strong>: for the Earth, Parker and the Sun&rsquo;s motion the star stays green-yellow to the eye, with the wavelength changed in the third or fourth digit; at 0.6c the sky has left the visible range in front and behind; a proton in a beam sees X-rays and microwaves. <strong>Why it matters</strong>: the rule you tested turns a tiny change at everyday speeds into a whole change of kind of light at beam speeds, which is why Doppler could be right and still impossible to see by eye. These are our calculations from the sources&rsquo; speeds.
      </p>
    </>
  )
}

// ---- Section 3: published figures, checked ----
function PublishedCheck() {
  const pegasi = Math.abs(headOnWavelengthChangeNm(PEGASI_51_VELOCITY_MODULATION_M_PER_S / 1000))
  const smallest = Math.abs(headOnWavelengthChangeNm(SMALLEST_RESOLVED_VELOCITY_M_PER_S / 1000))
  const cmb = Math.abs(headOnWavelengthChangeNm(PHYSICS_TODAY_LOCAL_CMB_MOTION_KM_PER_S))
  const halfLight = halfToneSpeedForLightKmPerS()
  return (
    <>
      <p style={paragraph}>
        Physics Today and Astronomy give speeds and sizes we can set beside this page&rsquo;s rule. For each we work out how far a 550 nm line would move for a star straight ahead. Doppler&rsquo;s own portrait is in section 4.
      </p>
      <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Published figures beside this page&rsquo;s arithmetic</caption>
          <thead>
            <tr>
              <th style={cell}>What</th>
              <th style={cell}>The source says</th>
              <th style={cell}>This page&rsquo;s rule gives</th>
              <th style={cell}>Reading</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>A star pulled by a planet (51 Pegasi)</td>
              <td style={cell}>Physics Today: &ldquo;The velocity modulation is 60 m/s&rdquo;</td>
              <td style={cell}>A 550 nm line moves by {plain(pegasi, 2)} nm</td>
              <td style={cell}>About {plain(300 / pegasi / 1e6, 2)} million times smaller than the visible strip (300 nm): no eye could see it; a spectrograph measures it in a narrow line.</td>
            </tr>
            <tr>
              <td style={cell}>The smallest speed measured</td>
              <td style={cell}>Physics Today: &ldquo;Radial velocities as small as 3 m/s are resolved if measured over many years&rdquo;</td>
              <td style={cell}>A 550 nm line moves by {plain(smallest, 2)} nm</td>
              <td style={cell}>A twentieth of the 60 m/s case, because 3 m/s is a twentieth of 60 m/s.</td>
            </tr>
            <tr>
              <td style={cell}>The Earth&rsquo;s motion against the microwave background</td>
              <td style={cell}>Physics Today: &ldquo;370 km/s relative to the local cosmic microwave background&rdquo; (Planck: 369 km/s, on the page)</td>
              <td style={cell}>A 550 nm line moves by {plain(cmb, 3)} nm</td>
              <td style={cell}>About {plain((cmb / 550) * 100, 2)} percent of the wavelength: our arithmetic, still far too little for the eye to notice.</td>
            </tr>
            <tr>
              <td style={cell}>Buys Ballot&rsquo;s trumpeters, 1845</td>
              <td style={cell}>Physics Today: &ldquo;a half-tone higher&rdquo; approaching, &ldquo;a half-tone lower&rdquo; receding; Astronomy: &ldquo;The speed of light is nearly a million times faster than that of sound&rdquo;</td>
              <td style={cell}>A half-tone is a frequency ratio of {plain(HALF_TONE_FREQUENCY_RATIO, 5)}: {plain(halfToneFractionOfSoundSpeed() * 100, 3)} percent of the wave&rsquo;s speed for sound; for light, {Math.round(halfLight).toLocaleString('en-US')} km/s</td>
              <td style={cell}>That speed is about {Math.round(halfLight / EARTH_ORBITAL_SPEED_KM_PER_S)} times the Earth&rsquo;s speed round the Sun: why a train of trumpeters could test sound in 1845 and nothing could test light that way.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, four published figures set beside the colour change this page&rsquo;s rule gives for each. <strong>What it means</strong>: planets pulling stars and the Earth&rsquo;s own motion move a line by a hundred-thousandth of a nanometre to under a nanometre, and a change big enough to hear, like a half-tone, would need about {Math.round(halfLight / EARTH_ORBITAL_SPEED_KM_PER_S)} times the Earth&rsquo;s speed for light. <strong>Why it matters</strong>: it shows why Doppler&rsquo;s idea about star colours failed and why the shift is measured in narrow lines instead. A half-tone&rsquo;s frequency ratio is general knowledge, not from a page read. These are our calculations from the sources&rsquo; numbers.
      </p>
      <p style={note}>
        <strong>Where the real figures come from.</strong> <em>Measured and published:</em> every figure in the &ldquo;source says&rdquo; column (Physics Today, Astronomy). <em>Calculated here:</em> the &ldquo;rule gives&rdquo; column. <em>Not claimed:</em> that these are the very numbers the observers used, or how the 60 m/s and 3 m/s figures were measured.
      </p>
    </>
  )
}

const LINKS = [
  { href: 'https://physicstoday.aip.org/features/the-fall-and-rise-of-the-doppler-effect', label: 'Physics Today: “The fall and rise of the Doppler effect” (David Nolte, March 2020)', what: 'the story of Doppler’s 1842 paper, the 1845 trumpeters, the 1852 verdict and the first uses for stars. Read through a helper.' },
  { href: 'https://history.aip.org/exhibits/cosmology/tools/tools-measure-velocities.htm', label: 'AIP: How to Measure Velocities in the Heavens', what: 'a short page from the American Institute of Physics on Doppler, Fizeau and Huggins’s first reading of Sirius in 1868. It gives no speeds. Read through a helper.' },
  { href: 'https://www.astronomy.com/science/how-william-huggins-shaped-astrophysics/', label: 'Astronomy magazine: How William Huggins shaped astrophysics (Barbara Becker, 2018)', what: 'how Huggins compared a star’s line with a laboratory line, and why his readings were doubted. A magazine article, not an official page. Read through a helper (the text may be incomplete).' },
  { href: 'https://sci.esa.int/web/home/-/28594-christian-doppler', label: 'ESA: Christian Doppler', what: 'a short biography from the European Space Agency (last update 1 September 2019; ESA says the site is under review). It differs from Physics Today on who ran the trumpeter test. Read through a helper.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '25 May 1842', what: 'Doppler reads his paper on the coloured light of double stars to the Royal Bohemian Society of Sciences, to five regular members.', src: 'Physics Today' },
    { when: '1845', what: 'Buys Ballot has trumpeters play on a train between Utrecht and Maarssen; listeners hear a half-tone higher approaching and lower receding (the first try, in February, was stopped by hail and snow; repeated in June).', src: 'Physics Today' },
    { when: '29 Dec 1848', what: 'Fizeau presents his proposal that the effect would show in shifts of narrow lines, not in the overall colour.', src: 'Physics Today' },
    { when: '21 Oct 1852', what: 'The Vienna academy rules that Doppler’s theory must be “abandoned, since it is false”; ten days later he loses his post.', src: 'Physics Today' },
    { when: 'May 1868', what: 'Huggins reports to the Royal Society his readings of a shift in the lines of Sirius.', src: 'Physics Today; AIP' },
    { when: '1887 and 1892', what: 'Vogel takes the first photograph of shifted stellar lines (1887) and the first accurate stellar radial velocities (1892).', src: 'Astronomy; Physics Today' },
  ]
  return (
    <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
        <tbody>
          {items.map((t) => (
            <tr key={t.when}>
              <td style={{ ...cell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t.when}</td>
              <td style={cell}>{t.what}</td>
              <td style={{ ...cell, color: 'var(--text-muted)' }}>{t.src}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function PortraitFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0, maxWidth: '360px' }}>
      <img
        src={DOPPLER_PORTRAIT_IMAGE}
        alt="A grainy black and white photographic portrait of a man with dark hair and a high forehead, wearing a dark coat, a dark cravat and a white shirt, looking straight at the camera."
        width={499}
        height={640}
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '8px', border: '1px solid var(--border-color, #ccc)' }}
      />
      <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
        <p style={{ margin: '0 0 0.4rem' }}>
          <strong>Christian Doppler (1803 to 1853).</strong> Wikimedia Commons describes it as a &ldquo;Photographic portrait of Christian Doppler (1803-1853)&rdquo;, with date and photographer unknown.
        </p>
        <ul style={{ margin: '0 0 0.4rem', paddingLeft: '1.25rem' }}>
          <li><strong>Look at</strong> the man&rsquo;s face and clothes. <strong>What it means:</strong> this is the person who, in 1842, said that the colour of a star depends on its motion. <strong>Why it matters:</strong> the idea was one man&rsquo;s, and in his lifetime an academy called it false.</li>
          <li><strong>Look at</strong> the graininess of the picture. <strong>What it means:</strong> it is an early photograph, copied more than once; the Commons page says only that the date is unknown. <strong>Why it matters:</strong> nothing in the picture shows what Doppler worked on, so the picture proves nothing about the physics.</li>
        </ul>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          <strong>Where the picture comes from.</strong> <em>A photograph, not a calculation or drawing.</em> Author unknown; Wikimedia Commons file &ldquo;Christian Doppler.jpg&rdquo; (the current file is a contrast and compression edit of 2018 of an earlier upload from a web page). Its page tags it public domain where copyright is the author&rsquo;s life plus 70 years or fewer, and warns that it carries no United States tag. That status rests on the age of the portrait, which is not known. Shown at its original size of 499 by 640 pixels, with no change.
        </p>
      </figcaption>
    </figure>
  )
}

export function DopplerFieldGuide() {
  const marks = guideSpeedMarks()
  const sixty = wavelengthsAtSpeed(0.6)
  const earthChange = Math.abs(headOnWavelengthChangeNm(EARTH_ORBITAL_SPEED_KM_PER_S))
  const redToGreen = speedForColourChange(650, 550, 'ahead') as number
  const redToGreenSide = speedForColourChange(650, 550, 'sideways') as number
  const lhc = wavelengthsAtSpeed(marks[4].speed)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="doppler-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The history and the size of the shift field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found how a traveler&rsquo;s motion changes the colour of starlight, and that even the sideways star changes. This guide tells why Doppler was right and still ruled false, shows where a star&rsquo;s light lands for real speeds, from the Earth to a particle in the Large Hadron Collider, asks how fast you would have to go to turn red light green,
        checks published figures against the rule you used, sorts popular ideas into myth, fact and open question, and says where the sources differ. Seven short sections, with a picture of our own, buttons and sliders, a portrait and two tables. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Claim</th><th style={cell}>Verdict</th><th style={cell}>In plain words</th></tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“Doppler explained why stars have different colours.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Physics Today: he “was mistaken in his assumption that stellar motion would cause a change in the broad-spectrum color”, though “his derivation of frequency shifts was correct”. At the speeds of stars the change in a colour is far too small to see (section 3).</td>
            </tr>
            <tr>
              <td style={cell}>“Doppler’s idea was proved for light by trumpeters on a train.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Physics Today: Buys Ballot’s 1845 test heard “a half-tone higher” and “a half-tone lower”, which “validated Doppler’s theory for sound”, and Buys Ballot “still refused to acknowledge that light could change color”.</td>
            </tr>
            <tr>
              <td style={cell}>“You could see a star’s colour change with your eye.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Astronomy: it is “difficult for the human eye to detect the small displacements required”. By this page’s rule the Earth’s 29.78 km/s moves a 550 nm line by {plain(earthChange)} nm; a spectroscope compares narrow lines instead.</td>
            </tr>
            <tr>
              <td style={cell}>“Huggins measured a star’s speed in 1868, and it was right.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Physics Today: his report was “more psychologically important than scientifically accurate”, and Vogel’s 1892 paper “provided the first accurate stellar radial velocities”. Astronomy: he made his observation “at least 20 times but without absolute certainty”, and his reading of Sirius’s line went toward the blue, then the red.</td>
            </tr>
            <tr>
              <td style={cell}>“The effect shows as narrow lines moving, not as a whole colour.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>Physics Today: Fizeau’s fix was that the effect would show up “in shifts of narrow emission lines from stars in motion rather than from their overall change in color”.</td>
            </tr>
            <tr>
              <td style={cell}>“A fast enough traveler can turn red light into green.”</td>
              <td style={cell}><strong>Fact, as arithmetic</strong></td>
              <td style={cell}>By this page’s rule, 650 nm light is seen as 550 nm by a star straight ahead at {plain(redToGreen, 3)} of the speed of light ({speedText(redToGreen * SPEED_OF_LIGHT_KM_PER_S)}), or for the sideways star at {plain(redToGreenSide, 3)}. The colours 650 and 550 nm are this page’s round choices.</td>
            </tr>
            <tr>
              <td style={cell}>“Which of Doppler or Buys Ballot ran the first trumpeter test?”</td>
              <td style={cell}><strong>Sources differ</strong></td>
              <td style={cell}>Physics Today credits Buys Ballot, in 1845, between Utrecht and Maarssen. ESA’s page says Doppler used two sets of trumpeters, one at a station and one on an open train car, and does not mention Buys Ballot. This guide does not decide.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Where does the light land? And how fast to change a colour?">
        <Label kind="page-numbers" />
        <LandingSection />
      </Section>

      <Section n={3} title="Published figures, checked against this page’s rule">
        <Label kind="measured" />
        <PublishedCheck />
      </Section>

      <Section n={4} title="A timeline, and the man">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read.</p>
        <PortraitFigure />
      </Section>

      <Section n={5} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Finding</th><th style={cell}>How it is known</th><th style={cell}>How sure</th></tr>
          </thead>
          <tbody>
            <tr><td style={cell}>Doppler read his paper on 25 May 1842 and an academy rejected the theory in October 1852</td><td style={cell}>Physics Today (AIP), March 2020</td><td style={cell}><strong>Published</strong>; one article read through a helper</td></tr>
            <tr><td style={cell}>The 1845 trumpeter test confirmed the effect for sound</td><td style={cell}>Physics Today</td><td style={cell}><strong>Published</strong>; ESA’s page tells a different version</td></tr>
            <tr><td style={cell}>Huggins’s 1868 reading was uncertain</td><td style={cell}>Physics Today; Astronomy</td><td style={cell}><strong>Published</strong>; Astronomy’s text may be incomplete</td></tr>
            <tr><td style={cell}>A 550 nm star lands at {plain(sixty.ahead)}, {plain(sixty.sideways)} and {plain(sixty.behind)} nm at 0.6c</td><td style={cell}>This page’s rule (the specification’s worked example)</td><td style={cell}><strong>Our calculation</strong>, tested</td></tr>
            <tr><td style={cell}>A proton in a 6.8 TeV beam sees the star ahead at {wavelengthText(lhc.ahead)}</td><td style={cell}>This page’s rule and CERN’s 6.8 TeV</td><td style={cell}><strong>Our calculation</strong>, not a measurement</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Who ran the first trumpeter test.</strong> Physics Today: Buys Ballot, 1845, between Utrecht and Maarssen (it gives no year for the June repeat). ESA: Doppler himself, with two sets of trumpeters, with no date or place. The guide gives both and does not decide. ESA’s page is dated 1 September 2019 and its site says it is under review.</li>
          <li><strong>Huggins and Sirius.</strong> AIP says Huggins found “what appeared to be a slight shift” in a hydrogen line of Sirius; Astronomy says he first read it toward the blue, then the red on 24 February, and gives no settled verdict. Physics Today says the report was “more psychologically important than scientifically accurate”. No page read gives a speed for Sirius.</li>
          <li><strong>Why Doppler’s star-colour idea fails.</strong> Physics Today says he was “mistaken” but does not explain why the effect is too small, and none of the pages read says Doppler assumed stars are white. The size comes from this page’s arithmetic (section 3), not from a source.</li>
          <li><strong>Colours and bands.</strong> 650, 550 and 450 nm for red, green and blue and the band edges of X-rays, ultraviolet, infrared and microwaves are rough, general knowledge, not from a page read; the visible range of 400 to 700 nm is the page’s own (NASA’s “Visible Light” page, read earlier, gives 380 to 700).</li>
          <li><strong>The portrait.</strong> Its date and photographer are unknown; the Commons page says only “Photographic portrait of Christian Doppler (1803-1853)”.</li>
          <li><strong>Not read.</strong> Doppler’s 1842 paper, Buys Ballot’s 1845 paper, Huggins’s 1868 paper and Ives and Stilwell 1938. Not covered: how a spectrograph is built, the sideways shift in the laboratory (the page’s earlier detail covers the Botermann test) and the redshift of the expanding universe, which is a different effect.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Four new pages, each opening in a new tab.</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 19 December 2026 through a helper: Physics Today&rsquo;s &ldquo;The fall and rise of the Doppler effect&rdquo; (full text), ESA&rsquo;s &ldquo;Christian Doppler&rdquo;, AIP&rsquo;s &ldquo;How to Measure Velocities in the Heavens&rdquo;, Astronomy&rsquo;s &ldquo;How William Huggins shaped astrophysics&rdquo; (the text may be incomplete) and Wikimedia Commons&rsquo; file page for the portrait; the portrait itself was viewed.
        Read earlier and kept: NASA&rsquo;s Earth Fact Sheet and Parker Solar Probe article, Planck, CERN&rsquo;s Large Hadron Collider page, Einstein 1905 section 7. Not read: any of the original papers. Every wavelength, speed and ratio in the tables is this page&rsquo;s own calculation.
      </p>
    </div>
  )
}
