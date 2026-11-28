import { useState } from 'react'
import type { CSSProperties } from 'react'
import {
  LIGO_SMALLEST_DETECTABLE_METRES,
  PROTON_WIDTH_METRES,
  detectorTable,
  frequencyBands,
  lightTravelMilliseconds,
  ligoHistory,
  sizeLadder,
  skyPatches,
  tenMillisecondRule,
  LIGO_SITES_APART_KM,
  REAL_STRAIN,
} from '../physics/gravitationalWaveExperiment'
import type { SizeLadderKey } from '../physics/gravitationalWaveExperiment'
import { MUTED_COLOR, TEXT_COLOR, YOURS_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Gravitational Waves, Experiment 1: the drawings and the two interactive elements of the field guide
// (docs/audit/gravitational-waves/01-field-guide-draft-wording.md, approved by the owner on 2026-11-28 with "all defaults"). Every number comes
// from the physics module (CLAUDE.md §9). White is the learner's guess and nothing else (§14), so nothing here is white; pink is the learner's
// own choice in the two interactive elements. The guide sits after the tutor's explanation (§12).

export const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const BACK = '#0b1020'
const SKY = '#38bdf8'
const AMBER = '#f59e0b'
const TEAL = '#2dd4bf'
const VIOLET = '#a78bfa'
const halo = { stroke: BACK, strokeWidth: 4, paintOrder: 'stroke' } as const

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = (n: number) => `${n < 0 ? '⁻' : ''}${String(Math.abs(n)).replace(/\d/g, (d) => SUP[Number(d)])}`
// 4e-18 -> "4.0 × 10⁻¹⁸"
export const sci = (x: number, digits = 1) => {
  const e = Math.floor(Math.log10(Math.abs(x)))
  const m = x / 10 ** e
  return `${m.toFixed(digits)} × 10${sup(e)}`
}

// ---------------- 2. the timeline ----------------
export function TimelineDrawing() {
  const h = ligoHistory()
  const rowH = 30
  const top = 56
  const height = top + h.steps.length * rowH + 28
  return (
    <svg
      viewBox={`0 0 700 ${height}`}
      role="img"
      aria-label={`A timeline from ${h.steps[0].start} to ${h.steps[h.steps.length - 1].start}. ${h.steps.map((s) => `${s.start}${s.end ? ' to ' + s.end : ''}: ${s.label}`).join('. ')}. It is ${h.yearsFromPredictionToDetection} years from the prediction to the detection and ${h.yearsFromJointPlanToDetection} years from the joint plan to the detection.`}
      style={{ ...svgStyle, maxWidth: '700px' }}
    >
      <rect x={0} y={0} width={700} height={height} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        From a prediction to a detection: {h.yearsFromPredictionToDetection} years
      </text>
      <line x1={150} y1={top - 10} x2={150} y2={height - 24} stroke={MUTED_COLOR} strokeWidth={2} />
      {h.steps.map((s, i) => {
        const y = top + i * rowH
        const span = s.end !== undefined
        const color = s.start === 1916 ? AMBER : s.start === 2015 ? TEAL : span ? VIOLET : SKY
        return (
          <g key={`${s.start}-${s.label}`}>
            <text x={130} y={y + 4} fontSize="13" fontWeight="bold" fill={color} textAnchor="end" {...halo}>
              {s.start}
              {span ? `–${s.end}` : ''}
            </text>
            {span ? <rect x={144} y={y - 7} width={12} height={14} rx={3} fill={color} /> : <circle cx={150} cy={y} r={6} fill={color} />}
            <text x={170} y={y + 4} fontSize="13" fill={TEXT_COLOR}>
              {s.label}
            </text>
          </g>
        )
      })}
      <text x={16} y={height - 8} fontSize="12" fill={MUTED_COLOR}>
        Not to scale: the steps are spaced evenly, not by the years between them. {h.yearsFromJointPlanToDetection} years passed from 1984 to 2015.
      </text>
    </svg>
  )
}

export function TimelineCaption() {
  const h = ligoHistory()
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> It lists the main steps in building LIGO, top to bottom, earliest first, from the history written by Kip Thorne and Rainer Weiss. <strong>A round dot</strong> is a single year; <strong>a violet bar</strong> is a stretch of years. The amber dot is Einstein&rsquo;s prediction and the teal dot is
      the detection. The steps are spaced evenly, so the gaps between them are not to scale.
      <br />
      <strong>Look at:</strong> the amber dot at the top and the teal dot at the bottom. <strong>What it means:</strong> {h.yearsFromPredictionToDetection} years passed between them (2015 &minus; 1916). <strong>Why it matters:</strong> the idea was far ahead of any machine that could test it.
      <br />
      <strong>Look at:</strong> the violet bar marked 2005&ndash;2010. <strong>What it means:</strong> the first LIGO instruments searched for years and found no waves. <strong>Why it matters:</strong> the discovery needed the Advanced LIGO upgrade, paid for from 2008, and was not a matter of simply waiting.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> the dates are from Thorne and Weiss, &ldquo;A Brief History of LIGO&rdquo; (Caltech, 16 February 2016). <em>Calculated here:</em> the {h.yearsFromPredictionToDetection} and the {h.yearsFromJointPlanToDetection} years. It carries no guess mark.
    </div>
  )
}

