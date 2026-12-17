import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  BLACK_HOLE_PRESETS,
  LADDER_SLIDER,
  S2_CLOSEST_APPROACH_HORIZON_RADII,
  exactSlowingFactor,
  fractionSlowerAt,
  fractionSlowerSimple,
  ladderSliderDistance,
  nearestLadderPlace,
  secondsLostPerDay,
  slowingAtKm,
  slowingLadder,
} from '../physics/timeNearBlackHoleExperiment'
import type { LadderBasis, LadderPlace } from '../physics/timeNearBlackHoleExperiment'
import { S301_CLOSEST_APPROACH_KM, S301_PERIOD_YEARS, S301_TOP_SPEED_KM_PER_S, s301TopSpeedFractionOfLight } from '../physics/orbitsNearBlackHoleExperiment'
import { KM_PER_AU } from '../physics/blackHoleSizeExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Black Holes, Experiment 2: "The Time Near a Black Hole field guide" (Step 10, 17 December 2026), shown after the tutor's explanation so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/02-fieldguide-draft-wording.md
// (owner's standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). Two ESO pictures are shown, both
// under ESO's CC BY 4.0 (read 17 December 2026), unaltered. ESO's pages eso1825 and eso2612 and the NASA article were read as raw text.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
const PRESET_SGR = BLACK_HOLE_PRESETS.find((p) => p.id === 'sgr-a-star')!
const ESO_SGR_MASS = 4e6 // ESO's "four-million-Solar-mass" (eso2612)

const MEASURED = '#2dd4bf'
const CALCULATED = '#a78bfa'
const PAGE = '#fbbf24'
const HORIZON = '#fb7185'
const EXACT = '#60a5fa'
const SIMPLE = '#fb923c'
const TRIAL = '#f472b6'

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const sup = (n: number) => String(Math.abs(n)).split('').map((c) => SUP[Number(c)]).join('')
// A share (0 to 1) written plainly: as a percent when it is big enough to read, as "m × 10⁻ⁿ" when it is tiny.
export function shareText(share: number): string {
  if (share >= 0.9995) return '100%'
  if (share >= 0.001) return `${fmt(share * 100, share >= 0.1 ? 0 : share >= 0.01 ? 1 : 2)}%`
  const exp = Math.floor(Math.log10(share))
  const mantissa = share / 10 ** exp
  return `${fmt(mantissa, 1)} × 10⁻${sup(-exp)}`
}
// Seconds written in the unit that reads best.
export function secondsText(s: number): string {
  if (s >= 100) return `${fmt(s)} seconds`
  if (s >= 1) return `${fmt(s, 1)} seconds`
  if (s >= 0.001) return `${fmt(s, 2)} of a second`
  if (s >= 1e-6) return `${fmt(s * 1e6, 1)} millionths of a second`
  return `${fmt(s * 1e9, 1)} billionths of a second`
}
const basisName: Record<LadderBasis, string> = { measured: 'Measured', calculated: 'Calculated here', page: 'This page’s thought experiment', horizon: 'The formula’s limit' }
const basisColor: Record<LadderBasis, string> = { measured: MEASURED, calculated: CALCULATED, page: PAGE, horizon: HORIZON }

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
  const text =
    kind === 'measured'
      ? 'Real measurements and records, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own picture, "How deep have we looked?" ----
const W = { left: 96, right: 716, top: 64, bottom: 330, maxLogD: 9.2, minLogF: -10 }
const px = (d: number) => W.left + (Math.log10(d) / W.maxLogD) * (W.right - W.left)
const py = (f: number) => W.top + (Math.log10(f) / W.minLogF) * (W.bottom - W.top)
const labelOffset: Record<LadderPlace['id'], { dx: number; dy: number; anchor: 'start' | 'end' }> = {
  horizon: { dx: 12, dy: -10, anchor: 'start' },
  'part-one': { dx: 12, dy: 4, anchor: 'start' },
  'neutron-star': { dx: 12, dy: -4, anchor: 'start' },
  s301: { dx: 12, dy: -8, anchor: 'start' },
  s2: { dx: 12, dy: -8, anchor: 'start' },
  sun: { dx: 12, dy: -8, anchor: 'start' },
  earth: { dx: -12, dy: -10, anchor: 'end' },
}

