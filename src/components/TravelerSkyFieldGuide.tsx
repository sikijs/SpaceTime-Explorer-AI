import { useState } from 'react'
import type { ReactNode } from 'react'
import { GUIDE_SPEED_SLIDER, SPEED_OF_LIGHT_KM_PER_S, guideSpeedFraction, speedFractionOfKmPerS } from '../physics/aberration'
import { frequencyFactorFromTravelerAngle } from '../physics/dopplerShift'
import {
  BRANDEKER_CONE_DEGREES,
  BRANDEKER_CONE_SPEED,
  BRANDEKER_STREAK_ONE_MINUS_SPEED,
  CMB_ANISOTROPY_FRACTION,
  CMB_TEMPERATURE_KELVIN,
  NASA_LOCAL_GROUP_SPEED_KM_PER_S,
  SUN_SPEED_THROUGH_CMB_KM_PER_S,
  dipoleAmplitudeMilliKelvin,
  dipoleToAnisotropyRatio,
  evenGlowEnergyShareWithin,
  evenGlowRingShares,
  glowTemperatureKelvin,
  lightYearsPerShipSecondFromGap,
} from '../physics/travelerSky'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 9: the opening hook and "The whole-sky glow field guide" (Step 10, 19 December 2026), shown after the tutor's added detail so that it gives away nothing before
// the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/09-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). One picture: NASA's COBE map of the microwave dipole (NASA's Astronomy Picture of the Day, 3 April 2022; credit "DMR, COBE, NASA, Four-Year Sky Map").
// Sources read on 19 December 2026 (through helpers, not by me): NASA's APOD page; NASA's LAMBDA COBE slide captions and "DMR Images" page; Brandeker, "What would a relativistic interstellar traveller see?"
// (Physics FAQ, math.ucr.edu, 2002). Space.com's article on hyperspace could not be fetched (403) and is not used.

const BASE = import.meta.env.BASE_URL
export const COBE_DIPOLE_IMAGE = `${BASE}images/spacetime-traveler-sky/cobe-dipole-nasa-apod-2022.jpg`

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const plain = (n: number, digits = 3) => String(Number(n.toPrecision(digits)))
const percent = (share: number, digits = 4) => `${plain(share * 100, digits)}%`
const TRIAL = '#f472b6'
const RING_COLOURS = ['#fbbf24', '#fb923c', '#a78bfa', '#475569']
const RING_EDGES = [0, 10, 30, 90, 180]

// A temperature difference as text: millionths of a kelvin, thousandths or kelvin.
export function temperatureDifferenceText(kelvin: number): string {
  const size = Math.abs(kelvin)
  const sign = kelvin < 0 ? 'cooler' : 'warmer'
  if (size < 1e-3) return `${plain(size * 1e6, 3)} microkelvin ${sign}`
  if (size < 1) return `${plain(size * 1e3, 3)} millikelvin ${sign}`
  return `${plain(size, 3)} kelvin ${sign}`
}
const speedText = (kmPerS: number) => (kmPerS >= 1000 ? `${Math.round(kmPerS).toLocaleString('en-US')} km/s` : `${plain(kmPerS)} km/s`)