// ---------------- 3. arm lengths to scale ----------------
export function ArmLengthChart() {
  const rows = detectorTable()
  const unit = 110 // pixels per km
  return (
    <svg
      viewBox="0 0 640 300"
      role="img"
      aria-label={`Bars drawn to scale showing each detector's arm length: ${rows.map((r) => `${r.name} ${r.armKm} kilometres${r.planned ? ' (planned)' : ''}`).join(', ')}.`}
      style={{ ...svgStyle, maxWidth: '640px' }}
    >
      <rect x={0} y={0} width={640} height={300} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        Arm lengths, drawn to scale
      </text>
      {rows.map((r, i) => {
        const y = 50 + i * 38
        return (
          <g key={r.name}>
            <text x={16} y={y + 16} fontSize="13" fill={TEXT_COLOR}>
              {r.name}
            </text>
            <rect x={150} y={y} width={r.armKm * unit} height={22} rx={3} fill={r.planned ? 'none' : SKY} stroke={SKY} strokeWidth={2} strokeDasharray={r.planned ? '6 4' : undefined} opacity={r.planned ? 0.9 : 1} />
            <text x={150 + r.armKm * unit + 8} y={y + 16} fontSize="12" fill={MUTED_COLOR}>
              {r.armKm} km{r.planned ? ' (planned)' : ''}
            </text>
          </g>
        )
      })}
      <text x={16} y={290} fontSize="12" fill={MUTED_COLOR}>
        Each bar is one arm. The dashed bar is a detector that has been approved but not built yet.
      </text>
    </svg>
  )
}

export function ArmLengthCaption() {
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> Each bar is the length of one arm of a detector, drawn to the same scale so you can compare them. <strong>A solid bar</strong> is a detector that exists; <strong>the dashed bar</strong> is LIGO-India, which has been approved but is not yet built.
      <br />
      <strong>Look at:</strong> the short bar at the bottom of the solid ones. <strong>What it means:</strong> GEO600&rsquo;s arms are 0.6 km, a fraction of LIGO&rsquo;s 4 km. <strong>Why it matters:</strong> a longer arm gives a bigger change in length for the same wave, which is why the best detectors are the longest.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> the arm lengths come from the detectors&rsquo; own pages and from LIGO Lab. <em>Imagined for explanation:</em> the bars are a drawing made for this page. It carries no guess mark.
    </div>
  )
}