function DepthChart({ places, trialDistance }: { places: LadderPlace[]; trialDistance: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const N = 140
  const exactPts: string[] = []
  const simplePts: string[] = []
  for (let i = 0; i <= N; i++) {
    const d = 10 ** ((i / N) * W.maxLogD)
    exactPts.push(`${px(d).toFixed(1)},${py(fractionSlowerAt(d)).toFixed(1)}`)
    simplePts.push(`${px(d).toFixed(1)},${py(fractionSlowerSimple(d)).toFixed(1)}`)
  }
  const xTicks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  const yTicks = [0, -2, -4, -6, -8, -10]
  const trialF = fractionSlowerAt(trialDistance)
  const alt = `A graph on logarithmic scales. Across the bottom: how far a clock is from a black hole, in horizon radii, from 1 to a billion. Up the side: how much slower it ticks than a far-away clock, as a share, from 1 (stopped) down to one ten-billionth. A solid blue line, the exact formula, slopes down from the top left. A dashed orange line, the simple formula, lies below it near the horizon and joins it far away. Marked places, from the horizon outwards: ${places.map((p) => `${p.label} at ${fmt(p.distanceInHorizonRadii, p.distanceInHorizonRadii < 10 ? 2 : 0)} radii, slower by ${shareText(p.fractionSlower)}`).join('; ')}.`
  return (
    <svg viewBox="0 0 760 430" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How much slower does a clock tick, and where have we looked?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Both scales jump by ten times at each line. A clock at rest, compared with a far-away clock. Dots: teal measured, violet calculated here.</text>
      {yTicks.map((t) => (
        <g key={t}>
          <line x1={W.left} y1={py(10 ** t)} x2={W.right} y2={py(10 ** t)} stroke="#1e293b" />
          <text x={W.left - 8} y={py(10 ** t) + 4} fill={muted} fontSize={10} textAnchor="end">{t === 0 ? '1 (stopped)' : `10⁻${sup(-t)}`}</text>
        </g>
      ))}
      {xTicks.map((t) => (
        <g key={t}>
          <line x1={px(10 ** t)} y1={W.top} x2={px(10 ** t)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(10 ** t)} y={W.bottom + 16} fill={muted} fontSize={10} textAnchor="middle">{t === 0 ? '1' : `10${sup(t)}`}</text>
        </g>
      ))}
      <line x1={W.left} y1={W.bottom} x2={W.right} y2={W.bottom} stroke={muted} />
      <line x1={W.left} y1={W.top} x2={W.left} y2={W.bottom} stroke={muted} />
      <text x={(W.left + W.right) / 2} y={W.bottom + 36} fill={muted} fontSize={11} textAnchor="middle">distance from the black hole’s centre, in horizon radii (the horizon is at 1; farther is to the right)</text>
      <text x={16} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} transform={`rotate(-90 16 ${(W.top + W.bottom) / 2})`} textAnchor="middle">how much slower (share of the normal rate)</text>
      <polyline points={simplePts.join(' ')} fill="none" stroke={SIMPLE} strokeWidth={2} strokeDasharray="6 4" />
      <polyline points={exactPts.join(' ')} fill="none" stroke={EXACT} strokeWidth={2.5} />
      <line x1={px(trialDistance)} y1={W.top} x2={px(trialDistance)} y2={W.bottom} stroke={TRIAL} strokeDasharray="2 4" />
      <circle cx={px(trialDistance)} cy={py(trialF)} r={6} fill="none" stroke={TRIAL} strokeWidth={2.5} />
      <text x={px(trialDistance) + (px(trialDistance) > 600 ? -10 : 10)} y={W.bottom - 8} fill={TRIAL} fontSize={11} fontWeight="bold" textAnchor={px(trialDistance) > 600 ? 'end' : 'start'}>your trial distance</text>
      {places.map((p) => {
        const o = labelOffset[p.id]
        const x = px(p.distanceInHorizonRadii)
        const y = py(p.fractionSlower)
        return (
          <g key={p.id}>
            <circle cx={x} cy={y} r={5.5} fill={basisColor[p.basis]} stroke="#0f172a" strokeWidth={1.5} />
            <text x={x + o.dx} y={y + o.dy} fill={basisColor[p.basis]} fontSize={11} fontWeight="bold" textAnchor={o.anchor}>{p.label}</text>
          </g>
        )
      })}
      <line x1={W.left + 6} y1={388} x2={W.left + 36} y2={388} stroke={EXACT} strokeWidth={2.5} />
      <text x={W.left + 42} y={392} fill={text} fontSize={11}>exact formula, √(1 − r_s ÷ r)</text>
      <line x1={W.left + 250} y1={388} x2={W.left + 280} y2={388} stroke={SIMPLE} strokeWidth={2} strokeDasharray="6 4" />
      <text x={W.left + 286} y={392} fill={text} fontSize={11}>the simple formula of Gravity 2 and 9</text>
      <circle cx={W.left + 11} cy={410} r={5} fill={MEASURED} />
      <text x={W.left + 22} y={414} fill={text} fontSize={11}>measured (Earth: NIST and GPS; S2: ESO)</text>
      <circle cx={W.left + 280} cy={410} r={5} fill={CALCULATED} />
      <text x={W.left + 291} y={414} fill={text} fontSize={11}>calculated here, not measured</text>
      <circle cx={W.left + 480} cy={410} r={5} fill={PAGE} />
      <text x={W.left + 491} y={414} fill={text} fontSize={11}>Part 1’s clock</text>
    </svg>
  )
}

