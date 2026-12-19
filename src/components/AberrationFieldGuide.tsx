import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  BRADLEY_SIX_MONTH_CHANGE_DEGREES,
  BRADLEY_SUNLIGHT_TRAVEL_SECONDS,
  EARTH_ORBITAL_SPEED_KM_PER_S,
  GUIDE_SPEED_SLIDER,
  MODERN_SUNLIGHT_TRAVEL_SECONDS,
  PARKER_SPEED_MILES_PER_HOUR,
  SPEED_OF_LIGHT_KM_PER_S,
  bradleySunlightTimeShortfall,
  guideSpeedFraction,
  guideSpeedMarks,
  parkerSpeedKmPerS,
  sidewaysShiftArcseconds,
} from '../physics/aberration'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 7: the opening hook and "The size of the shift field guide" (Step 10, 19 December 2026), shown after the tutor's explanation so that it gives away nothing before
// the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/07-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). One picture: NASA's artist's concept of Parker Solar Probe (credit "NASA/APL"; NASA's media guidelines say its images are
// "generally not subject to copyright" and that third-party material is marked; none is marked on the page).
// Sources read on 19 December 2026 (through helpers, not by me): MacTutor's "James Bradley" (University of St Andrews, last updated November 2018); the abstract of Timberlake, "Seeing Earth's Orbit in the
// Stars: Parallax and Aberration" (arXiv 1208.2061; the paper's body could not be read); NASA's "NASA's Parker Solar Probe Makes History With Closest Pass to Sun" (27 December 2024); NASA's Images and Media Usage Guidelines.

const BASE = import.meta.env.BASE_URL
export const PARKER_CONCEPT_IMAGE = `${BASE}images/spacetime-aberration/parker-solar-probe-concept.jpg`

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const plain = (n: number, digits = 3) => String(Number(n.toPrecision(digits)))
const WHOLE_SKY_ARCSEC = 90 * 3600
const CURVE = '#2dd4bf'
const REAL = '#fbbf24'
const TRIAL = '#f472b6'

// 132.3 -> "132 arcseconds (2.2 arcminutes)"; 20.49 -> "20.5 arcseconds"; 132,731 -> "36.9 degrees".
export function shiftText(arcsec: number): string {
  if (arcsec >= 3600) return `${plain(arcsec / 3600)} degrees`
  if (arcsec >= 120) return `${plain(arcsec)} arcseconds (${plain(arcsec / 60)} arcminutes)`
  return `${plain(arcsec)} arcseconds`
}
const speedText = (kmPerS: number) => (kmPerS >= 1000 ? `${Math.round(kmPerS).toLocaleString('en-US')} km/s` : `${plain(kmPerS)} km/s`)

