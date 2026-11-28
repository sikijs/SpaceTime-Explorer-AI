import type { CSSProperties } from 'react'
import { ORBIT_PRESETS_KM, realTestNumbers, signalTravelNumbers } from '../physics/gpsTimeDilationExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { EARTH_R, ringRadius } from './GpsTimeDilationPictures'

// Gravity and Curved Spacetime, Experiment 9: the two drawings added in the added-detail pass (docs/audit/gravity-and-curved-spacetime/
// 09-enrichment-draft-wording.md, approved by the owner on 2026-11-28). The set-up drawing is neutral (CLAUDE.md §12): it shows what is
// involved and not what happens to a clock, and nothing in it is white (white is the learner's guess only, §14). The comparison drawing
// is for the tutor's explanation only. Every number in both comes from the physics module (§9).

const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const EARTH_COLOR = '#3b82f6'
const RING_COLOR = '#9ca3af'
const SIGNAL_COLOR = '#22d3ee'
const SAT_COLOR = '#facc15'
const BAR_COLOR = '#38bdf8'
const BACK = '#0b1020'

const halo = { stroke: BACK, strokeWidth: 4, paintOrder: 'stroke' } as const

const fmtPercent = (p: number) => (p >= 0.1 ? p.toFixed(1) : p >= 0.01 ? p.toFixed(3).replace(/0+$/, '') : p.toFixed(4).replace(/0+$/, ''))

export function SetupDrawing() {
  const travel = signalTravelNumbers()
  const cx = 320
  const cy = 205
  const angle = (-35 * Math.PI) / 180
  const satR = ringRadius(ORBIT_PRESETS_KM.gps)
  const sat = { x: cx + satR * Math.cos(angle), y: cy + satR * Math.sin(angle) }
  const rec = { x: cx + EARTH_R * Math.cos(angle), y: cy + EARTH_R * Math.sin(angle) }
  const clockAngle = angle + Math.PI
  const clock = { x: cx + EARTH_R * Math.cos(clockAngle), y: cy + EARTH_R * Math.sin(clockAngle) }
  // A wavy radio-signal line from the satellite to the receiver.
  const dx = rec.x - sat.x
  const dy = rec.y - sat.y
  const len = Math.hypot(dx, dy)
  const nx = -dy / len
  const ny = dx / len
  const pts = Array.from({ length: 41 }, (_, i) => {
    const t = i / 40
    const w = Math.sin(t * Math.PI * 7) * 4
    return `${(sat.x + dx * t + nx * w).toFixed(1)},${(sat.y + dy * t + ny * w).toFixed(1)}`
  }).join(' ')
  const mid = { x: (sat.x + rec.x) / 2, y: (sat.y + rec.y) / 2 }
  const rings: Array<{ km: number; label: string }> = [
    { km: ORBIT_PRESETS_KM.iss, label: `low orbit, about ${ORBIT_PRESETS_KM.iss} km` },
    { km: ORBIT_PRESETS_KM.gps, label: `GPS orbit, about ${ORBIT_PRESETS_KM.gps.toLocaleString('en-US')} km` },
    { km: ORBIT_PRESETS_KM.geostationary, label: `geostationary, about ${ORBIT_PRESETS_KM.geostationary.toLocaleString('en-US')} km` },
  ]
  return (
    <svg
      viewBox="0 0 640 410"
      role="img"
      aria-label={`A sketch of the set-up, seen from above Earth's pole. Earth is a blue circle in the middle, with a receiver and a clock marked on its surface. Three dashed rings around it are the three orbits: low, about ${ORBIT_PRESETS_KM.iss} kilometres; GPS, about ${ORBIT_PRESETS_KM.gps.toLocaleString('en-US')} kilometres; and geostationary, about ${ORBIT_PRESETS_KM.geostationary.toLocaleString('en-US')} kilometres. A yellow satellite on the GPS ring sends a wavy cyan radio signal to the receiver. The signal carries the satellite's position and its clock's time. The distances are squeezed so all three rings fit. Nothing else is drawn.`}
      style={{ ...svgStyle, maxWidth: '640px' }}
    >
      <rect x={0} y={0} width={640} height={410} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        The set-up, seen from above Earth&rsquo;s pole
      </text>
      {rings.map((r) => (
        <g key={r.km}>
          <circle cx={cx} cy={cy} r={ringRadius(r.km)} fill="none" stroke={RING_COLOR} strokeWidth={1.5} strokeDasharray="6 5" />
          <text x={cx} y={cy - ringRadius(r.km) - 6} fontSize="12" fill={RING_COLOR} textAnchor="middle" {...halo}>
            {r.label}
          </text>
        </g>
      ))}
      <circle cx={cx} cy={cy} r={EARTH_R} fill={EARTH_COLOR} />
      <text x={cx} y={cy + 4} fontSize="14" fontWeight="bold" fill="#0b1020" textAnchor="middle">
        Earth
      </text>
      <polyline points={pts} fill="none" stroke={SIGNAL_COLOR} strokeWidth={2} />
      <circle cx={sat.x} cy={sat.y} r={7} fill={SAT_COLOR} />
      <circle cx={rec.x} cy={rec.y} r={5} fill={SIGNAL_COLOR} stroke={BACK} strokeWidth={1.5} />
      <circle cx={clock.x} cy={clock.y} r={5} fill="#e5e7eb" stroke={BACK} strokeWidth={1.5} />
      {/* labels and their leaders */}
      <g stroke={MUTED_COLOR} strokeWidth={1}>
        <line x1={sat.x + 8} y1={sat.y - 4} x2={478} y2={104} />
        <line x1={mid.x + 4} y1={mid.y} x2={486} y2={160} />
        <line x1={rec.x + 5} y1={rec.y + 3} x2={486} y2={226} />
        <line x1={clock.x - 5} y1={clock.y + 3} x2={156} y2={262} />
      </g>
      <text fontSize="12" fill={SAT_COLOR} {...halo}>
        <tspan x={482} y={104}>a GPS satellite</tspan>
        <tspan x={482} y={118}>(carries an atomic clock)</tspan>
      </text>
      <text fontSize="12" fill={SIGNAL_COLOR} {...halo}>
        <tspan x={490} y={160}>radio signal: carries the</tspan>
        <tspan x={490} y={174}>satellite&rsquo;s position and</tspan>
        <tspan x={490} y={188}>its clock&rsquo;s time</tspan>
      </text>
      <text fontSize="12" fill={SIGNAL_COLOR} {...halo}>
        <tspan x={490} y={226}>a receiver on the ground</tspan>
        <tspan x={490} y={240}>(your phone)</tspan>
      </text>
      <text fontSize="12" fill="#e5e7eb" textAnchor="end" {...halo}>
        <tspan x={152} y={262}>a clock on the ground</tspan>
        <tspan x={152} y={276}>(the reference)</tspan>
      </text>
      <text x={16} y={398} fontSize="12" fill={MUTED_COLOR}>
        Not to scale: the distances from Earth are squeezed so that all three rings fit.
      </text>
      <title>{`A signal from straight overhead at ${travel.overheadAltitudeKm} km takes about ${travel.overheadTravelSeconds.toFixed(3)} seconds.`}</title>
    </svg>
  )
}