function DepthSection() {
  const places = slowingLadder(S301_CLOSEST_APPROACH_KM)
  const [exponent, setExponent] = useState<number>(LADDER_SLIDER.startExponent)
  const d = ladderSliderDistance(exponent)
  const f = fractionSlowerAt(d)
  const near = nearestLadderPlace(d, places)
  const place = (id: LadderPlace['id']) => places.find((p) => p.id === id)!
  const s301 = place('s301')
  const earth = place('earth')
  const s2 = place('s2')
  return (
    <>
      <p style={paragraph}>
        Every place you can name has its own number of horizon radii, and the page’s formula turns that number into a slowing. The picture puts the places we have really looked at
        on one chart, next to the ones this page only calculates, so that you can see how far from the horizon our best tests are. It is drawn on two “times ten” scales, because the
        numbers run from one to nearly a billion on the way across and from one to one ten-billionth on the way down.
        (A daily-life comparison: a map of the world with your own street at one end and the far side of the planet at the other. A map that fits both has to shrink distances by a different amount at each end. A scale that goes up by ten times at each line does the same job.)
      </p>
      <DepthChart places={places} trialDistance={d} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Along the bottom</strong> is how far the clock is from the black hole’s centre, in horizon radii (Black Holes 1). The horizon is at 1, at the left edge. Each line to the right is ten times farther than the one before; the last is a billion.</li>
          <li><strong>Up the side</strong> is how much slower the clock ticks than a far-away clock, as a share. 1 at the top means stopped. Each line down is ten times smaller. 10⁻² is one hundredth, which is 1%.</li>
          <li><strong>The solid blue line</strong> is the exact formula from this page. <strong>The dashed orange line</strong> is the simple formula from Gravity 2 and 9, which says the share is 1 ÷ (2 × the distance in radii). Where the dashes are hidden under the blue line, the two agree.</li>
          <li><strong>The teal dots</strong> are places where the effect has been measured: Earth’s surface, from atomic clocks and GPS (the introduction), and S2’s closest approach, from its light (ESO). <strong>The violet dots</strong> are places where we only calculate: a neutron star’s surface, the Sun’s surface, and S301’s closest approach. <strong>The amber dot</strong> is Part 1’s clock. <strong>The rose dot</strong> is the horizon.</li>
          <li><strong>The pink ring and dotted line</strong> follow the slider below, your trial distance.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> S301’s closest approach to Sagittarius A* is {fmt(S301_CLOSEST_APPROACH_KM / 1e9, 2)} billion km (ESO), which is {fmt(s301.distanceInHorizonRadii)} horizon radii of this page’s {fmt(PRESET_SGR.massSolarMasses / 1e6, 1)}-million-Sun black hole: {fmt(S301_CLOSEST_APPROACH_KM / 1e9, 2)} billion ÷ {fmt(slowingAtKm(S301_CLOSEST_APPROACH_KM, PRESET_SGR.massSolarMasses).horizonRadiusKm / 1e6, 1)} million km ≈ {fmt(s301.distanceInHorizonRadii)}. The formula’s factor there is {s301.exactFactor.toFixed(4)}, so a clock held at rest at that distance would tick {shareText(s301.fractionSlower)} slower: {secondsText(s301.secondsLostPerDay)} a day behind a far-away clock (calculated here, 86,400 seconds in a day).</p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The teal dots at the far right (Earth) and in the middle (S2).', means: `Earth’s surface is about ${fmt(earth.distanceInHorizonRadii / 1e6)} million horizon radii out and slows a clock by only ${shareText(earth.fractionSlower)}. S2 at its closest was about ${fmt(S2_CLOSEST_APPROACH_HORIZON_RADII.eso)} radii out (ESO) and its slowing share is ${shareText(s2.fractionSlower)}.`, matters: 'These are the strongest gravity in which the formula has been checked against a measurement, as far as the pages we read say. Even S2 is far from the left edge.' },
            { look: 'The empty stretch between the S2 dot and the horizon at the left.', means: `The formula says that a clock held at 10 radii runs ${shareText(fractionSlowerAt(10))} slow and one at 1.01 radii ${shareText(fractionSlowerAt(1.01))} slow, but nothing in the pages we read measures it there.`, matters: 'The part of the chart this whole page is about, where the slowing is large, is the part nobody has been to. It is a prediction, a strong one, but not yet a measurement.' },
            { look: 'The blue line and the orange dashes, from right to left.', means: `They lie together for most of the chart. At 10 radii they differ by about ${fmt((fractionSlowerAt(10) - fractionSlowerSimple(10)) / fractionSlowerAt(10) * 100, 1)}%, and at the horizon the dashes stop at 0.5 while the blue line reaches 1.`, matters: 'This is why the simple formula was good enough for Earth, the Sun and GPS (all far to the right), and why it cannot be trusted near a black hole.' },
            { look: 'The violet dot for S301.', means: `It is at ${fmt(s301.distanceInHorizonRadii)} radii, about ${fmt(s2.distanceInHorizonRadii / s301.distanceInHorizonRadii, 0)} times closer in than S2 was, with a slowing share of ${shareText(s301.fractionSlower)} against S2’s ${shareText(s2.fractionSlower)}.`, matters: 'It is the closest star to the black hole that anyone has observed. Whether its light will show the stronger effect is not something the pages we read say.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> Earth’s effect (NIST’s clocks, GPS), S2’s redshift and its closest-approach distance (ESO eso1825), S301’s distance (ESO eso2612). <em>Calculated here:</em> every horizon radius, every slowing share, the lost seconds a day, both lines, and every violet dot. <em>Not claimed:</em> that S301’s clock slows by this share. A moving star’s clock is also slowed by its speed (Relativity of Time and Motion 3 and 4), and this page does not add the two together.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a distance (trial values)</p>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          A clock held at rest <strong>{d < 10 ? fmt(d, 3) : fmt(d)} horizon radii</strong> from a black hole
          <input
            type="range"
            min={LADDER_SLIDER.minExponent}
            max={LADDER_SLIDER.maxExponent}
            step={LADDER_SLIDER.step}
            value={exponent}
            onChange={(e) => setExponent(Number(e.target.value))}
            aria-label={`Trial distance, in horizon radii, from ${fmt(ladderSliderDistance(LADDER_SLIDER.minExponent), 3)} to a billion; each step multiplies it by the same amount`}
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          Its slowing factor is <strong>{(1 - f).toFixed(f < 1e-6 ? 10 : 6)}</strong>, which is slower by <strong>{shareText(f)}</strong>. Next to a far-away clock it would fall behind by{' '}
          <strong>{secondsText(secondsLostPerDay(f))}</strong> a day. The nearest marked place on the chart is <strong>{near.label}</strong>.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment: they do not say that a clock could be held at that distance, or that any real place is there. The slider uses the same exact formula as the rest of the page, for a black hole that does not spin.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>The marked places, nearest the horizon first</caption>
          <thead>
            <tr>
              <th style={cell}>Place, and where its figure comes from</th>
              <th style={cell}>Distance (horizon radii)</th>
              <th style={cell}>Slowing factor, and how much slower</th>
              <th style={cell}>Behind a far-away clock, per day</th>
            </tr>
          </thead>
          <tbody>
            {places.map((p) => (
              <tr key={p.id}>
                <td style={cell}>
                  {p.label}
                  <br />
                  <span style={{ color: 'var(--text-muted)' }}>{basisName[p.basis]}</span>
                </td>
                <td style={cell}>{p.distanceInHorizonRadii < 10 ? fmt(p.distanceInHorizonRadii, 2) : fmt(p.distanceInHorizonRadii)}</td>
                <td style={cell}>{p.exactFactor === 0 ? '0' : p.exactFactor.toFixed(p.fractionSlower < 1e-6 ? 10 : 4)}, slower by {shareText(p.fractionSlower)}</td>
                <td style={cell}>{secondsText(p.secondsLostPerDay)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the exact formula applied to each place at rest. <strong>What it means</strong>: even at S301’s closest, the share is {shareText(s301.fractionSlower)}, about {fmt(s301.fractionSlower * 1000, 1)} seconds in every thousand, while Part 1’s clock was slowed to {shareText(place('part-one').fractionSlower)}. <strong>Why it matters</strong>: the interesting part of the formula is the left of the chart, and the places we can observe are far to the right of it. Earth’s and S2’s distances are published; the S2 figure is ESO’s “about 1500”, and the GRAVITY paper’s “~1400” would give {shareText(fractionSlowerAt(S2_CLOSEST_APPROACH_HORIZON_RADII.gravity2018))}.
      </p>
    </>
  )
}

// ---- Section 3: the two ESO pictures ----
function S2Picture() {
  const s2 = slowingLadder(S301_CLOSEST_APPROACH_KM).find((p) => p.id === 's2')!
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/s2-redshift-artwork-eso1825a.jpg`}
        alt="An artist's picture on a black background. A black disc with a thin glowing orange ring around it sits at the top centre, surrounded by a swirl of tiny streaked stars. Below and to the sides, a curved row of seven bright stars. The three at the upper left, upper right and right are white; the two at the lower left are pale orange; the two at the bottom centre are deeper orange and red."
        width={4356}
        height={2774}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>S2 passes the black hole.</strong> ESO says this artist’s impression “shows the path of the star S2 as it passes very close to the supermassive black hole at the centre of the Milky Way”, and that the black hole’s gravity makes the star’s colour shift “slightly to the red”, “an effect of Einstein’s general theory of relativity”.
        <br />
        <em>Credit: ESO/M. Kornmesser. ESO says its images are licensed under Creative Commons Attribution 4.0 (CC BY 4.0) and may be reused with the credit shown in full and unaltered. We used ESO’s “large” JPEG, 4,356 by 2,774 pixels, unaltered; ESO marks it “not AI generated”.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The black disc with the glowing ring</strong> is the black hole, Sagittarius A*, drawn by the artist; the ring is the artist’s glow. <strong>The tiny streaks around it</strong> are background stars. <strong>The row of bright stars</strong> is the star S2 drawn again and again, at different moments on its path past the black hole (not seven different stars). <strong>The colour</strong> of each drawing of S2 shows how red its light is: white is its normal colour, orange and red means the light’s wavelength has been made longer. A <strong>longer wavelength</strong> means a redder colour; this lengthening is what “redshift” means. ESO says the colour effect and the sizes of the objects “have been exaggerated for clarity”.
        <br />
        <strong>A worked moment.</strong> At its closest, S2 was “less than 20 billion kilometres” from the black hole and moved at “in excess of 25 million kilometres per hour” (about 3% of the speed of light), in ESO’s release of 26 July 2018. ESO’s note says that is about 1500 Schwarzschild radii (this page’s “horizon radii”). The formula’s share of slowing there: {shareText(s2.fractionSlower)}, about {fmt(s2.fractionSlower * 100, 3)}% (calculated here).
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the two reddest stars at the bottom. <strong>What it means:</strong> S2’s light, as seen from far away, was stretched while it passed the black hole. In real life the change is far smaller than the artist draws it. <strong>Why it matters:</strong> this is the effect your Part 1 clock showed, seen in starlight: ESO says the stretching “agrees precisely” with what Einstein’s theory predicts.
        <br />
        &bull; <strong>Look at</strong> the white stars at the top left, top right and right. <strong>What it means:</strong> far from the black hole, S2’s colour is normal. <strong>Why it matters:</strong> the change belongs to the place, not to the star, and it grows as the star comes nearer.
        <br />
        &bull; <strong>Look at</strong> the size of the black disc compared with how close the stars come. <strong>What it means:</strong> the picture is not to scale; ESO says so. In real life S2’s closest approach was about 1500 horizon radii away. <strong>Why it matters:</strong> nobody has yet looked from where the picture seems to look.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> S2’s path, speed and the stretching of its light (the GRAVITY collaboration, ESO’s Very Large Telescope, 2018). <em>Drawn by the credited artist:</em> everything you see, including the colours and the sizes. <em>Calculated here:</em> the 1500 radii’s slowing share. <em>Not claimed:</em> that anyone saw this scene.
      </figcaption>
    </figure>
  )
}

function S301Picture() {
  const s301 = slowingAtKm(S301_CLOSEST_APPROACH_KM, PRESET_SGR.massSolarMasses)
  const eso = slowingAtKm(S301_CLOSEST_APPROACH_KM, ESO_SGR_MASS)
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/s301-orbit-eso2612a.jpg`}
        alt="Four square black panels side by side on a dark blue grid, dated 29 July 2021, 4 July 2023, 25 June 2024 and 7 July 2025. In each, a bright white dot labelled SgrA* sits at the lower left, with a long thin ellipse running up to the upper right. A small orange dot labelled S301 sits at a different place along the ellipse in each panel; the part of the ellipse already travelled is a solid white line and the rest is dotted. A few other orange dots are scattered around. Beneath the panels is a small circle labelled Neptune's orbit."
        width={1280}
        height={479}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>S301, the star that comes closest.</strong> ESO’s caption: “S301 orbits Sagittarius A* every 8.7 years. At its closest approach — similar to the distance between the Sun and Saturn — the star moves at more than 8% the speed of light. The size of Neptune’s orbit is shown as a reference.”
        <br />
        <em>Credit: ESO/GRAVITY collaboration, ESO release eso2612 (19 August 2026). CC BY 4.0, with the credit shown in full. We used ESO’s “screen size” JPEG, 1,280 by 479 pixels (the full image is 4,716 by 1,765), unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>Each square</strong> is a view, taken with the GRAVITY instrument, of the sky around the black hole on the date printed above it. <strong>The big white dot labelled SgrA*</strong> is the black hole’s position. <strong>The small orange dot labelled S301</strong> is the star. <strong>The long thin curve</strong> is S301’s orbit. <strong>The solid part</strong> is the path S301 has already covered by that date; <strong>the dotted part</strong> is the path still to come (ESO’s caption). <strong>The other orange dots</strong> are other stars near the black hole. <strong>The small circle under the squares</strong> is the size of Neptune’s orbit, drawn on the same scale as the squares, so that you can judge the distances. One orbit takes {S301_PERIOD_YEARS} years.
        <br />
        <strong>A worked moment.</strong> At its closest, S301 is {fmt(S301_CLOSEST_APPROACH_KM / 1e9, 2)} billion km from the black hole (ESO’s note 1): {fmt(S301_CLOSEST_APPROACH_KM / KM_PER_AU, 1)} times the Earth–Sun distance, using {fmt(KM_PER_AU / 1e6, 1)} million km per astronomical unit. It moves at up to {fmt(S301_TOP_SPEED_KM_PER_S)} km/s: {fmt(s301TopSpeedFractionOfLight() * 100, 1)}% of the speed of light (ESO says “over 8%”). On this page’s formula, with the black hole at {fmt(PRESET_SGR.massSolarMasses / 1e6, 1)} million Suns, that distance is {fmt(s301.distanceInHorizonRadii)} horizon radii; with ESO’s “four million Suns” it is {fmt(eso.distanceInHorizonRadii)} (calculated here).
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the S301 dot in the four squares. <strong>What it means:</strong> the star moves along the same thin ellipse, and is at a different place on each date. <strong>Why it matters:</strong> a repeating orbit of {S301_PERIOD_YEARS} years is what lets astronomers predict its next close passage, which ESO says will be in 2031.
        <br />
        &bull; <strong>Look at</strong> the tiny circle for Neptune’s orbit under the squares. <strong>What it means:</strong> S301’s closest approach, {fmt(S301_CLOSEST_APPROACH_KM / KM_PER_AU, 0)} times the Earth–Sun distance, is much less than Neptune’s orbit (about 30 times). <strong>Why it matters:</strong> a star so deep inside the black hole’s neighbourhood feels gravity that no star seen before has felt, though by this page’s measure it is still about {fmt(s301.distanceInHorizonRadii, 0)} horizon radii out.
        <br />
        &bull; <strong>Look at</strong> how thin the ellipse is. <strong>What it means:</strong> the star swings in close, then far out, instead of circling at a steady distance. <strong>Why it matters:</strong> the strongest slowing it meets comes only for a short time at the closest point, so astronomers have to be watching then.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the star’s positions on the four dates and its orbit (GRAVITY, ESO’s VLTI; published in <em>Nature</em>, which we did not read). <em>Drawn by ESO:</em> the labels, curves and Neptune’s circle. <em>Calculated here:</em> the horizon radii and the slowing share. <em>Not claimed:</em> that anyone has measured S301’s clock or its redshift. ESO’s release does not mention either.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.eso.org/public/news/eso2612/', label: 'ESO: “Milky Way’s fastest star orbits our supermassive black hole so closely it feels its spin” (19 August 2026)', what: 'ESO’s release on S301: its 8.7-year orbit, the 1.78 billion km closest approach, and why it could one day measure the black hole’s spin.' },
  { href: 'https://www.eso.org/public/news/eso2519/', label: 'ESO: “Laser trial run kickstarts new era of interferometry” (10 November 2025)', what: 'the GRAVITY+ upgrade of ESO’s telescope array: lasers that, ESO says, make it up to 10 times more sensitive, to follow stars closest to Sagittarius A*.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '2010', what: 'NIST’s two clocks 33 centimetres apart tick at different rates (the introduction’s Test 1).', src: 'NIST' },
    { when: '26 Jul 2018', what: 'ESO announces that S2’s light was stretched as it passed Sagittarius A* in May 2018.', src: 'ESO' },
    { when: '16 Apr 2020', what: 'ESO reports that S2’s orbit turns as general relativity predicts.', src: 'ESO' },
    { when: '16 Feb 2022', what: 'JILA and NIST measure the effect across about a millimetre (the introduction’s Test 2).', src: 'NIST' },
    { when: 'Early 2023', what: 'S301 makes its most recent closest approach to the black hole.', src: 'ESO' },
    { when: '3 May 2023', what: 'NASA publishes “What Happens When Something Gets ‘Too Close’ to a Black Hole?” (updated 5 May 2026).', src: 'NASA' },
    { when: '10 Nov 2025', what: 'The first laser trial of the GRAVITY+ upgrade.', src: 'ESO' },
    { when: '19 Aug 2026', what: 'ESO announces S301, the star that comes closest to the black hole of any observed.', src: 'ESO' },
    { when: '2031', what: 'S301’s next closest passage, as ESO expects.', src: 'ESO' },
  ]
  return (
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
  )
}

export function TimeNearBlackHoleFieldGuide() {
  const places = slowingLadder(S301_CLOSEST_APPROACH_KM)
  const earth = places.find((p) => p.id === 'earth')!
  const s301 = places.find((p) => p.id === 's301')!
  const twoRadii = exactSlowingFactor(2)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="time-near-black-hole-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Time Near a Black Hole field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have watched two clocks drift apart. This guide asks where in the real sky the same drifting could be seen, how close anyone has looked, and what the popular sayings about
        “time stopping” get right. Seven short sections, with two ESO pictures, a chart of its own and a slider. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Claim</th>
              <th style={cell}>Verdict</th>
              <th style={cell}>In plain words</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“Time stops at a black hole’s horizon.”</td>
              <td style={cell}><strong>It depends who is asked</strong></td>
              <td style={cell}>For two clocks held at rest, the formula gives exactly zero at the horizon, and no clock can be held there (this page). NASA says an object nearing the horizon “appears to start moving infinitely slower until the object will appear completely frozen”: how it looks, and the page does not say who is watching. What a falling traveller feels is a different question (Black Holes 5).</td>
            </tr>
            <tr>
              <td style={cell}>“Only black holes slow time.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Earth’s surface slows a clock by {shareText(earth.fractionSlower)}, about {secondsText(earth.secondsLostPerDay)} a day (calculated here), and clocks a millimetre apart have been seen to differ (JILA and NIST, 2022). A black hole only makes the effect big.</td>
            </tr>
            <tr>
              <td style={cell}>“A heavier black hole slows clocks more.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>At the same number of horizon radii the factor is the same ({twoRadii.toFixed(4)} at 2 radii) for every mass, because only the ratio enters the formula (this page). The heavier hole’s radii are simply much longer in kilometres.</td>
            </tr>
            <tr>
              <td style={cell}>“Astronomers have measured time slowing right next to a black hole.”</td>
              <td style={cell}><strong>Not so far</strong></td>
              <td style={cell}>The closest published test in the pages we read is S2’s light, about 1400 to 1500 horizon radii out, where the slowing share is about {shareText(places.find((p) => p.id === 's2')!.fractionSlower)}. Nothing we read reports a measurement nearer the horizon.</td>
            </tr>
            <tr>
              <td style={cell}>“The artist’s picture shows what S2’s colour really did.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESO says that the colour effect and the sizes “have been exaggerated for clarity”. The real change in colour is small.</td>
            </tr>
            <tr>
              <td style={cell}>“We know what happens to time inside the horizon.”</td>
              <td style={cell}><strong>Open</strong></td>
              <td style={cell}>NASA: once matter falls past the event horizon, “we don’t yet know exactly what happens. This is one part of the story that remains a mystery.” This page’s formula applies only outside.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How deep have we looked?">
        <Label kind="page-numbers" />
        <DepthSection />
      </Section>

      <Section n={3} title="Two pictures from ESO">
        <Label kind="measured" />
        <p style={paragraph}>
          The black hole at the centre of our galaxy is the only one close enough for astronomers to follow single stars as they swing past it. ESO’s GRAVITY team has done so for years. The first picture is an artist’s version of the 2018 passage of S2, whose stretched light made the news. The second is the real sequence of S301, announced in August 2026, which comes about {fmt(places.find((p) => p.id === 's2')!.distanceInHorizonRadii / s301.distanceInHorizonRadii, 0)} times closer, in horizon radii, than S2 did.
        </p>
        <S2Picture />
        <S301Picture />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read. NIST’s two tests are described in the introduction.</p>
      </Section>

      <Section n={5} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={cell}>Clocks at different heights in Earth’s gravity tick at different rates</td><td style={cell}>NIST’s 2010 and JILA/NIST’s 2022 clocks; GPS corrections every day</td><td style={cell}><strong>Measured</strong>, many times</td></tr>
            <tr><td style={cell}>Light from S2 was stretched as it passed Sagittarius A*, as the formula predicts</td><td style={cell}>ESO’s GRAVITY team, passage of May 2018 (paper in <em>Astronomy &amp; Astrophysics</em>)</td><td style={cell}><strong>Measured</strong>; ESO says it “agrees precisely”, and the paper’s error bars are listed in tutor point 8</td></tr>
            <tr><td style={cell}>A clock held near the horizon runs as slowly as this page’s formula says</td><td style={cell}>General relativity, for a black hole that does not spin and has no charge</td><td style={cell}><strong>A prediction</strong>; passed every test in the pages we read, but never tried closer than about {fmt(S2_CLOSEST_APPROACH_HORIZON_RADII.gravity2018)} radii</td></tr>
            <tr><td style={cell}>S301 is {fmt(s301.distanceInHorizonRadii)} horizon radii out at its closest, with a slowing share of {shareText(s301.fractionSlower)} for a clock at rest</td><td style={cell}>ESO’s 1.78 billion km, this page’s mass and formula</td><td style={cell}><strong>Our calculation</strong>; the mass behind it is rounded (section 6)</td></tr>
            <tr><td style={cell}>Anything about time inside the horizon</td><td style={cell}>No page we read gives a measurement</td><td style={cell}><strong>Open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>S2’s distance.</strong> ESO’s release says “about 1500 times the Schwarzschild radius”; the GRAVITY paper’s abstract says “~1400”. The chart uses ESO’s figure; the table above shows what the other would give.</li>
          <li><strong>The black hole’s mass.</strong> This page uses {fmt(PRESET_SGR.massSolarMasses / 1e6, 1)} million Suns (Black Holes 1). ESO’s S301 release says “four-million-Solar-mass”. S301’s closest approach is {fmt(s301.distanceInHorizonRadii)} horizon radii with the first and {fmt(slowingAtKm(S301_CLOSEST_APPROACH_KM, 4e6).distanceInHorizonRadii)} with the second. The slowing share is {shareText(s301.fractionSlower)} against {shareText(slowingAtKm(S301_CLOSEST_APPROACH_KM, 4e6).fractionSlower)}.</li>
          <li><strong>NASA’s wording about time.</strong> NASA’s article says “a traveler would observe close to a black hole” that “time passes slower closer to the black hole than further away”, and elsewhere that an object “appears to start moving infinitely slower”. The second does not say who is watching. This page compares two clocks at rest, watched from far away, and takes no side on a traveller’s own experience (Black Holes 5).</li>
          <li><strong>S301 and time.</strong> ESO’s release on S301 says nothing about clocks, redshift or time slowing; its subject is the black hole’s spin. The number in section 2 is this page’s own.</li>
          <li><strong>Not covered:</strong> how GRAVITY measures a star’s position and speed; S2’s measured redshift in numbers (see tutor point 8); spinning black holes; a measurement of clock slowing nearer than S2. No plain official page on how clocks run near a black hole was found beyond NASA’s article (searched 17 December 2026); ESO’s S301 and GRAVITY+ pages were read.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Two new pages, each opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 17 December 2026 as raw text: ESO’s releases eso1825 (26 July 2018) and eso2612 (19 August 2026) and the pages of the two pictures, with ESO’s image-use page (images are licensed under CC BY 4.0, “provided the credit is clear and visible”); and, by helpers who returned summaries, ESO’s eso2006 and eso2519 and NASA’s “What Happens When Something Gets ‘Too Close’ to a Black Hole?” (updated 5 May 2026).
        Not read: the <em>Nature</em> paper on S301, the full GRAVITY papers, and any page that reports a clock or redshift measurement near a horizon. S301’s “{fmt(S301_CLOSEST_APPROACH_KM / KM_PER_AU, 1)} times the Earth–Sun distance” is this page’s own division of ESO’s kilometres, and ESO’s own words are “around 12 times”.
      </p>
    </div>
  )
}
