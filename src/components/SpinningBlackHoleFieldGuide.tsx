import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  CHANDRA_TIMES_MAX_SPIN,
  CHANDRA_TIMES_NO_SPIN,
  HYDROGEN_FUSION_SHARE,
  MEASURED_SPINS,
  energyReleasedFraction,
  horizonRadius,
  lastSafeOrbitRadius,
  measuredSpinRows,
  timesHydrogenFusion,
} from '../physics/spinningBlackHoleExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'
import { AGAINST_COLOR, WITH_COLOR } from './SpinningBlackHolePictures'

// Black Holes, Experiment 8: "The Spinning Black Holes field guide" (Step 10, 18 December 2026), shown after the tutor's explanation so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/08-fieldguide-draft-wording.md
// (owner's standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). The measured spins are those
// already quoted on the page's real-black-holes block; the guide reads them through this page's formulas.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
// A share of rest-mass energy as a percentage: 0.156 -> "15.6%".
export function percentText(fraction: number): string {
  return `${fmt(fraction * 100, fraction * 100 < 10 ? 1 : 1)}%`
}
// "8 times", "about 60 times" without false precision.
export function timesText(times: number): string {
  return times >= 10 ? `about ${fmt(Math.round(times))} times` : `${fmt(times, 1)} times`
}
// The spin as the paper writes it: "0.90 (+0.10, -0.19)", "above 0.9985", "at least about 0.90".
export function spinText(index: number): string {
  const m = MEASURED_SPINS[index]
  if (m.kind === 'lower-limit') return `above ${m.spin}`
  if (m.kind === 'from-radius') return `at least about ${fmt(m.spin, 2)} (our reading)`
  return `${fmt(m.spin, 2)} (+${fmt(m.upperSpin! - m.spin, 2)}, −${fmt(m.spin - m.lowerSpin!, 2)})`
}

const FUSION = '#fbbf24'
const REAL = '#2dd4bf'
const TRIAL = '#f472b6'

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

// ---- Section 2: our own picture, "What do the measured spins mean in this page's numbers?" ----
const W = { left: 70, right: 730, top: 60, bottom: 330, maxPercent: 45 }
const px = (spin: number) => W.left + spin * (W.right - W.left)
const py = (fraction: number) => W.bottom - ((fraction * 100) / W.maxPercent) * (W.bottom - W.top)

const curveCache = new Map<'with' | 'against', string>()
function curveFor(direction: 'with' | 'against'): string {
  const cached = curveCache.get(direction)
  if (cached) return cached
  const pts: string[] = []
  for (let i = 0; i <= 200; i++) {
    const spin = (i / 200) * 0.9999
    pts.push(`${px(spin).toFixed(1)},${py(energyReleasedFraction(spin, direction)).toFixed(1)}`)
  }
  const points = pts.join(' ')
  curveCache.set(direction, points)
  return points
}