export function SetupCaption() {
  const t = signalTravelNumbers()
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> It is a sketch of the set-up, made for this page. It shows what is involved, not what happens to the clocks.
      <br />
      &bull; <strong>The blue circle</strong> is Earth, seen from above its pole. <strong>The three dashed rings</strong> are the three orbits you will watch in Part 1: about {ORBIT_PRESETS_KM.iss} km,
      about {ORBIT_PRESETS_KM.gps.toLocaleString('en-US')} km and about {ORBIT_PRESETS_KM.geostationary.toLocaleString('en-US')} km above the surface. The distances are squeezed so that all three
      fit, so the rings are not to scale.
      <br />
      &bull; <strong>The yellow dot on the middle ring</strong> is a GPS satellite. <strong>The wavy cyan line</strong> is its radio signal travelling to the receiver. A signal from straight
      overhead has about {t.overheadAltitudeKm.toLocaleString('en-US')} km to go, which takes about {t.overheadTravelSeconds.toFixed(3)} seconds.
      <br />
      &bull; <strong>The two small dots on Earth</strong> are a receiver (cyan) and a clock (grey). The clock on the ground is the reference that later pictures compare a satellite&rsquo;s clock with.
      <br />
      <strong>Look at:</strong> the cyan line from the satellite to the receiver. <strong>What it means:</strong> the signal carries the satellite&rsquo;s clock time, and the receiver turns the
      travel time into a distance. <strong>Why it matters:</strong> the satellite&rsquo;s clock is the only thing that tells the receiver when the signal was sent, so the whole system rests on that
      clock being right.
      <br />
      <strong>Look at:</strong> the three rings. <strong>What it means:</strong> these are the three orbits in Part 1: about {ORBIT_PRESETS_KM.iss} km, about{' '}
      {ORBIT_PRESETS_KM.gps.toLocaleString('en-US')} km and about {ORBIT_PRESETS_KM.geostationary.toLocaleString('en-US')} km. <strong>Why it matters:</strong> the page asks how a clock changes as
      the orbit gets higher, so you need to know what low, GPS and very high look like.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a drawing made for this page. It is not a photograph and not a measurement, and it carries no guess
      mark.
    </div>
  )
}