// ---------------- 8. the patch of sky ----------------
const SKY_LOG_MIN = 0.5
const SKY_LOG_MAX = 4.8
export function SkyPatchChart() {
  const rows = skyPatches()
  const w = 380
  const x = (sq: number) => ((Math.log10(sq) - SKY_LOG_MIN) / (SKY_LOG_MAX - SKY_LOG_MIN)) * w
  const fmt = (v: number) => (v >= 100 ? Math.round(v).toLocaleString('en-US') : String(v))
  const pct = (p: number) => (p >= 10 ? p.toFixed(0) : p >= 1 ? p.toFixed(1) : p >= 0.1 ? p.toFixed(2) : p.toFixed(3))
  return (
    <svg
      viewBox="0 0 700 330"
      role="img"
      aria-label={`Bars on a scale that goes up by a factor of ten at each step, showing how big a patch of sky a signal can be placed in: ${rows.map((r) => `${r.label} ${fmt(r.squareDegrees)} square degrees, ${pct(r.percentOfSky)} percent of the sky`).join('; ')}. Shorter is better.`}
      style={{ ...svgStyle, maxWidth: '700px' }}
    >
      <rect x={0} y={0} width={700} height={330} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        How big a patch of sky a signal can be placed in (shorter is better)
      </text>
      {rows.map((r, i) => {
        const y = 52 + i * 46
        const color = i === 0 ? MUTED_COLOR : i === rows.length - 1 ? TEAL : SKY
        return (
          <g key={r.label}>
            <text x={40} y={y} fontSize="13" fill={TEXT_COLOR}>
              {r.label}
            </text>
            <rect x={40} y={y + 8} width={x(r.squareDegrees)} height={20} rx={3} fill={color} />
            <text x={40 + x(r.squareDegrees) + 8} y={y + 23} fontSize="12" fill={MUTED_COLOR}>
              {fmt(r.squareDegrees)} sq. deg. ({pct(r.percentOfSky)} % of the sky)
            </text>
          </g>
        )
      })}
      <text x={16} y={318} fontSize="12" fill={MUTED_COLOR}>
        Each step to the right is ten times more. 1 square degree is a patch of sky about 1 degree on a side.
      </text>
    </svg>
  )
}

export function SkyPatchCaption() {
  const rows = skyPatches()
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> Each bar is the area of sky in which scientists could say a signal came from, in square degrees. The top (grey) bar is the whole sky. <strong>A shorter bar means a better fix.</strong> The scale goes up by a factor of ten at each step.
      <br />
      <strong>Look at:</strong> the second and third bars. <strong>What it means:</strong> two detectors can only narrow a signal to between {rows[2].squareDegrees} and {rows[1].squareDegrees.toLocaleString('en-US')} square degrees, between {rows[2].percentOfSky.toFixed(2)} and {rows[1].percentOfSky.toFixed(1)} percent of the sky. <strong>Why it matters:</strong> that is a big
      area to point a telescope at.
      <br />
      <strong>Look at:</strong> the last two bars. <strong>What it means:</strong> LIGO says adding LIGO-India would bring the patch to about {rows[3].squareDegrees} square degrees, and the best fix so far (GW240615, three detectors) was {rows[4].squareDegrees}. <strong>Why it matters:</strong> every extra detector sharpens the fix, which is why more are being built.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> the 1,000, 100, 10 and 6 square degrees are LIGO&rsquo;s quoted figures. <em>Calculated here:</em> the whole sky (4&pi; &times; (180 &divide; &pi;)&sup2; = {Math.round(rows[0].squareDegrees).toLocaleString('en-US')}) and every percentage. It carries no guess mark.
    </div>
  )
}

// ---------------- 9. the three pitches ----------------
const F_LOG_MIN = -10
const F_LOG_MAX = 4
export function FrequencyBandChart() {
  const bands = frequencyBands()
  const w = 600
  const x = (hz: number) => ((Math.log10(hz) - F_LOG_MIN) / (F_LOG_MAX - F_LOG_MIN)) * w
  const colors = { ground: SKY, lisa: AMBER, pta: VIOLET } as const
  const ticks = [-9, -6, -3, 0, 3]
  return (
    <svg
      viewBox="0 0 700 290"
      role="img"
      aria-label={`Three bars on a scale of frequency in hertz that goes up by a factor of a thousand at each tick: ${bands.map((b) => `${b.label}, from ${b.minHz.toExponential(1)} to ${b.maxHz.toExponential(1)} hertz`).join('; ')}.`}
      style={{ ...svgStyle, maxWidth: '700px' }}
    >
      <rect x={0} y={0} width={700} height={290} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        Three kinds of detector, three kinds of &ldquo;pitch&rdquo;
      </text>
      {bands
        .slice()
        .reverse()
        .map((b, i) => {
          const y = 52 + i * 62
          return (
            <g key={b.key}>
              <text x={50} y={y} fontSize="13" fill={TEXT_COLOR}>
                {b.label}
              </text>
              <rect x={50 + x(b.minHz)} y={y + 8} width={Math.max(6, x(b.maxHz) - x(b.minHz))} height={22} rx={3} fill={colors[b.key]} />
            </g>
          )
        })}
      <line x1={50} y1={246} x2={50 + w} y2={246} stroke={MUTED_COLOR} strokeWidth={1.5} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={50 + x(10 ** t)} y1={242} x2={50 + x(10 ** t)} y2={250} stroke={MUTED_COLOR} strokeWidth={1.5} />
          <line x1={50 + x(10 ** t)} y1={46} x2={50 + x(10 ** t)} y2={242} stroke={MUTED_COLOR} strokeWidth={0.5} strokeDasharray="2 4" />
          <text x={50 + x(10 ** t)} y={264} fontSize="12" fill={TEXT_COLOR} textAnchor="middle">
            10{sup(t)} Hz
          </text>
        </g>
      ))}
      <text x={50} y={282} fontSize="12" fill={MUTED_COLOR}>
        Frequency: how many waves pass each second. To the left is slower and longer, to the right faster and shorter.
      </text>
    </svg>
  )
}