// The opening hook, placed at the very top of the introduction. It says nothing about what the learner is asked to guess (CLAUDE.md §12).
export function TravelerSkyHook() {
  return (
    <div data-testid="traveler-sky-hook" style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}>
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>In science fiction, a starship speeds up and the stars turn into long lines. A physics FAQ says: &ldquo;Not exactly as seen on TV (surprise!)&rdquo;</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        In the Physics FAQ&rsquo;s page &ldquo;What would a relativistic interstellar traveller see?&rdquo;, Alexis Brandeker (2002) describes a science-fiction scene: &ldquo;we see the stars turn into lines sweeping by the ship&rdquo;. To see stars fly by like that, he says, &ldquo;she would have to travel much faster, on the order of light years per experienced ship second&rdquo;,
        a speed of &ldquo;0.9999999999999994c&rdquo;.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        So what would a traveler really see, at speeds that come close to the speed of light? Where would the stars be, what colour would they have and how bright would they look? Guess first, then see.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: Alexis Brandeker, &ldquo;What would a relativistic interstellar traveller see?&rdquo;, Physics FAQ, math.ucr.edu, 2002 (the page shows no later update; read on 19 December 2026 through a helper). As of December 2026.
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

// The real speeds of the buttons: the Sun's through the microwave glow (Planck, on the page), the Local Group's (NASA's page), the page's 0.6c and 0.9c, and Brandeker's 0.99c.
const MARKS: { id: string; label: string; speed: number; source: string }[] = [
  { id: 'sun', label: 'The Sun through the microwave glow', speed: speedFractionOfKmPerS(SUN_SPEED_THROUGH_CMB_KM_PER_S), source: 'Planck, on this page' },
  { id: 'local-group', label: 'The Local Group (NASA’s 600 km/s)', speed: speedFractionOfKmPerS(NASA_LOCAL_GROUP_SPEED_KM_PER_S), source: 'NASA APOD' },
  { id: 'sixty', label: 'The page’s traveler (0.6c)', speed: 0.6, source: 'this page' },
  { id: 'ninety', label: '0.9c', speed: 0.9, source: 'this page' },
  { id: 'brandeker', label: 'Brandeker’s 0.99c', speed: BRANDEKER_CONE_SPEED, source: 'Brandeker' },
]

// ---- Section 2: our own picture, "Where an even glow's energy lands" ----
const B = { left: 24, width: 700 }
function GlowBars({ speed }: { speed: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const rings = evenGlowRingShares(speed, RING_EDGES)
  const alt = `Two bars showing how the energy of an even glow, the same in every direction for the lab, is shared among four rings of the sky counted from straight ahead: 0 to 10 degrees, 10 to 30, 30 to 90 and 90 to 180 degrees. The lab's bar: ${rings.map((r) => `${r.fromDegrees} to ${r.toDegrees} degrees ${percent(r.labShare)}`).join(', ')}. The traveler's bar at ${plain(speed, 4)} of the speed of light: ${rings.map((r) => `${r.fromDegrees} to ${r.toDegrees} degrees ${percent(r.travelerShare)}`).join(', ')}.`
  const bar = (shares: number[], y: number, title: string, colour: string) => {
    let x = B.left
    return (
      <g>
        <text x={B.left} y={y - 10} fill={colour} fontSize={12} fontWeight="bold">{title}</text>
        {shares.map((s, i) => {
          const w = Math.max(s * B.width, 0)
          const rect = <rect key={i} x={x} y={y} width={w} height={34} fill={RING_COLOURS[i]} stroke="#0f172a" strokeWidth={1} />
          x += w
          return rect
        })}
        <text x={B.left} y={y + 54} fill={text} fontSize={10.5}>
          {shares.map((s, i) => `${RING_EDGES[i]}–${RING_EDGES[i + 1]}°: ${percent(s)}`).join('   ·   ')}
        </text>
      </g>
    )
  }
  return (
    <svg viewBox="0 0 760 300" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Where an even glow’s energy lands</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here. Each bar is the whole sky, from straight ahead (left) to straight behind (right); each block is a ring of the sky.</text>
      {bar(rings.map((r) => r.labShare), 90, 'The lab: the glow is the same in every direction', '#e5e7eb')}
      {bar(rings.map((r) => r.travelerShare), 190, `The traveler at ${speedText(speed * SPEED_OF_LIGHT_KM_PER_S)}`, TRIAL)}
      {RING_COLOURS.map((c, i) => (
        <g key={c}>
          <rect x={B.left + i * 175} y={262} width={12} height={12} fill={c} />
          <text x={B.left + i * 175 + 17} y={273} fill={muted} fontSize={10}>{['ahead: 0–10°', '10–30°', '30–90°', 'back half: 90–180°'][i]}</text>
        </g>
      ))}
    </svg>
  )
}

function GlowSection() {
  const [exponent, setExponent] = useState<number>(Math.log10(SUN_SPEED_THROUGH_CMB_KM_PER_S))
  const speed = guideSpeedFraction(exponent)
  const kmPerS = speed * SPEED_OF_LIGHT_KM_PER_S
  const rings = evenGlowRingShares(speed, RING_EDGES)
  const sun = MARKS[0].speed
  const sunRings = evenGlowRingShares(sun, RING_EDGES)
  const sixty = evenGlowRingShares(0.6, RING_EDGES)
  const fast = evenGlowRingShares(BRANDEKER_CONE_SPEED, RING_EDGES)
  const isOn = (s: number) => Math.abs(Math.log10(speed) - Math.log10(s)) < 0.006
  const sidewaysAngle = (Math.acos(speed) * 180) / Math.PI
  const ahead = glowTemperatureKelvin(speed, 0) - CMB_TEMPERATURE_KELVIN
  const side = glowTemperatureKelvin(speed, sidewaysAngle) - CMB_TEMPERATURE_KELVIN
  const behind = glowTemperatureKelvin(speed, 180) - CMB_TEMPERATURE_KELVIN
  const f0 = frequencyFactorFromTravelerAngle(0, 0.6)
  const f180 = frequencyFactorFromTravelerAngle(180, 0.6)
  return (
    <>
      <p style={paragraph}>
        The page followed single stars. Much of the sky is not stars but a faint <em>even glow</em>: light that, for the lab, comes equally from every direction, like fog lit evenly all around, or the microwave glow left from the early universe (NASA&rsquo;s COBE page gives its temperature as 2.728 degrees above absolute zero, or kelvin).
        The tutor said you did not see the glow of the whole sky, which changes differently. Here it is: how does a traveler&rsquo;s motion share out an even glow&rsquo;s energy over the sky?
        (A daily-life comparison: rain falling evenly all around you. Stand still and your chest and your back get equally wet. Run, and your chest is soaked and your back is nearly dry. The rain did not change; your motion changed where it hits you.)
      </p>
      <GlowBars speed={speed} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Each bar is the whole sky</strong>, laid out from straight ahead (left end) to straight behind (right end), and each coloured block is a ring of the sky: the circle within 10 degrees of straight ahead (amber), the ring from 10 to 30 degrees (orange), from 30 to 90 degrees (purple), and the whole back half, 90 to 180 degrees (grey).</li>
          <li><strong>A block&rsquo;s width</strong> is the share of the glow&rsquo;s <em>energy</em> that comes from that ring. A wider block means more of the glow reaches the observer from that ring.</li>
          <li><strong>The top bar is the lab</strong>, where the glow is the same in every direction, so a ring&rsquo;s share is just how much of the sky it covers. <strong>The pink bar is the traveler</strong> at the speed you choose (a trial value).</li>
          <li><strong>The percentages</strong> under each bar are the shares. Each bar adds up to 100 percent.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> At 0.6c a patch of the traveler&rsquo;s sky straight ahead has a frequency factor of {plain(f0)} (the page&rsquo;s rule), so each photon has {plain(f0)} times the energy and arrives {plain(f0)} times as often, and the same patch also holds a bigger slice of the lab&rsquo;s sky squeezed into it: together the energy from a patch straight ahead is {plain(f0)}⁴ = {plain(f0 ** 4)} times the lab&rsquo;s. Straight behind the factor is {plain(f180)}, and {plain(f180)}⁴ = {plain(f180 ** 4)}.
          Adding up the whole of the ring within 10 degrees gives {percent(sixty[0].travelerShare)} of the glow&rsquo;s energy, against the lab&rsquo;s {percent(sixty[0].labShare)} (our arithmetic).
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The two bars at the Sun’s speed, almost the same.', means: `At ${SUN_SPEED_THROUGH_CMB_KM_PER_S} km/s the amber block is ${percent(sunRings[0].travelerShare, 5)} against the lab's ${percent(sunRings[0].labShare, 5)}, and the grey back half is ${percent(sunRings[3].travelerShare, 5)} against 50%.`, matters: 'Our own motion shifts the microwave glow only by about a tenth of a percent: small, but far bigger than the fluctuations people want to measure (section 3).' },
            { look: 'The amber block growing at 0.6c.', means: `At 0.6c the ring within 10 degrees of straight ahead takes ${percent(sixty[0].travelerShare)} of the energy instead of ${percent(sixty[0].labShare)}, and the back half falls to ${percent(sixty[3].travelerShare)}.`, matters: 'The brightness changes you found for single stars add up: for a whole even glow the energy piles up ahead by a factor of four powers, not two.' },
            { look: 'The bars at Brandeker’s 0.99c.', means: `${percent(fast[0].travelerShare)} of the energy comes from within ${BRANDEKER_CONE_DEGREES} degrees of straight ahead, and the back half gives ${percent(fast[3].travelerShare)}.`, matters: 'Brandeker writes that at 0.99c “almost all visible radiation from the universe is confined to a region 10 degrees in radius”; our figure counts the energy of an even glow, a close but not identical measure.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the glow&rsquo;s temperature, 2.728 K (NASA&rsquo;s COBE page), the Sun&rsquo;s 369 km/s through it (Planck, on this page), the Local Group&rsquo;s 600 km/s (NASA) and 0.99c with its 10 degrees (Brandeker). <em>Calculated here:</em> every share, from the page&rsquo;s frequency factor. <em>Imagined for the question:</em> an even glow for the lab, and your trial speed. <em>Not claimed:</em> that a real glow is perfectly even, or that anyone has measured these shares.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a speed (trial values)</p>
        <div role="group" aria-label="Choose a real speed" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {MARKS.map((m) => (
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
          Share of the energy within 10 degrees of straight ahead: <strong>{percent(rings[0].travelerShare)}</strong> (the lab: {percent(rings[0].labShare)}). In the back half: <strong>{percent(rings[3].travelerShare)}</strong> (the lab: 50%).
        </p>
        <p style={{ margin: '0 0 0.25rem' }}>
          If the glow is the {CMB_TEMPERATURE_KELVIN} K microwave glow: straight ahead it is <strong>{temperatureDifferenceText(ahead)}</strong>, in the direction the lab calls sideways <strong>{temperatureDifferenceText(side)}</strong>, and straight behind <strong>{temperatureDifferenceText(behind)}</strong>.
          The dipole&rsquo;s size, the temperature times the speed as a fraction of c, is {plain(dipoleAmplitudeMilliKelvin(kmPerS), 3)} millikelvin.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values for the thought experiment. They do not say any real observer moves at this speed. The temperatures follow the page&rsquo;s frequency rule, with a glow whose colours all shift together.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Five real speeds and an even glow</caption>
          <thead>
            <tr>
              <th style={cell}>Who</th>
              <th style={cell}>Speed</th>
              <th style={cell}>Energy within 10° of straight ahead (lab: {percent(evenGlowEnergyShareWithin(0, 10))})</th>
              <th style={cell}>Energy in the back half (lab: 50%)</th>
              <th style={cell}>The 2.728 K glow: ahead, then behind</th>
            </tr>
          </thead>
          <tbody>
            {MARKS.map((m) => {
              const r = evenGlowRingShares(m.speed, RING_EDGES)
              return (
                <tr key={m.id}>
                  <td style={cell}>{m.label}</td>
                  <td style={cell}>{speedText(m.speed * SPEED_OF_LIGHT_KM_PER_S)}</td>
                  <td style={cell}>{percent(r[0].travelerShare, 5)}</td>
                  <td style={cell}>{percent(r[3].travelerShare, 5)}</td>
                  <td style={cell}>{plain(glowTemperatureKelvin(m.speed, 0), 4)} K, then {plain(glowTemperatureKelvin(m.speed, 180), 4)} K</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, an even glow&rsquo;s energy and temperature as five real or page speeds see it, from the page&rsquo;s own rule. <strong>What it means</strong>: for the Sun and the Local Group the back half loses about a tenth of a percentage point (from 50 percent to about 49.9 and 49.8) while the forward cone gains a few thousandths of a point, and the glow&rsquo;s temperature changes by a few thousandths of a kelvin; at 0.99c nearly all of the energy is in front and the 2.728 K glow reads about {plain(glowTemperatureKelvin(BRANDEKER_CONE_SPEED, 0), 3)} K ahead and {plain(glowTemperatureKelvin(BRANDEKER_CONE_SPEED, 180), 3)} K behind. <strong>Why it matters</strong>: the same rule that made one star brighter or dimmer now describes a whole sky, and at small speeds it explains a real pattern in NASA&rsquo;s microwave map (section 3). These are our calculations.
      </p>
    </>
  )
}

// ---- Section 3: published figures, checked ----
function PublishedCheck() {
  const sunKmPerS = SUN_SPEED_THROUGH_CMB_KM_PER_S
  const sunFraction = sunKmPerS / SPEED_OF_LIGHT_KM_PER_S
  return (
    <>
      <p style={paragraph}>
        NASA&rsquo;s LAMBDA pages for COBE and Brandeker&rsquo;s Physics FAQ give figures we can set beside this page&rsquo;s rule. The Sun&rsquo;s {sunKmPerS} km/s is Planck&rsquo;s (already on this page). NASA&rsquo;s picture of the microwave dipole is below the table.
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
              <td style={cell}>How big the dipole is</td>
              <td style={cell}>NASA LAMBDA: &ldquo;only one thousandth the brightness of the sky&rdquo; (no figure in kelvin on the pages read)</td>
              <td style={cell}>{sunKmPerS} ÷ 299,792 = {plain(sunFraction * 100, 3)} percent of c, so a dipole of {plain(dipoleAmplitudeMilliKelvin(sunKmPerS), 3)} millikelvin on 2.728 K</td>
              <td style={cell}>About a thousandth, as NASA says. The millikelvin figure is our calculation.</td>
            </tr>
            <tr>
              <td style={cell}>The dipole against the fluctuations</td>
              <td style={cell}>NASA LAMBDA: &ldquo;about a hundred times stronger&rdquo; than the fluctuations, which are &ldquo;a part in one hundred thousand&rdquo;</td>
              <td style={cell}>{plain(sunFraction, 3)} ÷ {CMB_ANISOTROPY_FRACTION} = {plain(dipoleToAnisotropyRatio(sunKmPerS), 3)} times</td>
              <td style={cell}>&ldquo;About a hundred&rdquo;; our ratio is a little over it, as the fluctuations are only roughly one part in 100,000.</td>
            </tr>
            <tr>
              <td style={cell}>Which side is warm</td>
              <td style={cell}>NASA APOD: light in our direction of motion is &ldquo;blueshifted and hence hotter&rdquo;; the opposite side is &ldquo;redshifted and colder&rdquo;</td>
              <td style={cell}>Straight ahead {temperatureDifferenceText(glowTemperatureKelvin(sunFraction, 0) - CMB_TEMPERATURE_KELVIN)}; straight behind {temperatureDifferenceText(glowTemperatureKelvin(sunFraction, 180) - CMB_TEMPERATURE_KELVIN)}</td>
              <td style={cell}>The same direction of the effect as NASA states.</td>
            </tr>
            <tr>
              <td style={cell}>The film-style streaks</td>
              <td style={cell}>Brandeker: &ldquo;(1 − 6×10<sup>−16</sup>)c&rdquo; and &ldquo;light years per experienced ship second&rdquo;</td>
              <td style={cell}>At that speed a ship covers {plain(lightYearsPerShipSecondFromGap(BRANDEKER_STREAK_ONE_MINUS_SPEED), 2)} light-years for each second of its own time</td>
              <td style={cell}>The same order as Brandeker&rsquo;s &ldquo;light years per ship second&rdquo;.</td>
            </tr>
            <tr>
              <td style={cell}>Where the light comes from at 0.99c</td>
              <td style={cell}>Brandeker: &ldquo;almost all visible radiation from the universe is confined to a region 10 degrees in radius&rdquo;</td>
              <td style={cell}>{percent(evenGlowEnergyShareWithin(BRANDEKER_CONE_SPEED, BRANDEKER_CONE_DEGREES))} of an even glow&rsquo;s energy is within {BRANDEKER_CONE_DEGREES} degrees of straight ahead</td>
              <td style={cell}>Close to &ldquo;almost all&rdquo;; his figure is for visible radiation, ours for the energy of an even glow.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, five published statements beside the arithmetic of this page. <strong>What it means</strong>: the size and the direction of the dipole, and Brandeker&rsquo;s 10 degrees at 0.99c, all come out of the rule you tested, and the film-style streaks need a speed that gives about a light-year for every second on the ship. <strong>Why it matters</strong>: it shows the traveler&rsquo;s sky is not just a thought experiment: our own slow motion leaves a real pattern in the microwave map, and NASA&rsquo;s COBE team had to subtract it to see anything else. These are our calculations from the sources&rsquo; numbers.
      </p>
      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={COBE_DIPOLE_IMAGE}
          alt="An oval map of the whole sky in smooth bands of colour: orange and red at the upper right, grading through yellow and green in the middle to light blue and then dark blue and purple at the lower left. A few small bright spots lie near the middle. The words COBE, NASA are in the lower right corner."
          width={960}
          height={640}
          style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '8px', border: '1px solid var(--border-color, #ccc)' }}
        />
        <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
          <p style={{ margin: '0 0 0.4rem' }}>
            <strong>NASA&rsquo;s COBE map of the microwave dipole.</strong> NASA&rsquo;s alt text: &ldquo;The hot and cold dipole pattern is indiciative of the Sun moving with respect to this microwave light&rdquo; (NASA&rsquo;s spelling). The oval is the whole sky flattened onto a page. The page gives no colour key; NASA LAMBDA&rsquo;s caption for COBE maps of this kind calls the upper-right area &ldquo;relatively warm (bright)&rdquo; and the lower-left &ldquo;relatively cool (faint)&rdquo;, so our reading is that orange is warmer and blue is cooler.
          </p>
          <ul style={{ margin: '0 0 0.4rem', paddingLeft: '1.25rem' }}>
            <li><strong>Look at</strong> the orange area at the upper right and the dark blue area at the lower left. <strong>What it means:</strong> the microwave glow is slightly warmer in one direction and slightly cooler in the opposite one (our reading of the colours). <strong>Why it matters:</strong> this is the traveler&rsquo;s sky of this chapter measured for real: NASA says light in our direction of motion is hotter and the opposite side colder.</li>
            <li><strong>Look at</strong> the smooth change from one side to the other, with no sharp edges. <strong>What it means:</strong> the pattern is a gentle gradient from the warm pole to the cool pole, not patches. <strong>Why it matters:</strong> one number, our speed, and one direction describe the whole pattern, as for the page&rsquo;s ring of stars.</li>
            <li><strong>Look at</strong> the small bright spots near the middle. <strong>What it means:</strong> the pages read do not say what they are, so we do not say either. <strong>Why it matters:</strong> a real map has features that a simple picture of motion does not explain.</li>
          </ul>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            <strong>Where the picture comes from.</strong> <em>Measured by a satellite, then drawn as a map.</em> Credit: &ldquo;DMR, COBE, NASA, Four-Year Sky Map&rdquo;, from NASA&rsquo;s Astronomy Picture of the Day of 3 April 2022, &ldquo;CMB Dipole: Speeding Through the Universe&rdquo;, with the mark &ldquo;COBE, NASA&rdquo; in the corner. It shows four years of COBE observations ending in 1993 (NASA&rsquo;s alt text). The page states no copyright or reuse terms, only the NASA credit; NASA&rsquo;s own media guidelines (read earlier) say its images are generally not subject to copyright and ask that NASA be acknowledged. NASA LAMBDA says its COBE pictures of the dipole use a colour scale stretched to show the contrast, and this page gives no scale. Shown at its original size of 960 by 640 pixels, with no change.
          </p>
        </figcaption>
      </figure>
      <p style={note}>
        <strong>Where the real figures come from.</strong> <em>Measured and published:</em> every figure in the &ldquo;source says&rdquo; column (NASA LAMBDA, NASA APOD, Brandeker). <em>Calculated here:</em> the &ldquo;rule gives&rdquo; column. <em>Not claimed:</em> that these are the figures the COBE team used; that the glow&rsquo;s 2.728 K is exact (NASA gives plus or minus 0.004).
      </p>
    </>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/image-article/apod-2022-april-3-cmb-dipole-speeding-through-the-universe', label: 'NASA: Astronomy Picture of the Day, “CMB Dipole: Speeding Through the Universe” (3 April 2022)', what: 'NASA’s short account of the warm and cool sides of the microwave sky and the picture used above. Read through a helper.' },
  { href: 'https://lambda.gsfc.nasa.gov/product/cobe/slide_captions.html', label: 'NASA LAMBDA: the COBE slide set', what: 'captions for COBE’s sky maps, including why the dipole “must be subtracted before the anisotropy can be seen”. Read through a helper.' },
  { href: 'https://lambda.gsfc.nasa.gov/product/cobe/dmr_image.html', label: 'NASA LAMBDA: COBE DMR images', what: 'COBE’s maps with and without the dipole and the Milky Way removed. It gives no figure in kelvin or km/s. Read through a helper.' },
  { href: 'https://math.ucr.edu/home/baez/physics/Relativity/SR/Spaceship/spaceship.html', label: 'Physics FAQ: What would a relativistic interstellar traveller see? (Alexis Brandeker, 2002)', what: 'a plain account of aberration, colour and brightness for a fast traveler, with the 10 degrees at 0.99c and the film-style streaks. It has no formulas. Read through a helper.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: 'June 1992', what: 'COBE’s sky maps appear on the cover of Physics Today.', src: 'NASA LAMBDA' },
    { when: '1993', what: 'COBE’s four years of observations end.', src: 'NASA APOD' },
    { when: '2002', what: 'Alexis Brandeker’s Physics FAQ page on what a relativistic traveller would see.', src: 'Physics FAQ' },
    { when: '2013 and 2014', what: 'Planck measures the Sun’s motion through the microwave glow at 369 km/s (already on this page).', src: 'Planck, read 2 Dec 2026' },
    { when: '3 Apr 2022', what: 'NASA’s Astronomy Picture of the Day shows the COBE dipole map.', src: 'NASA APOD' },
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

export function TravelerSkyFieldGuide() {
  const sunFraction = MARKS[0].speed
  const fast = evenGlowRingShares(BRANDEKER_CONE_SPEED, RING_EDGES)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="traveler-sky-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The whole-sky glow field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found how a traveler&rsquo;s motion changes the direction, the colour and the brightness of single stars. This guide goes from stars to a whole sky: it asks how an even glow, such as the microwave background, has its energy shared out for a moving traveler, checks NASA&rsquo;s microwave dipole and a physics FAQ against the rule you used,
        sorts popular ideas into myth, fact and open question, and says where the sources differ. Seven short sections, with a picture of our own, buttons and a slider, NASA&rsquo;s map and two tables. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Claim</th><th style={cell}>Verdict</th><th style={cell}>In plain words</th></tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“At near light speed the stars stretch into lines streaming past.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Brandeker: to see that you would need “(1 − 6×10<sup>−16</sup>)c”, and then “radiation from the universe would emanate from a single point in the direction of travel”: “Not exactly as seen on TV (surprise!)”. At 0.99c, by our rule, {percent(fast[0].travelerShare)} of an even glow’s energy is within 10 degrees of straight ahead.</td>
            </tr>
            <tr>
              <td style={cell}>“You would see only the stars in front of you.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Brandeker: “Even photons from stars that Celesta knows are behind, come in from the forward direction.” Stars behind are still seen, in front, and dimmer.</td>
            </tr>
            <tr>
              <td style={cell}>“Every star ahead looks bluer.”</td>
              <td style={cell}><strong>True on this page, not for real stars</strong></td>
              <td style={cell}>This page gave every star one colour. Brandeker: “it is not necessarily true in general that the star will show a bluer colour”, because the whole spread of colours shifts and invisible infrared can move into view.</td>
            </tr>
            <tr>
              <td style={cell}>“The microwave sky is the same in every direction.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA LAMBDA: the dipole, “a smooth variation between relatively hot and relatively cold areas”, “is due to the motion of the solar system relative to distant matter in the universe”, and is “about a hundred times stronger” than the fluctuations beyond it.</td>
            </tr>
            <tr>
              <td style={cell}>“The warm and cool sides of the microwave map show where the early universe was lumpy.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA LAMBDA says the dipole “must be subtracted before the anisotropy can be seen”. It is the pattern of our own motion; the fluctuations are the part left over.</td>
            </tr>
            <tr>
              <td style={cell}>“Our motion through the microwave glow is a few hundred kilometres a second.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>Planck: 369 km/s for the Sun (on this page), a dipole of {plain(dipoleAmplitudeMilliKelvin(SUN_SPEED_THROUGH_CMB_KM_PER_S), 3)} millikelvin by our calculation; NASA: “the Local Group moves at about 600 kilometers per second”.</td>
            </tr>
            <tr>
              <td style={cell}>“Why does the Local Group move at 600 km/s?”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>NASA: “This high speed was initially unexpected and its magnitude is still unexplained.”</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Where does an even glow’s energy land?">
        <Label kind="page-numbers" />
        <GlowSection />
      </Section>

      <Section n={3} title="Published figures, checked against this page’s rule">
        <Label kind="measured" />
        <PublishedCheck />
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
            <tr><td style={cell}>The microwave sky is warmer on the side we move toward</td><td style={cell}>NASA APOD and NASA LAMBDA</td><td style={cell}><strong>Published by NASA</strong>; the pages give no figure in kelvin</td></tr>
            <tr><td style={cell}>The Sun moves at 369 km/s through the glow</td><td style={cell}>Planck’s abstract (read 2 December 2026)</td><td style={cell}><strong>Published</strong>; abstract only</td></tr>
            <tr><td style={cell}>The dipole is {plain(dipoleAmplitudeMilliKelvin(SUN_SPEED_THROUGH_CMB_KM_PER_S), 3)} millikelvin</td><td style={cell}>This page’s rule with 2.728 K and 369 km/s</td><td style={cell}><strong>Our calculation</strong>, not a figure from a page read</td></tr>
            <tr><td style={cell}>{percent(fast[0].travelerShare)} of an even glow’s energy is within 10 degrees at 0.99c</td><td style={cell}>This page’s rule, with an independent numerical check in the tests</td><td style={cell}><strong>Our calculation</strong>; close to Brandeker’s “almost all” for visible radiation</td></tr>
            <tr><td style={cell}>Which colour of the map is warm</td><td style={cell}>NASA LAMBDA’s caption for similar COBE maps</td><td style={cell}><strong>Our reading</strong>: NASA’s picture page gives no colour key</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>The Sun’s speed and the Local Group’s.</strong> Planck gives 369 km/s for the Sun (and 384 km/s with large errors, on this page); NASA’s APOD gives about 600 km/s for the Local Group. They are different things, and this guide gives each as stated.</li>
          <li><strong>Brandeker’s 10 degrees and ours.</strong> His figure is for visible radiation; ours is the share of an even glow’s energy. They agree that at 0.99c almost everything is in front, and this guide does not say they are the same measure.</li>
          <li><strong>The dipole’s size in kelvin.</strong> None of the NASA pages read gives it. Our 3.36 millikelvin is our calculation from 2.728 K and 369 km/s; another source we saw in a search quoted a figure of about this size but was not read and is not used.</li>
          <li><strong>The map’s colours.</strong> NASA’s picture page gives no key; our “orange is warmer” reading comes from LAMBDA’s caption of similar maps.</li>
          <li><strong>Space.com.</strong> A Space.com article on what hyperspace would really look like could not be fetched (error 403) and is not used. Brandeker’s page has no radiation-pressure or heating figure.</li>
          <li><strong>Not read.</strong> Brandeker’s references, the Planck paper’s full text, and the COBE team’s papers. Not covered: how the dipole is removed in practice, the Local Group’s own motion, and what a traveler would feel from the glow (a push and a heating).</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Four new pages, each opening in a new tab. This guide&rsquo;s sun-speed figure ({plain(sunFraction * SPEED_OF_LIGHT_KM_PER_S, 3)} km/s) comes from the Planck paper already linked above.</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 19 December 2026 through a helper: NASA&rsquo;s Astronomy Picture of the Day page, NASA LAMBDA&rsquo;s COBE slide captions and DMR images pages, and Alexis Brandeker&rsquo;s Physics FAQ page (the page shows no update date); NASA&rsquo;s map itself was viewed.
        Read earlier and kept: Planck&rsquo;s abstract, NASA&rsquo;s media guidelines. Not read: Space.com&rsquo;s hyperspace article (403), any of the original papers. Every share, temperature and ratio in the tables is this page&rsquo;s own calculation.
      </p>
    </div>
  )
}