// ---- the tutor's comparison drawing: how closely three real tests matched the prediction (log scale, shorter is closer) ----
const X0 = 40
const X1 = 680
const LOG_MIN = -3 // 0.001 percent
const LOG_MAX = 1 // 10 percent
const barLength = (percent: number) => ((Math.log10(percent) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (X1 - X0)

export function TestsComparisonDrawing() {
  const t = realTestNumbers()
  const [nts2, gpa, galileo] = t.barPercents
  const rows = [
    { label: `NTS-2, 1977: the two effects together, ${fmtPercent(nts2)} percent apart`, percent: nts2 },
    { label: `Gravity Probe A, 1976: the height effect, within ${fmtPercent(gpa)} percent`, percent: gpa },
    { label: `Two Galileo satellites, 2018: the height effect, within ${fmtPercent(galileo)} percent`, percent: galileo },
  ]
  const ticks = [0.001, 0.01, 0.1, 1, 10]
  return (
    <svg
      viewBox="0 0 720 320"
      role="img"
      aria-label={`Three bars on a scale that goes up by a factor of ten at each step, showing how closely three tests matched Einstein's prediction. A shorter bar is a closer match. NTS-2 in 1977: ${fmtPercent(nts2)} percent apart. Gravity Probe A in 1976: within ${fmtPercent(gpa)} percent. Two Galileo satellites in 2018: within ${fmtPercent(galileo)} percent.`}
      style={{ ...svgStyle, maxWidth: '720px' }}
    >
      <rect x={0} y={0} width={720} height={320} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        How closely three tests matched the prediction (shorter is closer)
      </text>
      {rows.map((r, i) => {
        const y = 52 + i * 70
        return (
          <g key={r.label}>
            <text x={X0} y={y} fontSize="13" fill={TEXT_COLOR}>
              {r.label}
            </text>
            <rect x={X0} y={y + 10} width={barLength(r.percent)} height={22} fill={BAR_COLOR} rx={3} />
          </g>
        )
      })}
      <line x1={X0} y1={262} x2={X1} y2={262} stroke={MUTED_COLOR} strokeWidth={1.5} />
      {ticks.map((p) => (
        <g key={p}>
          <line x1={X0 + barLength(p)} y1={258} x2={X0 + barLength(p)} y2={266} stroke={MUTED_COLOR} strokeWidth={1.5} />
          <line x1={X0 + barLength(p)} y1={44} x2={X0 + barLength(p)} y2={258} stroke={MUTED_COLOR} strokeWidth={0.5} strokeDasharray="2 4" />
          <text x={X0 + barLength(p)} y={282} fontSize="12" fill={TEXT_COLOR} textAnchor="middle">
            {p} %
          </text>
        </g>
      ))}
      <text x={X0} y={306} fontSize="12" fill={MUTED_COLOR}>
        How far from the prediction (percent). Each step to the right is ten times more.
      </text>
    </svg>
  )
}

export function TestsComparisonCaption() {
  const t = realTestNumbers()
  const [nts2, gpa, galileo] = t.barPercents
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> Each bar shows how far from Einstein&rsquo;s prediction a test could still be, as a percentage. A shorter bar means a closer match. The scale goes up by
      a factor of ten at each step, so a bar one step shorter is ten times closer.
      <br />
      &bull; <strong>The first bar</strong> is the gap between what NTS-2 measured and what was predicted. <strong>The other two</strong> are the give-or-take of the measurement. They answer slightly
      different questions, so compare them as a rough guide only.
      <br />
      <strong>Look at:</strong> the first bar against the third. <strong>What it means:</strong> the 1977 satellite matched to about {fmtPercent(nts2)} percent; the 2018 satellites to about{' '}
      {fmtPercent(galileo)} percent, roughly {Math.round(t.galileoOverNts2 / 10) * 10} times closer ({nts2.toFixed(3)} &divide; {galileo.toFixed(5)}). <strong>Why it matters:</strong> the idea was tested in
      orbit from the very first GPS-type clock, and the tests have only got more exact.
      <br />
      <strong>Look at:</strong> the middle bar. <strong>What it means:</strong> a 1976 rocket test, {fmtPercent(gpa)} percent. <strong>Why it matters:</strong> it stood as the best test for more than
      40 years, until the Galileo satellites went into the wrong orbit.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> the percentages are the published results of the three tests (Ashby 2003; ESA and Delva et al. 2018).{' '}
      <em>Calculated here:</em> the bar lengths, the percentages and the factor of about {Math.round(t.galileoOverNts2 / 10) * 10}. <em>Imagined:</em> nothing. It carries no guess mark.
    </div>
  )
}