export function FrequencyBandCaption() {
  const [ground, lisa, pta] = frequencyBands()
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> Each bar is the range of &ldquo;pitch&rdquo; one kind of detector can feel. <strong>Hertz (Hz)</strong> means waves per second; 1 Hz is one wave a second, and 10&#8315;&#8313; Hz is one wave every thirty years or so. <strong>The scale goes up by a factor of a thousand at each tick</strong>, so the bars are very far
      apart.
      <br />
      <strong>Look at:</strong> the three bars. <strong>What it means:</strong> the ground detectors feel {ground.minHz} to {ground.maxHz.toLocaleString('en-US')} Hz, LISA would feel about {sci(lisa.minHz, 0)} to {lisa.maxHz} Hz and pulsar timing about {sci(pta.minHz, 0)} to {sci(pta.maxHz, 0)} Hz. They do not overlap. <strong>Why it matters:</strong> like different telescopes for different colours of
      light, each kind of detector sees different sources.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> the ground range is from a LIGO educators&rsquo; guide; the &ldquo;seconds to hours&rdquo; (ESA) and &ldquo;months to decades&rdquo; (NANOGrav) are the pages&rsquo; own wording. <em>Calculated here:</em> the LISA and pulsar-timing ranges in hertz (taking &ldquo;several hours&rdquo; as 3 hours and &ldquo;decades&rdquo; as
      30 years). It carries no guess mark.
    </div>
  )
}