// The opening hook, placed at the very top of the introduction. It says nothing about what the learner is asked to guess (CLAUDE.md §12).
export function AberrationHook() {
  return (
    <div data-testid="aberration-hook" style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}>
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>In December 1725, two men at a country house near London began watching one star, night after night.</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        MacTutor, the history-of-mathematics archive of the University of St Andrews, says that James Bradley &ldquo;was invited by Molyneux in December 1725 to his estate at Kew&rdquo; to help observe a star called Gamma Draconis,
        chosen because it &ldquo;crosses the meridian almost overhead&rdquo;, so the thick air near the horizon could be ignored. They hoped to measure its <em>annual parallax</em>: a tiny change in a star&rsquo;s direction that would tell how far away it is.
        An article in <em>The Physics Teacher</em> says that none of the astronomers of the 1600s and 1700s who tried this succeeded; the first to do it was Friedrich Bessel, in 1838, for the star 61 Cygni.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        This chapter asks a question that sounds simpler: does <em>your own motion</em> change in which direction you see a star? Guess first, then see.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: MacTutor, &ldquo;James Bradley&rdquo; (last updated November 2018), and the abstract of Todd Timberlake&rsquo;s article in The Physics Teacher (arXiv 1208.2061), read on 19 December 2026 through a helper. As of December 2026.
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

// ---- Section 2: our own chart, "How big is the shift?" ----
// A log-log chart: speed in km/s from 1 to c across, the shift of the star the lab sees sideways from 10 arcseconds to 90 degrees up.
const C = { left: 74, right: 730, top: 66, bottom: 350, yMin: 10, yMax: WHOLE_SKY_ARCSEC }
const maxExp = GUIDE_SPEED_SLIDER.maxExponent
const cx = (kmPerS: number) => C.left + (Math.log10(kmPerS) / maxExp) * (C.right - C.left)
const cy = (arcsec: number) => C.bottom - ((Math.log10(arcsec) - Math.log10(C.yMin)) / (Math.log10(C.yMax) - Math.log10(C.yMin))) * (C.bottom - C.top)

// Short labels for the chart's dots (the buttons and the table keep the full names), so that none runs off the picture.
const SHORT_LABEL: Record<string, string> = { earth: 'Earth around the Sun', parker: 'Parker Solar Probe', cmb: 'Sun in the microwave background', sixty: 'the page’s traveler, 0.6c', lhc: 'LHC proton' }
const chartShift = (arcsec: number) => (arcsec >= 3600 ? `${plain(arcsec / 3600)}°` : `${plain(arcsec)}″`)

function ShiftChart({ trialSpeed }: { trialSpeed: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const marks = guideSpeedMarks()
  const steps = Array.from({ length: 160 }, (_, i) => (i / 159) * maxExp)
  const curve = steps.map((e) => `${cx(10 ** e).toFixed(1)},${cy(sidewaysShiftArcseconds(guideSpeedFraction(e))).toFixed(1)}`).join(' ')
  const trialShift = sidewaysShiftArcseconds(trialSpeed)
  const trialKm = trialSpeed * SPEED_OF_LIGHT_KM_PER_S
  const yTicks: { v: number; label: string }[] = [
    { v: 10, label: '10″' },
    { v: 100, label: '100″' },
    { v: 1000, label: '1,000″' },
    { v: 3600, label: '1°' },
    { v: 36000, label: '10°' },
    { v: WHOLE_SKY_ARCSEC, label: '90°' },
  ]
  const xTicks = [1, 10, 100, 1000, 10000, 100000]
  // Label positions: left of the dot for the right-most two, right of it for the others, each at its own height so none overlap.
  const place: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
    earth: { dx: 8, dy: 16, anchor: 'start' },
    parker: { dx: 8, dy: 16, anchor: 'start' },
    cmb: { dx: 8, dy: 3, anchor: 'start' },
    sixty: { dx: -9, dy: 16, anchor: 'end' },
    lhc: { dx: -9, dy: 4, anchor: 'end' },
  }
  const alt = `A chart with speed in kilometres a second from 1 to the speed of light across the bottom, on a log scale, and the shift of the star seen exactly sideways by the lab, from 10 arcseconds to 90 degrees, up the side, also on a log scale. A teal curve rises from the lower left and flattens at 90 degrees as the speed reaches the speed of light. Gold dots mark ${marks.map((m) => `${m.label}: ${shiftText(sidewaysShiftArcseconds(m.speed))}`).join('; ')}. A pink ring marks your trial speed of ${speedText(trialKm)}, a shift of ${shiftText(trialShift)}.`
  return (
    <svg viewBox="0 0 760 440" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How big is the shift? The sideways star, for real speeds</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here. Both scales go up in steps of ten, so each gap is a tenfold change.</text>
      {yTicks.map((t) => (
        <g key={t.label}>
          <line x1={C.left} y1={cy(t.v)} x2={C.right} y2={cy(t.v)} stroke="#1e293b" />
          <text x={C.left - 6} y={cy(t.v) + 4} fill={muted} fontSize={10} textAnchor="end">{t.label}</text>
        </g>
      ))}
      {xTicks.map((v) => (
        <g key={v}>
          <line x1={cx(v)} y1={C.top} x2={cx(v)} y2={C.bottom} stroke="#1e293b" />
          <text x={cx(v)} y={C.bottom + 16} fill={muted} fontSize={10} textAnchor="middle">{v.toLocaleString('en-US')}</text>
        </g>
      ))}
      <text x={C.right} y={C.bottom + 34} fill={muted} fontSize={10} textAnchor="end">speed, in kilometres a second →  (light: 299,792)</text>
      <text x={16} y={C.top - 8} fill={muted} fontSize={10}>↑ how far the sideways star is pulled toward straight ahead</text>
      <polyline points={curve} fill="none" stroke={CURVE} strokeWidth={2.5} />
      {marks.map((m) => {
        const km = m.speed * SPEED_OF_LIGHT_KM_PER_S
        const x = cx(km)
        const y = cy(sidewaysShiftArcseconds(m.speed))
        const p = place[m.id]
        return (
          <g key={m.id}>
            <circle cx={x} cy={y} r={5.5} fill={REAL} stroke="#0f172a" strokeWidth={1.5} />
            <text x={x + p.dx} y={y + p.dy} fill={REAL} fontSize={10.5} fontWeight="bold" textAnchor={p.anchor}>{SHORT_LABEL[m.id]}: {chartShift(sidewaysShiftArcseconds(m.speed))}</text>
          </g>
        )
      })}
      <circle cx={cx(trialKm)} cy={cy(trialShift)} r={10} fill="none" stroke={TRIAL} strokeWidth={3} />
      <line x1={cx(trialKm)} y1={cy(trialShift) + 10} x2={cx(trialKm)} y2={C.bottom} stroke={TRIAL} strokeDasharray="2 4" />
      <text x={Math.min(Math.max(cx(trialKm), 150), 640)} y={C.bottom + 52} fill={TRIAL} fontSize={11} fontWeight="bold" textAnchor="middle">your trial speed: {speedText(trialKm)}, shift {shiftText(trialShift)}</text>
      <text x={16} y={430} fill={muted} fontSize={10}>gold: real speeds · pink: your trial speed · teal: this page’s rule</text>
    </svg>
  )
}

function ShiftSection() {
  const [exponent, setExponent] = useState<number>(GUIDE_SPEED_SLIDER.startExponent)
  const marks = guideSpeedMarks()
  const trialSpeed = guideSpeedFraction(exponent)
  const trialKm = trialSpeed * SPEED_OF_LIGHT_KM_PER_S
  const earth = marks[0]
  const parker = marks[1]
  const lhc = marks[4]
  const sixty = marks[3]
  const isOn = (speed: number) => Math.abs(Math.log10(trialSpeed) - Math.log10(speed)) < 0.006
  return (
    <>
      <p style={paragraph}>
        The page found that a traveler sees the star that the lab sees exactly sideways pulled toward straight ahead, by 36.9 degrees at 0.6c. How big is that pull for speeds that real things have? Here is the same rule, worked out for a planet, a spacecraft and a particle.
        (A daily-life comparison: walking in light rain, you tilt your umbrella forward only a little; running, much more. The tilt depends on your speed against the rain&rsquo;s, and light&rsquo;s speed is so large that ordinary speeds tilt the view by tiny amounts.)
      </p>
      <ShiftChart trialSpeed={trialSpeed} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is speed in kilometres a second, from 1 up to the speed of light, 299,792. Each gridline is ten times the one before it.</li>
          <li><strong>Up the side</strong> is the shift: how far the star the lab sees exactly sideways is pulled toward straight ahead. An arcsecond is 1/3,600 of a degree; an arcminute is 60 arcseconds. At 90 degrees the star would be dead ahead.</li>
          <li><strong>The teal curve</strong> is this page&rsquo;s rule: shift = the angle whose sine is the speed as a fraction of the speed of light. It climbs steadily, then flattens toward 90 degrees as the speed nears that of light.</li>
          <li><strong>The five gold dots</strong> are real speeds: the Earth going round the Sun, Parker Solar Probe at its record, the Sun&rsquo;s motion through the microwave background, the page&rsquo;s traveler at 0.6c, and a proton in a Large Hadron Collider beam.</li>
          <li><strong>The pink ring</strong> follows the buttons and slider below: a speed of your choice (a trial value).</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> The Earth goes round the Sun at {EARTH_ORBITAL_SPEED_KM_PER_S} km/s. As a fraction of the speed of light that is {EARTH_ORBITAL_SPEED_KM_PER_S} ÷ 299,792 = {plain(earth.speed, 4)}, or about one part in ten thousand. The star the lab sees sideways is pulled {shiftText(sidewaysShiftArcseconds(earth.speed))} toward straight ahead: the angle whose sine is {plain(earth.speed, 4)}, which in arcseconds is {plain(sidewaysShiftArcseconds(earth.speed))} (our arithmetic).
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The Earth dot, near the bottom left.', means: `A planet going round a star pulls a sideways star ${shiftText(sidewaysShiftArcseconds(earth.speed))} toward straight ahead, about a ninetieth of the Moon\u2019s width (the Moon is about 30 arcminutes, 1,800 arcseconds, across: general knowledge, not from a page read).`, matters: 'The shift exists even at everyday speeds, but telescopes can measure it, which is how the page’s Earth example in the tutor works.' },
            { look: 'The Parker dot against the Earth dot.', means: `Parker Solar Probe, at NASA's 430,000 miles an hour (${plain(parkerSpeedKmPerS())} km/s by our conversion), is about ${plain(parker.speed / earth.speed, 2)} times as fast as Earth and its shift is about ${plain(sidewaysShiftArcseconds(parker.speed) / sidewaysShiftArcseconds(earth.speed), 2)} times as big: ${shiftText(sidewaysShiftArcseconds(parker.speed))}.`, matters: 'The fastest object people have ever made sees the sky squeezed forward by only about two arcminutes, far too little to notice by eye. For small speeds the shift is simply proportional to speed.' },
            { look: 'The curve flattening at the top right.', means: `At 0.6c the shift is ${shiftText(sidewaysShiftArcseconds(sixty.speed))}; a proton in a 6.8 TeV beam is within ${plain(90 * 3600 - sidewaysShiftArcseconds(lhc.speed), 3)} arcseconds of 90 degrees, so it sees the sideways star about ${plain(90 * 3600 - sidewaysShiftArcseconds(lhc.speed), 3)} arcseconds from dead ahead.`, matters: 'The shift can never reach 90 degrees, because nothing with mass reaches the speed of light. The squeeze toward straight ahead grows without limit but never finishes.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the Earth&rsquo;s 29.78 km/s (NASA), Parker&rsquo;s 430,000 miles an hour (NASA), the Sun&rsquo;s 369 km/s through the microwave background (Planck) and a 6.8 TeV proton (CERN). <em>Calculated here:</em> every shift, the conversion of miles an hour to km/s, and a proton&rsquo;s speed from its energy. <em>Imagined for the question:</em> your trial speed. <em>Not claimed:</em> what Parker&rsquo;s speed is measured against (NASA&rsquo;s page does not say); that any instrument has measured these shifts for Parker or an LHC proton.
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
          Speed: <strong>{speedText(trialKm)}</strong> ({plain(trialSpeed, 3)} of the speed of light)
          <input type="range" min={GUIDE_SPEED_SLIDER.minExponent} max={GUIDE_SPEED_SLIDER.maxExponent} step={GUIDE_SPEED_SLIDER.step} value={exponent} onChange={(e) => setExponent(Number(e.target.value))} aria-label="Trial speed in kilometres a second, from 1 up to the speed of light; each step multiplies it by the same amount" style={{ display: 'block', width: '100%', maxWidth: '520px' }} />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          The star the lab sees exactly sideways is pulled <strong>{shiftText(sidewaysShiftArcseconds(trialSpeed))}</strong> toward straight ahead, so the traveler sees it <strong>{plain(90 - sidewaysShiftArcseconds(trialSpeed) / 3600, 5)} degrees</strong> from straight ahead.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values for the thought experiment. They do not say any real thing moves at this speed.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Five real speeds and the sideways star</caption>
          <thead>
            <tr>
              <th style={cell}>Who</th>
              <th style={cell}>Speed</th>
              <th style={cell}>As a fraction of the speed of light</th>
              <th style={cell}>Shift toward straight ahead</th>
              <th style={cell}>Where the traveler sees the star (degrees from straight ahead)</th>
            </tr>
          </thead>
          <tbody>
            {marks.map((m) => (
              <tr key={m.id}>
                <td style={cell}>{m.label}</td>
                <td style={cell}>{speedText(m.speed * SPEED_OF_LIGHT_KM_PER_S)}</td>
                <td style={cell}>{m.id === 'sixty' ? '0.6' : plain(m.speed, 3)}</td>
                <td style={cell}>{shiftText(sidewaysShiftArcseconds(m.speed))}</td>
                <td style={cell}>{plain(90 - sidewaysShiftArcseconds(m.speed) / 3600, 5)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the sideways star&rsquo;s shift for five real speeds, from the page&rsquo;s own rule. <strong>What it means</strong>: for the Earth, Parker and the Sun’s motion the traveler sees the star within a tenth of a degree of sideways; at 0.6c, 53.1 degrees from ahead; for an LHC proton, about eight thousandths of a degree from dead ahead. <strong>Why it matters</strong>: the effect that is invisible at spacecraft speeds is the whole sky at particle-beam speeds, which is why it matters in accelerators and for light from fast jets, and not for spacecraft. These are our calculations from the sources&rsquo; speeds.
      </p>
    </>
  )
}

// ---- Section 3: Bradley's and NASA's figures, checked ----
function BradleyAndParkerCheck() {
  const earth = guideSpeedMarks()[0]
  const parker = guideSpeedMarks()[1]
  const sixMonths = BRADLEY_SIX_MONTH_CHANGE_DEGREES * 3600
  const earthRange = 2 * sidewaysShiftArcseconds(earth.speed)
  return (
    <>
      <p style={paragraph}>
        Two real sources give figures we can set beside this page&rsquo;s rule: MacTutor&rsquo;s account of Bradley&rsquo;s measurements, and NASA&rsquo;s account of Parker Solar Probe&rsquo;s December 2024 pass of the Sun. NASA&rsquo;s artist&rsquo;s concept of the spacecraft is below the table.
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
              <td style={cell}>How long sunlight takes to reach the Earth</td>
              <td style={cell}>MacTutor: Bradley &ldquo;8 minutes 12 seconds&rdquo;; &ldquo;today, we make it 8 minutes 20 seconds&rdquo;</td>
              <td style={cell}>{BRADLEY_SUNLIGHT_TRAVEL_SECONDS} seconds against {MODERN_SUNLIGHT_TRAVEL_SECONDS} seconds: {plain(bradleySunlightTimeShortfall() * 100, 2)} percent less</td>
              <td style={cell}>Our subtraction of the two times; MacTutor gives no speed in km/s.</td>
            </tr>
            <tr>
              <td style={cell}>The change in Gamma Draconis&rsquo;s position over six months</td>
              <td style={cell}>MacTutor: &ldquo;about a one hundredth of a degree&rdquo; ({plain(sixMonths, 2)} arcseconds)</td>
              <td style={cell}>Earth&rsquo;s pull is {plain(sidewaysShiftArcseconds(earth.speed), 3)} arcseconds each way, so extremes six months apart are {plain(earthRange, 3)} apart</td>
              <td style={cell}>The same size, within about {plain((Math.abs(sixMonths - earthRange) / sixMonths) * 100, 1)} percent. A rough check only: we have not read where the star lies, so we do not know how much of the full effect it shows.</td>
            </tr>
            <tr>
              <td style={cell}>Parker Solar Probe&rsquo;s record speed, December 2024</td>
              <td style={cell}>NASA: &ldquo;430,000 miles per hour&rdquo;, faster &ldquo;than any human-made object has ever moved&rdquo;; no km/s given, and the page does not say what the speed is measured against</td>
              <td style={cell}>{PARKER_SPEED_MILES_PER_HOUR.toLocaleString('en-US')} × 1.609344 ÷ 3,600 = {plain(parkerSpeedKmPerS())} km/s; the sideways star is pulled {shiftText(sidewaysShiftArcseconds(parker.speed))}</td>
              <td style={cell}>Our unit conversion; we treat the speed as measured against the Sun, which NASA&rsquo;s page does not state.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, three published figures beside this page&rsquo;s arithmetic. <strong>What it means</strong>: Bradley&rsquo;s time for sunlight was {plain(bradleySunlightTimeShortfall() * 100, 2)} percent below today&rsquo;s; the size of the yearly change he saw matches what Earth&rsquo;s speed gives by this page&rsquo;s rule; and Parker&rsquo;s sky is pulled forward by about two arcminutes. <strong>Why it matters</strong>: the rule you tested gives sizes that match a measurement made almost 300 years ago, and it shows the fastest spacecraft ever built would see a sky that looks almost the same as ours. These are our calculations from the sources&rsquo; numbers.
      </p>
      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={PARKER_CONCEPT_IMAGE}
          alt="An artist's picture of Parker Solar Probe: a small silver and gold spacecraft with a dark round heat shield on its sunward end, a long thin boom pointing to the lower left and thin antennas, set against a dark red background with the glowing orange edge of the Sun's atmosphere on the right."
          width={1280}
          height={720}
          style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '8px', border: '1px solid var(--border-color, #ccc)' }}
        />
        <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
          <p style={{ margin: '0 0 0.4rem' }}>
            <strong>An artist&rsquo;s concept of Parker Solar Probe.</strong> NASA&rsquo;s caption: &ldquo;An artist&rsquo;s concept showing Parker Solar Probe.&rdquo; It is a drawing, not a photograph: nobody has a picture of the spacecraft near the Sun.
          </p>
          <ul style={{ margin: '0 0 0.4rem', paddingLeft: '1.25rem' }}>
            <li><strong>Look at</strong> the dark round shield on the end facing the Sun (right). <strong>What it means:</strong> the shield sits between the sunlight and the instruments behind it. <strong>Why it matters:</strong> it is the spacecraft that, at its December 2024 pass, NASA says moved faster than any human-made object has ever moved.</li>
            <li><strong>Look at</strong> the small size of the spacecraft against the Sun&rsquo;s glowing edge. <strong>What it means:</strong> the picture shows no speed, only the place. <strong>Why it matters:</strong> at 430,000 miles an hour the sky looks only two arcminutes different, so nothing in a picture like this would show the effect of this page.</li>
          </ul>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            <strong>Where the picture comes from.</strong> <em>An artist&rsquo;s drawing, not a measurement.</em> Credit: NASA/APL, from NASA&rsquo;s article &ldquo;NASA&rsquo;s Parker Solar Probe Makes History With Closest Pass to Sun&rdquo; (27 December 2024). NASA&rsquo;s media guidelines say its images are &ldquo;generally not subject to copyright in the United States&rdquo; and mark third-party material; this one is not marked. Converted from PNG to JPEG at the same size, with no other change.
          </p>
        </figcaption>
      </figure>
      <p style={note}>
        <strong>Where the real figures come from.</strong> <em>Measured and published:</em> every figure in the &ldquo;source says&rdquo; column (MacTutor, NASA). <em>Calculated here:</em> the &ldquo;rule gives&rdquo; column. <em>Not claimed:</em> that Bradley used this formula; that Parker&rsquo;s speed is measured against the Sun; where Gamma Draconis lies.
      </p>
    </>
  )
}

const LINKS = [
  { href: 'https://mathshistory.st-andrews.ac.uk/Biographies/Bradley/', label: 'MacTutor: James Bradley (University of St Andrews)', what: 'his life and the Kew observations of 1725 to 1728, including why Gamma Draconis was chosen and how the star behaved. Read through a helper.' },
  { href: 'https://arxiv.org/abs/1208.2061', label: 'Timberlake: “Seeing Earth’s Orbit in the Stars: Parallax and Aberration”', what: 'a short article for physics teachers on how the failed hunt for parallax led to a different discovery. Only the abstract was read; the full text could not be read here.' },
  { href: 'https://science.nasa.gov/missions/parker-solar-probe/nasas-parker-solar-probe-makes-history-with-closest-pass-to-sun/', label: 'NASA: Parker Solar Probe makes history with closest pass to Sun (27 December 2024)', what: 'the record pass of 24 December 2024, at 430,000 miles an hour. Read through a helper.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: 'Dec 1725', what: 'Samuel Molyneux invites James Bradley to Kew to help observe the star Gamma Draconis.', src: 'MacTutor' },
    { when: 'Aug 1727', what: 'Bradley observes several stars and finds that each shows a similar change.', src: 'MacTutor' },
    { when: 'Jan 1729', what: 'Bradley’s letter to Edmond Halley is read to the Royal Society.', src: 'MacTutor' },
    { when: '1838', what: 'Friedrich Bessel measures the parallax of 61 Cygni, the first success.', src: 'MacTutor; Timberlake (abstract)' },
    { when: '1905', what: 'Einstein’s paper on moving bodies gives the law of aberration in its most general form (section 7).', src: 'Fourmilab copy, read 2 Dec 2026' },
    { when: '24 Dec 2024', what: 'Parker Solar Probe makes its closest approach to the Sun, 3.8 million miles above the surface.', src: 'NASA' },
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

export function AberrationFieldGuide() {
  const marks = guideSpeedMarks()
  const earth = marks[0]
  const parker = marks[1]
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="aberration-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The size of the shift field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found that a traveler&rsquo;s motion changes where the stars appear, and by how much. This guide tells the story of the astronomer who was looking for something else, shows how big the shift is for real speeds, from the Earth to a particle in the Large Hadron Collider, checks published figures against the rule you used, sorts popular ideas into myth, fact and open question, and says where the sources and this page&rsquo;s numbers differ.
        Seven short sections, with a chart of our own, buttons and a slider, one picture and two tables. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Claim</th><th style={cell}>Verdict</th><th style={cell}>In plain words</th></tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“Bradley set out to find the distance to a star and found it.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>MacTutor: he concluded parallax was “beyond the accuracy of the instruments available”. Timberlake: none of the astronomers who tried “succeeded”; Bessel was first, in 1838. What the Kew work found instead is what this chapter is about.</td>
            </tr>
            <tr>
              <td style={cell}>“The shift of a star seen by a moving observer is the same thing as parallax.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Parallax is a change of direction from moving to a new place, and it depends on how far away the star is. The rule on this page has no distance in it: only the traveler&rsquo;s speed and the star&rsquo;s direction. MacTutor says what Bradley saw was not what parallax predicts; the star reached its most southerly point “in March, rather than December”.</td>
            </tr>
            <tr>
              <td style={cell}>“The star itself moves.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Nothing about the star changes. Only the direction of the light that reaches the observer differs (the page’s overview).</td>
            </tr>
            <tr>
              <td style={cell}>“The shift matters only for ships near the speed of light.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The Earth’s {EARTH_ORBITAL_SPEED_KM_PER_S} km/s pulls a sideways star {plain(sidewaysShiftArcseconds(earth.speed), 3)} arcseconds, small but measurable; Bradley’s six-month change was “about a one hundredth of a degree”.</td>
            </tr>
            <tr>
              <td style={cell}>“The fastest spacecraft would see a sky squeezed toward its path.”</td>
              <td style={cell}><strong>Myth, for any spacecraft built so far</strong></td>
              <td style={cell}>At NASA’s 430,000 miles an hour ({plain(parkerSpeedKmPerS())} km/s by our conversion), Parker’s shift is {shiftText(sidewaysShiftArcseconds(parker.speed))}, about two arcminutes, far less than the width of the Moon (about 30 arcminutes: general knowledge, not from a page read).</td>
            </tr>
            <tr>
              <td style={cell}>“At the speed of light a traveler would see every star dead ahead.”</td>
              <td style={cell}><strong>Fact, as a limit</strong></td>
              <td style={cell}>The shift climbs toward 90 degrees as the speed nears that of light, and a proton at 6.8 TeV sees the sideways star within about 28 arcseconds of dead ahead. Nothing with mass reaches the speed of light, so it never gets all the way.</td>
            </tr>
            <tr>
              <td style={cell}>“What speed is Parker’s 430,000 miles an hour measured against?”</td>
              <td style={cell}><strong>Not stated by the source</strong></td>
              <td style={cell}>NASA’s page says the probe “hurtled through the solar atmosphere” at that speed and does not say what the speed is relative to. We treat it as the speed relative to the Sun, an inference.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How big is the shift?">
        <Label kind="page-numbers" />
        <ShiftSection />
      </Section>

      <Section n={3} title="Bradley’s and NASA’s figures, checked against this page’s rule">
        <Label kind="measured" />
        <BradleyAndParkerCheck />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read.</p>
      </Section>

      <Section n={5} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Finding</th><th style={cell}>How it is known</th><th style={cell}>How sure</th></tr>
          </thead>
          <tbody>
            <tr><td style={cell}>Bradley and Molyneux watched Gamma Draconis from Kew from December 1725</td><td style={cell}>MacTutor’s biography (University of St Andrews, last updated 2018)</td><td style={cell}><strong>Published</strong>; one page read through a helper</td></tr>
            <tr><td style={cell}>No one succeeded in measuring parallax before Bessel in 1838</td><td style={cell}>MacTutor; the abstract of Timberlake’s article</td><td style={cell}><strong>Published</strong>; the article’s body could not be read</td></tr>
            <tr><td style={cell}>Bradley’s six-month change matches Earth’s speed</td><td style={cell}>MacTutor’s “about a one hundredth of a degree” and our {plain(sidewaysShiftArcseconds(earth.speed) * 2, 3)} arcseconds</td><td style={cell}><strong>Rough check</strong>: we do not know where the star lies on the sky</td></tr>
            <tr><td style={cell}>Parker’s speed is 430,000 miles an hour</td><td style={cell}>NASA’s page of 27 December 2024</td><td style={cell}><strong>Published by NASA</strong>; km/s and what it is measured against are not on the page</td></tr>
            <tr><td style={cell}>Each shift in the table</td><td style={cell}>This page’s rule with the sources’ speeds</td><td style={cell}><strong>Our calculation</strong>, not a measured shift</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>When it was discovered.</strong> MacTutor puts Bradley’s first Kew observations in December 1725, further stars from August 1727 and the letter’s reading to the Royal Society in January 1729; ESA’s Gaia page (read earlier) gives 1727 for the discovery and NASA Goddard’s page (read earlier) 1729 for the boat trip. This guide gives each date with its source and does not pick one.</li>
          <li><strong>Parker’s speed.</strong> NASA’s page gives only “430,000 miles per hour” and does not say what it is measured against. A search result gave a figure of 192.22 km/s from another site (not NASA), which we did not read and did not use; our 192.2 km/s is our own conversion of NASA’s figure.</li>
          <li><strong>Bradley’s speed of light.</strong> MacTutor gives only the 8 minutes 12 seconds for sunlight, not a speed in km/s. Another source seen in a search gave a figure in miles a second; it was not read and is not used.</li>
          <li><strong>The six-month change.</strong> MacTutor’s “about a one hundredth of a degree” is a rough figure and the guide does not say where Gamma Draconis lies on the sky, so the comparison with Earth’s speed is rough.</li>
          <li><strong>The LHC proton.</strong> Its speed is worked out here from CERN’s 6.8 TeV per proton and a proton’s rest energy; CERN’s page does not give a speed in this form.</li>
          <li><strong>Not read.</strong> Bradley’s own paper (not read, earlier or today) and the body of Timberlake’s article. Not covered: how astronomers correct a catalogue for aberration, the shape of the yearly pattern, and what the traveler sees of colour or brightness (the next experiment).</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Three new pages, each opening in a new tab.</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 19 December 2026 through a helper: MacTutor&rsquo;s &ldquo;James Bradley&rdquo; (University of St Andrews), the abstract of Timberlake&rsquo;s article (arXiv 1208.2061; the full text could not be read), NASA&rsquo;s Parker Solar Probe article of 27 December 2024 and NASA&rsquo;s Images and Media Usage Guidelines; the picture itself was viewed.
        Read earlier and kept: NASA&rsquo;s Earth Fact Sheet, Planck&rsquo;s abstract, CERN&rsquo;s Large Hadron Collider page, ESA&rsquo;s Gaia page and NASA Goddard&rsquo;s aberration page. Not read: Bradley&rsquo;s own paper. The shifts, the unit conversion and the proton&rsquo;s speed are this page&rsquo;s own calculations.
      </p>
    </div>
  )
}