function SpinChart({ trialSpin }: { trialSpin: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const rows = measuredSpinRows()
  const yTicks = [0, 10, 20, 30, 40]
  const xTicks = [0, 0.2, 0.4, 0.6, 0.8, 1]
  const trialY = energyReleasedFraction(trialSpin, 'with')
  const alt = `A chart. Across the bottom: the spin of a black hole, from 0 to 1. Up the side: the share of its rest-mass energy that a probe gives up on the way to its last safe orbit, in percent, from 0 to 45. A green curve rises from ${percentText(energyReleasedFraction(0, 'with'))} at no spin to about 40 percent near the largest spin, for a probe circling with the spin. A red curve for a probe circling against it falls. A dashed amber line marks hydrogen fusion in the Sun, ${percentText(HYDROGEN_FUSION_SHARE)}. Teal marks show published spins: ${rows.map((r) => `${r.measured.label}, ${spinText(MEASURED_SPINS.indexOf(r.measured))}, ${percentText(r.energyWith)}`).join('; ')}.`
  const labelAt: Record<string, { dx: number; dy: number; anchor: 'start' | 'end' }> = {
    'cygnus-x1': { dx: -8, dy: -12, anchor: 'end' },
    'gw231123-heavier': { dx: 0, dy: -7, anchor: 'end' },
    'gw231123-lighter': { dx: 0, dy: -7, anchor: 'end' },
    ngc1365: { dx: -10, dy: -14, anchor: 'end' },
  }
  return (
    <svg viewBox="0 0 760 410" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">What do the measured spins mean in this page’s numbers?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here: the energy share from this page’s formulas. Teal marks: spins published by others (assuming a disk circling with the spin).</text>
      {xTicks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={W.top} x2={px(t)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(t)} y={W.bottom + 15} fill={muted} fontSize={10} textAnchor="middle">{t}</text>
        </g>
      ))}
      {yTicks.map((t) => (
        <g key={t}>
          <line x1={W.left} y1={py(t / 100)} x2={W.right} y2={py(t / 100)} stroke="#1e293b" />
          <text x={W.left - 6} y={py(t / 100) + 3} fill={muted} fontSize={10} textAnchor="end">{t}%</text>
        </g>
      ))}
      <text x={(W.left + W.right) / 2} y={W.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">spin of the black hole (0 = not spinning, 1 = the largest possible)</text>
      <text x={14} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 14 ${(W.top + W.bottom) / 2})`}>share of rest-mass energy given up</text>
      <line x1={W.left} y1={py(HYDROGEN_FUSION_SHARE)} x2={W.right} y2={py(HYDROGEN_FUSION_SHARE)} stroke={FUSION} strokeDasharray="6 4" />
      <text x={W.left + 6} y={py(HYDROGEN_FUSION_SHARE) - 5} fill={FUSION} fontSize={10} textAnchor="start">hydrogen fusion in the Sun: about {percentText(HYDROGEN_FUSION_SHARE)} (our subtraction from ESA’s 99.3%)</text>
      <polyline points={curveFor('against')} fill="none" stroke={AGAINST_COLOR} strokeWidth={2} />
      <polyline points={curveFor('with')} fill="none" stroke={WITH_COLOR} strokeWidth={2.5} />
      <text x={px(0.08)} y={py(energyReleasedFraction(0.08, 'with')) - 8} fill={WITH_COLOR} fontSize={10} fontWeight="bold">probe circling with the spin</text>
      <text x={px(0.5)} y={py(energyReleasedFraction(0.5, 'against')) - 8} fill={AGAINST_COLOR} fontSize={10} fontWeight="bold">probe circling against the spin</text>
      {rows.map((r) => {
        const m = r.measured
        const x = px(m.spin)
        const y = py(r.energyWith)
        const l = labelAt[m.id]
        return (
          <g key={m.id}>
            {m.lowerSpin !== null && m.upperSpin !== null && <line x1={px(m.lowerSpin)} y1={y} x2={px(Math.min(m.upperSpin, 0.9999))} y2={y} stroke={REAL} strokeWidth={2} />}
            {(m.kind === 'lower-limit' || m.kind === 'from-radius') && <path d={`M ${x} ${y} L ${x + 22} ${y} M ${x + 17} ${y - 4} L ${x + 22} ${y} L ${x + 17} ${y + 4}`} stroke={REAL} strokeWidth={2} fill="none" />}
            <circle cx={x} cy={y} r={5} fill={REAL} stroke="#0f172a" strokeWidth={1} />
            <text x={(m.lowerSpin !== null ? px(m.lowerSpin) - 6 : x) + l.dx} y={y + l.dy} fill={REAL} fontSize={10} fontWeight="bold" textAnchor={l.anchor}>{m.label.replace(' (from its disk’s inner edge)', '')}</text>
          </g>
        )
      })}
      <line x1={px(trialSpin)} y1={W.top} x2={px(trialSpin)} y2={W.bottom} stroke={TRIAL} strokeDasharray="2 4" strokeWidth={1.5} />
      <circle cx={px(trialSpin)} cy={py(trialY)} r={6} fill="none" stroke={TRIAL} strokeWidth={2.5} />
      <text x={px(trialSpin) + (trialSpin > 0.7 ? -9 : 9)} y={W.top + 10} fill={TRIAL} fontSize={10} fontWeight="bold" textAnchor={trialSpin > 0.7 ? 'end' : 'start'}>your trial spin</text>
      <circle cx={W.left} cy={387} r={4} fill={REAL} />
      <text x={W.left + 10} y={391} fill={text} fontSize={11}>published spin, read through this page</text>
      <line x1={W.left + 255} y1={387} x2={W.left + 273} y2={387} stroke={FUSION} strokeDasharray="6 4" />
      <text x={W.left + 280} y={391} fill={text} fontSize={11}>the Sun’s fusion</text>
      <circle cx={W.left + 420} cy={387} r={5} fill="none" stroke={TRIAL} strokeWidth={2} />
      <text x={W.left + 430} y={391} fill={text} fontSize={11}>your trial value</text>
    </svg>
  )
}

function SpinSection() {
  const rows = measuredSpinRows()
  const [spin, setSpin] = useState<number>(0.5)
  const withR = lastSafeOrbitRadius(spin, 'with')
  const againstR = lastSafeOrbitRadius(spin, 'against')
  const eWith = energyReleasedFraction(spin, 'with')
  const eAgainst = energyReleasedFraction(spin, 'against')
  const noSpin = energyReleasedFraction(0, 'with')
  const cyg = rows[0]
  const ngc = rows[3]
  return (
    <>
      <p style={paragraph}>
        You found that a probe circling with the spin gives up much more energy than one circling against it. Astronomers have now put numbers on the spins of some real black holes. This chart takes those published spins and reads them
        through the formulas of this page, and sets them beside the energy that hydrogen fusion gives a star. (A daily-life comparison: a waterwheel. A faster wheel gets more work out of the same river, and the fastest possible wheel gets the most.)
      </p>
      <SpinChart trialSpin={spin} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is a black hole’s spin, from 0 (not spinning) to 1 (the largest spin the formulas allow). <strong>Up the side</strong> is the share of its rest-mass energy that a probe gives up on a slow descent to its last safe orbit, in percent.</li>
          <li><strong>The green curve</strong> is a probe circling with the spin and <strong>the red curve</strong> one circling against it, both from this page’s formulas (the same curves as Part 1’s picture, drawn to a spin of nearly 1). At spin 0 both are at {percentText(noSpin)}.</li>
          <li><strong>The dashed amber line</strong> is hydrogen fusion in the Sun: ESA says a helium nucleus has “about 99.3% of the mass of four protons” and the missing mass is released as energy, so fusion turns about {percentText(HYDROGEN_FUSION_SHARE)} of the mass into energy (our subtraction).</li>
          <li><strong>The teal marks</strong> are spins published by others: Cygnus X-1 (a lower limit, so an arrow), the two black holes of GW231123 (a bar for the paper’s 90% range) and NGC 1365 (the least spin this page’s formula allows for a disk reaching “within 2.5 gravitational radii”, so an arrow). Each is placed on the green curve, which assumes the gas circles with the spin.</li>
          <li><strong>The pink ring and dotted line</strong> follow the slider below.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> The Cygnus X-1 analysis finds a spin above {MEASURED_SPINS[0].spin}. At that spin this page’s last safe orbit, with the spin, is {fmt(cyg.lastSafeWithRadii, 2)} reference radii (closer in than the horizon of a black hole of the same mass that does not spin, which is 1). The share of rest-mass energy given up is {percentText(cyg.energyWith)}, which is {timesText(timesHydrogenFusion(cyg.energyWith))} the Sun’s {percentText(HYDROGEN_FUSION_SHARE)}.
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'Where the teal marks sit on the green curve.', means: `Cygnus X-1 (above ${MEASURED_SPINS[0].spin}) is at the top right, at ${percentText(cyg.energyWith)} or more. GW231123’s heavier black hole (${fmt(MEASURED_SPINS[1].spin, 2)}) is at ${percentText(rows[1].energyWith)}, and its bar spans ${percentText(rows[1].energyWithLower!)} to the top of the curve.`, matters: 'Each measured spin is a range or a limit, not a point, so the energy a probe could give up is a range too. The steep right-hand end of the curve makes it very sensitive to the last few hundredths of spin.' },
            { look: 'The gap between the green curve and the amber line.', means: `At no spin the page’s share is ${percentText(noSpin)}, ${timesText(timesHydrogenFusion(noSpin))} the Sun’s fusion; near spin 1 it is about ${percentText(energyReleasedFraction(0.9999999, 'with'))}, ${timesText(timesHydrogenFusion(energyReleasedFraction(0.9999999, 'with')))}.`, matters: 'This is why falling matter around a spinning black hole can power something as bright as a quasar (Black Holes 11): no other ordinary process gets close. Section 6 says how Chandra’s own wording of this differs.' },
            { look: 'The red curve, falling away to the right.', means: 'A probe circling against the spin must stay farther out, so it gives up less.', matters: 'The direction matters as much as the spin. In a real disk the gas usually circles one way, which is why the chart assumes “with the spin”. That is an assumption, not a result.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the spins (Zhao and colleagues for Cygnus X-1, the GW231123 paper, the NuSTAR paper for NGC 1365) and the helium’s 99.3% (ESA). <em>Calculated here:</em> both curves, the energy shares, the last safe orbits, the minimum spin for NGC 1365 and the amber line (a subtraction). <em>Imagined for the question:</em> a probe on a slow descent, and the pink trial value. <em>Not claimed:</em> that real gas gives up this much of its energy as light (that depends on the disk), or that a published spin is exact.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a spin (trial values)</p>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Spin: <strong>{fmt(spin, 2)}</strong>
          <input
            type="range"
            min={0}
            max={0.99}
            step={0.01}
            value={spin}
            onChange={(e) => setSpin(Number(e.target.value))}
            aria-label="Trial spin, from 0 to 0.99"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          The horizon is at <strong>{fmt(horizonRadius(spin), 2)}</strong> reference radii. The last safe orbit is at <strong style={{ color: WITH_COLOR }}>{fmt(withR, 2)}</strong> with the spin and at <strong style={{ color: AGAINST_COLOR }}>{fmt(againstR, 2)}</strong> against it. A probe gives up <strong style={{ color: WITH_COLOR }}>{percentText(eWith)}</strong> with the spin ({timesText(timesHydrogenFusion(eWith))} the Sun’s fusion) and <strong style={{ color: AGAINST_COLOR }}>{percentText(eAgainst)}</strong> against it.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment. They use this page’s formulas for a small probe in the flat sheet around the black hole’s equator.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Four published spins, read through this page’s formulas (a disk circling with the spin is assumed)</caption>
          <thead>
            <tr>
              <th style={cell}>Black hole</th>
              <th style={cell}>Published spin</th>
              <th style={cell}>Last safe orbit, with the spin (reference radii)</th>
              <th style={cell}>Share of rest-mass energy given up, and times the Sun’s fusion</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.measured.id}>
                <td style={cell}>{r.measured.label}</td>
                <td style={cell}>{spinText(i)}</td>
                <td style={cell}>{fmt(r.lastSafeWithRadii, 2)}</td>
                <td style={cell}>
                  {percentText(r.energyWith)}
                  {r.energyWithLower !== null ? ` (${percentText(r.energyWithLower)} to ${percentText(r.energyWithUpper!)})` : r.measured.kind === 'lower-limit' || r.measured.kind === 'from-radius' ? ' or more' : ''}, {timesText(timesHydrogenFusion(r.energyWith))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, four published spins turned into this page’s last safe orbit and energy share. <strong>What it means</strong>: for Cygnus X-1 the last safe orbit is at {fmt(cyg.lastSafeWithRadii, 2)} reference radii and the share is {percentText(cyg.energyWith)} or more; for NGC 1365, whose paper gives the disk’s inner edge and not a spin, our reading of the least spin is {fmt(ngc.measured.spin, 2)}. <strong>Why it matters</strong>: it connects the idealised probe of this page to real black holes, and shows that the energy depends steeply on spin. NGC 1365’s spin here is our reading, not a published number (NuSTAR and ESA say only “almost as fast as Einstein’s theory of gravity will allow”).
      </p>
    </>
  )
}

// ---- Section 3: two pictures ----
function ChandraIllustration() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/spinning-black-hole-disk-illustration-chandra-weiss.jpg`}
        alt="An illustration. At the left, the dark rounded edge of a black hole with a thin bright rim. Around and to the right of it stretches a vast glowing orange and yellow disk of swirling gas, with a bright white hot spot and a curved glowing arc near the dark edge, over a field of faint stars at the top."
        width={1200}
        height={776}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>A hot spot circling a spinning black hole, drawn.</strong> Chandra’s caption says that “the elongated spot depicts a bright region in the disk” and that “the curved region in the upper left shows where light from the other side of the disk has been curved over the top of the black hole”. Chandra’s release says the black hole’s edge “rotates once every two minutes”.
        <br />
        <em>Credit: Illustration: NASA/CXC/M.Weiss. Chandra’s image-use page says that for Chandra content no claim to copyright is asserted and that it may be used in accordance with NASA guidelines, with appropriate acknowledgement of NASA/SAO. We used a copy at 1,200 pixels wide (Chandra lists a 5,100 by 3,300 original), otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The dark rounded shape at the left</strong> is the black hole, and <strong>the thin bright rim</strong> is light bent around its edge. <strong>The wide orange and yellow sheet</strong> is the disk of hot gas circling it. <strong>The white spot with a bright tail</strong> is the hot spot that astronomers follow. <strong>The curved arc near the edge</strong> is light from the far side of the disk, bent over the top of the black hole by its gravity. It is a drawing: the shapes and colours are the artist’s.
        <br />
        <strong>A worked moment.</strong> Chandra says the edge turns once every two minutes. That is {fmt(3600 / 120, 0)} turns in an hour. Chandra gives the spin as “at least half as fast as the speed of light” and does not give a number in this page’s 0-to-1 spin, so this guide does not convert it.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the bright spot in the disk. <strong>What it means:</strong> Chandra’s caption calls it “a bright region in the disk”: a clump of hot gas circling close to the black hole. <strong>Why it matters:</strong> in a fast-spinning black hole’s disk gas can circle closer in and faster, which is this page’s last safe orbit moving inward.
        <br />
        &bull; <strong>Look at</strong> the curved arc by the dark edge. <strong>What it means:</strong> light from behind the black hole, bent over its top. <strong>Why it matters:</strong> it is the same bending of light you met in Black Holes 4, now used as a tool.
        <br />
        &bull; <strong>Look at</strong> the size of the disk compared with the dark edge. <strong>What it means:</strong> the disk is vast and the black hole small, as in the real event. <strong>Why it matters:</strong> only the inner part, near the last safe orbit, carries the spin’s fingerprint.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by the credited artist:</em> everything you see. <em>Measured:</em> the X-rays, the two-minute turn and the spin limit (Chandra’s release, 9 January 2019, about the black hole in ASASSN-14li). <em>Calculated here:</em> turns per hour. <em>Not claimed:</em> that the shapes are to scale.
      </figcaption>
    </figure>
  )
}