// ---------------- 5. interactive: the size ladder ----------------
const L_MIN = -20
const L_MAX = -3
export function SizeLadder() {
  const [key, setKey] = useState<SizeLadderKey>('ligo')
  const ladder = sizeLadder()
  const chosen = ladder.find((e) => e.key === key) ?? ladder[0]
  const w = 560
  const x = (m: number) => ((Math.log10(m) - L_MIN) / (L_MAX - L_MIN)) * w
  const ticks = [-20, -17, -14, -11, -8, -5]
  return (
    <div style={{ marginBottom: '1rem' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold', fontSize: '0.9375rem' }}>Pick a length:</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.75rem' }}>
        {ladder.map((e) => (
          <button
            key={e.key}
            type="button"
            onClick={() => setKey(e.key)}
            aria-pressed={e.key === key}
            className="toggle-button"
            style={{ fontWeight: e.key === key ? 700 : 500, outline: e.key === key ? `2px solid ${YOURS_COLOR}` : undefined }}
          >
            {e.label}
          </button>
        ))}
      </div>
      <p style={{ margin: '0 0 0.5rem', fontSize: '0.9375rem' }} role="status">
        A strain of 10{sup(Math.round(Math.log10(REAL_STRAIN)))} changes <strong>{chosen.label}</strong> ({sci(chosen.lengthMetres)} metres) by <strong>{sci(chosen.changeMetres)} metres</strong>
        {chosen.key === 'star' ? ', about 0.04 millimetres' : ''}.
      </p>
      <svg
        viewBox="0 0 700 150"
        role="img"
        aria-label={`A log scale of length in metres from 10 to the minus 20 to 10 to the minus 3. Two marks: LIGO's stated smallest detectable change, ${LIGO_SMALLEST_DETECTABLE_METRES} metres, and the width of a proton, about ${PROTON_WIDTH_METRES} metres. A pink marker shows the change for the chosen length: ${chosen.changeMetres.toExponential(1)} metres.`}
        style={{ ...svgStyle, maxWidth: '700px' }}
      >
        <rect x={0} y={0} width={700} height={150} fill={BACK} rx={8} />
        <line x1={70} y1={96} x2={70 + w} y2={96} stroke={MUTED_COLOR} strokeWidth={1.5} />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={70 + x(10 ** t)} y1={92} x2={70 + x(10 ** t)} y2={100} stroke={MUTED_COLOR} strokeWidth={1.5} />
            <text x={70 + x(10 ** t)} y={116} fontSize="12" fill={TEXT_COLOR} textAnchor="middle">
              10{sup(t)} m
            </text>
          </g>
        ))}
        <line x1={70 + x(LIGO_SMALLEST_DETECTABLE_METRES)} y1={66} x2={70 + x(LIGO_SMALLEST_DETECTABLE_METRES)} y2={96} stroke={TEAL} strokeWidth={2} />
        <text x={70 + x(LIGO_SMALLEST_DETECTABLE_METRES) - 4} y={62} fontSize="12" fill={TEAL} textAnchor="start" {...halo}>
          LIGO&rsquo;s smallest detectable change
        </text>
        <line x1={70 + x(PROTON_WIDTH_METRES)} y1={30} x2={70 + x(PROTON_WIDTH_METRES)} y2={96} stroke={AMBER} strokeWidth={2} />
        <text x={70 + x(PROTON_WIDTH_METRES) + 6} y={36} fontSize="12" fill={AMBER} {...halo}>
          a proton&rsquo;s width
        </text>
        <circle cx={70 + x(chosen.changeMetres)} cy={96} r={8} fill={YOURS_COLOR} stroke={BACK} strokeWidth={2} />
        <text x={70 + x(chosen.changeMetres)} y={76} fontSize="13" fontWeight="bold" fill={YOURS_COLOR} textAnchor="middle" {...halo}>
          your choice
        </text>
        <text x={16} y={140} fontSize="12" fill={MUTED_COLOR}>
          Each step is a factor of a thousand. The pink dot moves when you pick another length.
        </text>
      </svg>
      <div style={captionStyle}>
        <strong>How to read this drawing.</strong> The line is a scale of tiny lengths in metres, going up by a factor of a thousand at each tick. <strong>The teal line</strong> is the smallest change LIGO says it can detect. <strong>The amber line</strong> is about the width of a proton. <strong>The pink dot</strong> is how much a wave of
        strain 10{sup(Math.round(Math.log10(REAL_STRAIN)))} changes the length you picked. It is pink because it follows your choice.
        <br />
        <strong>Look at:</strong> the pink dot for LIGO&rsquo;s arm, against the teal line. <strong>What it means:</strong> the change is {Math.round(ladder[0].changeMetres / LIGO_SMALLEST_DETECTABLE_METRES)} times bigger than LIGO&rsquo;s stated limit. <strong>Why it matters:</strong> it is tiny, but within what the detector can sense.
        <br />
        <strong>Look at:</strong> how the dot moves right as the length grows. <strong>What it means:</strong> the same wave changes a longer length by more, in proportion. <strong>Why it matters:</strong> this is why detectors have long arms, and why LISA&rsquo;s 2.5 million km arms are planned.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> LIGO&rsquo;s arm and limit, and LISA&rsquo;s arm (ESA). <em>Standard figures, no source read here:</em> Earth&rsquo;s width, the nearest star&rsquo;s distance and a proton&rsquo;s width. <em>Calculated here:</em> every change (strain &times; length). The pink dot is your choice and nothing white is a guess.
      </div>
    </div>
  )
}