function NustarConcept() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/supermassive-black-hole-artist-concept-nasa-jpl-hurt.jpg`}
        alt="An illustration of a small black sphere at the centre of a huge swirling orange and white disk of gas that fills the picture. A thin blue-white jet rises from just above the black sphere to the upper left, where a band of stars crosses the dark red background."
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>A supermassive black hole, drawn.</strong> NASA’s caption: “This artist’s concept illustrates a supermassive black hole with millions to billions times the mass of our sun.” The NuSTAR release it comes from says the black hole in NGC 1365 is “spinning almost as fast as Einstein’s theory of gravity will allow”.
        <br />
        <em>Credit: NASA/JPL-Caltech/R. Hurt (IPAC). NuSTAR’s image-use policy says its images may be used for any purpose without prior permission, with a credit line; we have kept the credit as printed. We used a copy at 1,280 pixels wide (the page offers up to 4,400), otherwise unaltered. It is an artist’s concept, not a picture of NGC 1365.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The black sphere</strong> is the black hole; <strong>the swirling orange and white sheet</strong> is the disk of gas falling in, brightest near the middle. <strong>The thin blue-white jet</strong> shoots out from just above the black hole. <strong>The band of stars at the upper left</strong> is the galaxy behind. The sizes are not to scale.
        <br />
        <strong>A worked moment.</strong> The NuSTAR paper puts the inner edge of the disk of NGC 1365 “within 2.5 gravitational radii” of the black hole. A gravitational radius is half a reference radius, so that is {fmt(1.25, 2)} reference radii. On this page’s formula a last safe orbit that close needs a spin of at least about {fmt(MEASURED_SPINS[3].spin, 2)} (our reading).
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> how close the bright disk comes to the black sphere. <strong>What it means:</strong> gas can circle very close in. <strong>Why it matters:</strong> that is what a fast spin allows, and what the NuSTAR team looked for in the iron X-rays.
        <br />
        &bull; <strong>Look at</strong> the jet. <strong>What it means:</strong> some black holes shoot out narrow streams of fast particles. <strong>Why it matters:</strong> the review (the tutor’s point 9) says spin may power jets; no plain official page explains how, so it is not explained here.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by the credited artist:</em> everything you see. <em>Measured:</em> NGC 1365’s disk edge and the “almost as fast as Einstein’s theory of gravity will allow” (NuSTAR, 27 February 2013). <em>Calculated here:</em> the minimum spin. <em>Not claimed:</em> that the picture shows NGC 1365 or is to scale.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.esa.int/articles/about-us/directorates/science/speedy-black-hole-holds-galaxy-s-history', label: 'ESA: “Speedy black hole holds galaxy’s history” (27 February 2013)', what: 'ESA’s plain page on NGC 1365’s black hole “spinning almost as fast as Einstein’s theory of gravity will allow”.' },
  { href: 'https://starchild.gsfc.nasa.gov/docs/StarChild/questions/question13.html', label: 'NASA StarChild: “What makes stars shine?”', what: 'where the 99.3% comes from: a helium nucleus is “only 99.3% as heavy as four protons”, and the missing mass becomes energy.' },
  { href: 'https://sci.esa.int/web/education/-/35774-stellar-radiation-stellar-types', label: 'ESA: “Stellar Radiation & Stellar Types”', what: 'the Sun turns 600 million tons of hydrogen into 596 million tons of helium every second, the missing four million tons “released as energy”.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1963', what: 'Kerr’s solution of Einstein’s equations for a spinning black hole.', src: 'Kerr, Physical Review Letters 11, 237 (this page’s links)' },
    { when: '1972', what: 'Bardeen, Press and Teukolsky work out the last safe orbit and the energy a probe gives up.', src: 'Astrophysical Journal 178, 347 (this page’s links)' },
    { when: '27 Feb 2013', what: 'NuSTAR and ESA report that the black hole in NGC 1365 spins almost as fast as Einstein’s theory allows.', src: 'NuSTAR, ESA' },
    { when: '9 Jan 2019', what: 'Chandra reports a black hole whose edge turns once every two minutes.', src: 'NASA/Chandra' },
    { when: '2021', what: 'An analysis of Cygnus X-1’s X-rays finds a spin above 0.9985 (3 sigma).', src: 'arXiv 2011.08948' },
    { when: '2025', what: 'GW231123, a merger whose two black holes both spin fast, is reported.', src: 'LIGO; arXiv 2507.08219' },
    { when: '28 Jan 2026', what: 'XRISM reports that the black hole in MCG–6-30-15 “may be rapidly rotating”.', src: 'XRISM (JAXA)' },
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

export function SpinningBlackHoleFieldGuide() {
  const rows = measuredSpinRows()
  const cyg = rows[0]
  const noSpin = energyReleasedFraction(0, 'with')
  const maxSpin = energyReleasedFraction(0.9999999, 'with')
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="spinning-black-hole-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Spinning Black Holes field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You spun a black hole up and found that the last safe orbit moves, the horizon shrinks and a probe gives up more energy. This guide asks what the spins that astronomers have published mean in this page’s numbers, how the energy compares with the Sun’s, and where the
        sources and this page’s numbers differ. It sorts popular ideas into myth, fact and open question. Seven short sections, with a chart of its own, a slider, a table and two pictures. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“A black hole’s edge is just a boundary; it cannot turn.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Chandra’s team says the event horizon of a black hole in another galaxy “rotates once every two minutes” and is about 300 times the diameter of the Earth. The turning is a statement about the black hole’s spin, as in this page’s formulas.</td>
            </tr>
            <tr>
              <td style={cell}>“Faster spin makes the horizon bigger, like a spinning planet bulging.”</td>
              <td style={cell}><strong>Myth, on this page’s formulas</strong></td>
              <td style={cell}>At a spin of {fmt(0.9, 1)} the horizon is {fmt(horizonRadius(0.9), 2)} reference radii, smaller than at no spin (1); at {fmt(0.99, 2)} it is {fmt(horizonRadius(0.99), 2)}.</td>
            </tr>
            <tr>
              <td style={cell}>“Real black holes spin as fast as the rules allow.”</td>
              <td style={cell}><strong>Some do; many do not</strong></td>
              <td style={cell}>NuSTAR and ESA: NGC 1365’s black hole spins “almost as fast as Einstein’s theory of gravity will allow”; LIGO: both black holes of GW231123 “were likely spinning almost as fast as black holes can theoretically spin”. Reynolds’ review (the tutor’s point 9) says most black holes before a merger are found to be slowly spinning, with a notable exception.</td>
            </tr>
            <tr>
              <td style={cell}>“We know each black hole’s spin to many decimal places.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Cygnus X-1 is “above {MEASURED_SPINS[0].spin}” (a limit), GW231123’s are {spinText(1)} and {spinText(2)} (wide ranges), and NGC 1365’s paper gives a disk edge, not a spin.</td>
            </tr>
            <tr>
              <td style={cell}>“Falling matter can release a bigger share of its energy than the Sun’s fusion does.”</td>
              <td style={cell}><strong>Fact, with sources that differ on the size</strong></td>
              <td style={cell}>Chandra: “the most efficient known way to produce energy, with the exception of matter and antimatter annihilation”. This page: {percentText(noSpin)} with no spin and about {percentText(maxSpin)} near spin 1, against about {percentText(HYDROGEN_FUSION_SHARE)} for fusion (section 6).</td>
            </tr>
            <tr>
              <td style={cell}>“Astronomers have watched a probe circle at the last safe orbit.”</td>
              <td style={cell}><strong>Not quite</strong></td>
              <td style={cell}>They see disks of gas and flickering hot spots, and infer where the inner edge is. The probe of this page is a thought experiment.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="What do the measured spins mean in this page’s numbers?">
        <Label kind="page-numbers" />
        <SpinSection />
      </Section>

      <Section n={3} title="A spinning black hole, drawn twice">
        <Label kind="measured" />
        <p style={paragraph}>
          Two artists’ pictures, from Chandra and NuSTAR, both made to show what astronomers read from the X-rays of real black holes. Neither is a photograph.
        </p>
        <ChandraIllustration />
        <NustarConcept />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read or in this page’s own text.</p>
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
            <tr><td style={cell}>Some black holes spin very fast</td><td style={cell}>X-rays (NuSTAR, Chandra) and gravitational waves (LIGO)</td><td style={cell}><strong>Measured</strong>, as limits and ranges</td></tr>
            <tr><td style={cell}>Spin moves the last safe orbit and changes the energy a probe gives up</td><td style={cell}>This page’s formulas (Bardeen, Press and Teukolsky, 1972; Reynolds’ 2020 review), checked against each other on this page</td><td style={cell}><strong>A prediction</strong>; its inner-edge reading of real disks is how the spins are inferred</td></tr>
            <tr><td style={cell}>Cygnus X-1’s last safe orbit is at {fmt(cyg.lastSafeWithRadii, 2)} reference radii or closer, giving {percentText(cyg.energyWith)} or more</td><td style={cell}>This page’s formulas applied to one published limit, assuming a disk circling with the spin</td><td style={cell}><strong>Our calculation</strong></td></tr>
            <tr><td style={cell}>NGC 1365’s spin is at least about {fmt(MEASURED_SPINS[3].spin, 2)}</td><td style={cell}>This page’s formula applied to “within 2.5 gravitational radii”</td><td style={cell}><strong>Our reading</strong>, not a published spin</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>“Six times” and “42 times”, or 5.7% and 42%?</strong> Chandra’s release says a non-rotating black hole is “six times more energy efficient than the nuclear reactions that power the Sun” and one spinning at the maximum rate “42 times more efficient”. This page’s shares (from Reynolds’ review) are {percentText(noSpin)} and about {percentText(maxSpin)} of the rest-mass energy; divided by the Sun’s {percentText(HYDROGEN_FUSION_SHARE)} they are {timesText(timesHydrogenFusion(noSpin))} and {timesText(timesHydrogenFusion(maxSpin))}, not {CHANDRA_TIMES_NO_SPIN} and {CHANDRA_TIMES_MAX_SPIN}. The numbers {CHANDRA_TIMES_NO_SPIN} and {CHANDRA_TIMES_MAX_SPIN} are close to 5.7 and 42, so the release may be quoting percentages as multiples, but its page does not say. We could not settle which is meant; this page keeps to the formulas it can check.</li>
          <li><strong>The Sun’s 0.7%.</strong> The official pages read (ESA, NASA StarChild) give the 99.3%, not “0.7%”; the amber line’s 0.7% is our subtraction.</li>
          <li><strong>NGC 1365’s number.</strong> NuSTAR and ESA say only “almost as fast as Einstein’s theory of gravity will allow”. No official page read gives a number, so the 0.90 in the table is this page’s reading of the paper’s inner edge, and a published value could be different.</li>
          <li><strong>LIGO’s two masses.</strong> LIGO’s summary page gives 103 and 137 Suns, the paper’s latest version 101 and 137 (the real-black-holes block says so); the spins here are the paper’s.</li>
          <li><strong>Which way the gas circles.</strong> The chart assumes a disk circling with the spin, which is the usual case but an assumption; against the spin the same spin gives a much lower share (the red curve).</li>
          <li><strong>Not covered:</strong> how a spin is fitted from X-rays, a black hole’s jets (no plain official page explains how spin may power them), what happens inside the horizon. Not read: the full papers, the LIGO news release, NASA’s Scientific Visualization Studio pages.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Three new pages, each opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 18 December 2026 as raw text through helpers: NASA/Chandra’s release of 9 January 2019 and its image-use page; NuSTAR’s release of 27 February 2013, its image page and image-use policy; ESA’s “Speedy black hole holds galaxy’s history”, ESA’s “Stellar Radiation & Stellar Types” and NASA StarChild’s “What makes stars shine”; LIGO’s GW231123 summary (through a helper that summarises, so its quotes are as relayed). Read earlier (1 December 2026) and kept: the real-black-holes block’s sources and Reynolds’ 2020 review.
        Not read: the full text of any paper; no official page gives “0.7%” or an NGC 1365 spin number. The minimum spin for NGC 1365 and every energy share are this page’s own calculations.
      </p>
    </div>
  )
}