// ---------------- 6. interactive: the 10 millisecond rule ----------------
const RULE_MAX = 20
export function TenMillisecondRule() {
  const [gap, setGap] = useState(4)
  const rule = tenMillisecondRule(gap)
  const w = 560
  const x = (ms: number) => (ms / RULE_MAX) * w
  const limit = rule.limitMilliseconds
  return (
    <div style={{ marginBottom: '1rem' }}>
      <label htmlFor="gw-gap" style={{ display: 'block', margin: '0 0 0.25rem', fontWeight: 'bold', fontSize: '0.9375rem' }}>
        The gap between the two detectors&rsquo; signals: {gap.toFixed(1)} milliseconds
      </label>
      <input id="gw-gap" type="range" min={0} max={RULE_MAX} step={0.1} value={gap} onChange={(e) => setGap(Number(e.target.value))} style={{ width: 'min(100%, 560px)' }} />
      <p style={{ margin: '0.5rem 0', fontSize: '0.9375rem' }} role="status">
        {rule.kept ? (
          <strong style={{ color: '#15803d' }}>Kept: a gravitational wave could have caused a gap this small.</strong>
        ) : (
          <strong style={{ color: '#b91c1c' }}>Thrown out: a wave could not have caused a gap this big.</strong>
        )}{' '}
        The most that light (and so a wave) can take to go between the sites is {LIGO_SITES_APART_KM.toLocaleString('en-US')} km &divide; 299,792 km/s = {lightTravelMilliseconds(LIGO_SITES_APART_KM).toFixed(2)} ms.
      </p>
      <svg
        viewBox="0 0 700 120"
        role="img"
        aria-label={`A scale from 0 to 20 milliseconds. A teal line marks the limit, ${limit.toFixed(2)} milliseconds. A pink marker shows your gap, ${gap.toFixed(1)} milliseconds, which is ${rule.kept ? 'inside the limit, so the signal is kept' : 'past the limit, so the signal is thrown out'}.`}
        style={{ ...svgStyle, maxWidth: '700px' }}
      >
        <rect x={0} y={0} width={700} height={120} fill={BACK} rx={8} />
        <rect x={70} y={58} width={x(limit)} height={16} fill={TEAL} opacity={0.35} />
        <rect x={70 + x(limit)} y={58} width={w - x(limit)} height={16} fill="#f87171" opacity={0.25} />
        <line x1={70} y1={66} x2={70 + w} y2={66} stroke={MUTED_COLOR} strokeWidth={1.5} />
        {[0, 5, 10, 15, 20].map((t) => (
          <g key={t}>
            <line x1={70 + x(t)} y1={62} x2={70 + x(t)} y2={70} stroke={MUTED_COLOR} strokeWidth={1.5} />
            <text x={70 + x(t)} y={96} fontSize="12" fill={TEXT_COLOR} textAnchor="middle">
              {t} ms
            </text>
          </g>
        ))}
        <line x1={70 + x(limit)} y1={34} x2={70 + x(limit)} y2={66} stroke={TEAL} strokeWidth={2} />
        <text x={70 + x(limit)} y={28} fontSize="12" fill={TEAL} textAnchor="middle" {...halo}>
          limit {limit.toFixed(2)} ms
        </text>
        <circle cx={70 + x(gap)} cy={66} r={8} fill={YOURS_COLOR} stroke={BACK} strokeWidth={2} />
        <text x={16} y={114} fontSize="12" fill={MUTED_COLOR}>
          Green zone: kept. Red zone: thrown out. The pink dot is your gap.
        </text>
      </svg>
      <div style={captionStyle}>
        <strong>How to read this drawing.</strong> The line is the time between the same signal reaching the two LIGO detectors. <strong>The teal line</strong> is the limit: the time light takes to go from one site to the other. <strong>The green side</strong> is gaps a wave could cause; <strong>the red side</strong> is gaps it could not. <strong>The pink dot</strong> is your slider.
        <br />
        <strong>Look at:</strong> the dot as you drag it across the teal line. <strong>What it means:</strong> a gap up to {limit.toFixed(2)} ms is kept and a longer one is thrown out. <strong>Why it matters:</strong> nothing travels faster than light, so a signal that seems to jump between the sites too quickly must be noise.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the sites&rsquo; distance (LIGO Lab) and the rule (&ldquo;about 10 milliseconds&rdquo;). <em>Calculated here:</em> the {limit.toFixed(2)} ms limit. The pink dot is your choice and nothing white is a guess. (Experiment 6 uses the real arrival times to find a direction.)
      </div>
    </div>
  )
}
