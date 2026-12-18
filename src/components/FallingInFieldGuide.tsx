import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  BODY_LENGTH_METERS,
  HORIZON_STRETCH_SLIDER,
  SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES,
  horizonMassForStretchInG,
  horizonStretchRows,
  stretchInG,
  trialHorizonStretch,
} from '../physics/fallingInExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'
import { formatBig, formatDistance, formatG } from './FallingInPictures'

// Black Holes, Experiment 5: "The Falling In field guide" (Step 10, 18 December 2026), shown after the tutor's explanation so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/black-holes-and-strong-gravity/05-fieldguide-draft-wording.md
// (owner's standing "approve all defaults", 15 December 2026). Every number comes from the physics module (CLAUDE.md §9). One ESO picture is shown
// (CC BY 4.0, ESO's copyright page read on 18 December 2026). ESO's eso1151, eso1512 and eso2018, NASA's "What Happens When Something Gets Too Close
// to a Black Hole?" page, ESO's eso2408 and ESA's Gaia release were read as raw text on that date.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const fmt = (n: number, digits = 0) => n.toLocaleString('en-US', { maximumFractionDigits: digits, minimumFractionDigits: digits })
// A mass in Suns written so that it reads: 10, 46,000, 230 million, 6.5 billion.
export function massText(n: number): string {
  if (n >= 1e9) return `${fmt(n / 1e9, n / 1e9 >= 10 ? 0 : 1).replace(/\.0$/, '')} billion`
  if (n >= 1e6) return `${fmt(n / 1e6, n / 1e6 >= 10 ? 0 : 1).replace(/\.0$/, '')} million`
  if (n >= 1000) return fmt(Number(n.toPrecision(2)))
  return fmt(n, n < 100 ? 1 : 0).replace(/\.0$/, '')
}
// A count of horizon radii: 80,000, 38, 0.5.
export function radiiText(n: number): string {
  if (n >= 100) return fmt(Number(n.toPrecision(2)))
  if (n >= 10) return fmt(n, 0)
  return fmt(n, 1)
}

const CURVE = '#a78bfa'
const TRIAL = '#f472b6'
const IMAGINED = '#fbbf24'
const REAL = '#2dd4bf'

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

// ---- Section 2: our own picture, "How hard is the stretch at the edge, for black holes of different mass?" ----
const W = { left: 70, right: 730, top: 60, bottom: 330, minMassExp: 0, maxMassExp: 10, minG: -12, maxG: 10 }
const px = (massSolarMasses: number) => W.left + ((Math.log10(massSolarMasses) - W.minMassExp) / (W.maxMassExp - W.minMassExp)) * (W.right - W.left)
const py = (g: number) => W.bottom - ((Math.log10(g) - W.minG) / (W.maxG - W.minG)) * (W.bottom - W.top)
const superscript = (n: number) => `10${n < 0 ? '⁻' : ''}${String(Math.abs(n)).split('').map((d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]).join('')}`

function StretchChart({ trialMassExponent }: { trialMassExponent: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const rows = horizonStretchRows()
  const oneG = horizonMassForStretchInG(1)
  const trial = trialHorizonStretch(trialMassExponent)
  const points: string[] = []
  for (let e = W.minMassExp; e <= W.maxMassExp + 1e-9; e += 0.1) points.push(`${px(10 ** e).toFixed(1)},${py(stretchInG(10 ** e, 1)).toFixed(1)}`)
  const massTicks = [0, 2, 4, 6, 8, 10]
  const gTicks = [-12, -9, -6, -3, 0, 3, 6, 9]
  const alt = `A chart on logarithmic scales. Across the bottom: the mass of a black hole in Suns, from 1 to ten billion. Up the side: the stretch across a 2-meter body at the black hole's edge, in g, from a trillionth to a billion. One violet line slopes steadily downward: the bigger the black hole, the gentler the stretch at its edge. ${rows.map((r) => `${r.object.label}, ${massText(r.object.massSolarMasses)} Suns, ${formatG(r.stretchAtHorizonInG)}`).join('; ')}. A dashed line marks 1 g, crossed at about ${massText(oneG)} Suns. An amber line marks about ${massText(SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES)} Suns, an estimate for where a Sun-like star is swallowed whole.`
  return (
    <svg viewBox="0 0 760 400" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How hard is the stretch at a black hole’s edge, for black holes of different mass?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Violet line: this page’s stretch formula at the horizon, across a {BODY_LENGTH_METERS}-meter body (calculated here). Both scales jump by ten times per line.</text>
      {massTicks.map((e) => (
        <g key={e}>
          <line x1={px(10 ** e)} y1={W.top} x2={px(10 ** e)} y2={W.bottom} stroke="#1e293b" />
          <text x={px(10 ** e)} y={W.bottom + 15} fill={muted} fontSize={10} textAnchor="middle">{e === 0 ? '1' : superscript(e)}</text>
        </g>
      ))}
      {gTicks.map((e) => (
        <g key={e}>
          <line x1={W.left} y1={py(10 ** e)} x2={W.right} y2={py(10 ** e)} stroke="#1e293b" />
          <text x={W.left - 6} y={py(10 ** e) + 3} fill={muted} fontSize={10} textAnchor="end">{e === 0 ? '1' : superscript(e)}</text>
        </g>
      ))}
      <text x={(W.left + W.right) / 2} y={W.bottom + 34} fill={muted} fontSize={11} textAnchor="middle">mass of the black hole, in Suns</text>
      <text x={14} y={(W.top + W.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 14 ${(W.top + W.bottom) / 2})`}>stretch at the edge, in g</text>
      <line x1={W.left} y1={py(1)} x2={W.right} y2={py(1)} stroke={text} strokeDasharray="6 4" />
      <text x={W.right - 4} y={py(1) - 5} fill={text} fontSize={10} textAnchor="end">1 g: Earth’s gravity at the surface</text>
      <polyline points={points.join(' ')} fill="none" stroke={CURVE} strokeWidth={2.5} />
      <line x1={px(oneG)} y1={py(1)} x2={px(oneG)} y2={W.bottom} stroke={REAL} strokeDasharray="3 3" />
      <text x={px(oneG) + 5} y={W.bottom - 6} fill={REAL} fontSize={10}>about {massText(oneG)} Suns: 1 g</text>
      <line x1={px(SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES)} y1={W.top} x2={px(SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES)} y2={W.bottom} stroke={IMAGINED} strokeDasharray="5 3" />
      <text x={px(SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES) - 5} y={W.top + 12} fill={IMAGINED} fontSize={10} textAnchor="end">our estimate: above about {massText(SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES)} Suns,</text>
      <text x={px(SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES) - 5} y={W.top + 25} fill={IMAGINED} fontSize={10} textAnchor="end">a Sun-like star goes in whole</text>
      {rows.map((r) => (
        <g key={r.object.id}>
          <circle cx={px(r.object.massSolarMasses)} cy={py(r.stretchAtHorizonInG)} r={5} fill={REAL} stroke="#0f172a" strokeWidth={1} />
          <text x={px(r.object.massSolarMasses) + 8} y={py(r.stretchAtHorizonInG) + (r.object.id === 'gaia-bh3' ? 16 : -6)} fill={REAL} fontSize={10} fontWeight="bold">{r.object.id === 'million' ? 'about a million Suns' : r.object.label}</text>
        </g>
      ))}
      <line x1={px(trial.massSolarMasses)} y1={W.top} x2={px(trial.massSolarMasses)} y2={W.bottom} stroke={TRIAL} strokeDasharray="2 4" strokeWidth={1.5} />
      <circle cx={px(trial.massSolarMasses)} cy={py(trial.stretchAtHorizonInG)} r={6} fill="none" stroke={TRIAL} strokeWidth={2.5} />
      <text x={px(trial.massSolarMasses) + (px(trial.massSolarMasses) > 560 ? -9 : 9)} y={W.top + 42} fill={TRIAL} fontSize={10} fontWeight="bold" textAnchor={px(trial.massSolarMasses) > 560 ? 'end' : 'start'}>your trial black hole</text>
      <circle cx={W.left} cy={382} r={4} fill={REAL} />
      <text x={W.left + 10} y={386} fill={text} fontSize={11}>real or page black hole, calculated</text>
      <line x1={W.left + 235} y1={382} x2={W.left + 255} y2={382} stroke={IMAGINED} strokeDasharray="5 3" />
      <text x={W.left + 262} y={386} fill={text} fontSize={11}>our estimate, imagined star</text>
      <circle cx={W.left + 450} cy={382} r={5} fill="none" stroke={TRIAL} strokeWidth={2} />
      <text x={W.left + 460} y={386} fill={text} fontSize={11}>your trial value</text>
    </svg>
  )
}

function StretchSection() {
  const rows = horizonStretchRows()
  const oneG = horizonMassForStretchInG(1)
  const ten = rows.find((r) => r.object.id === 'ten-suns')!
  const sgr = rows.find((r) => r.object.id === 'sgr-a-star')!
  const [massExp, setMassExp] = useState<number>(HORIZON_STRETCH_SLIDER.startExponent)
  const trial = trialHorizonStretch(massExp)
  return (
    <>
      <p style={paragraph}>
        You found that the stretch at the edge is enormous for a small black hole and tiny for a giant one. This chart shows the whole range at once, for any mass from 1 Sun to ten billion, and lets you place
        your own black hole on it. (A daily-life comparison: a long skateboard ramp and a tiny one can both be 30 degrees steep. What changes how a rider feels is how quickly the slope changes under their feet. A small black hole changes its pull over a few meters; a giant one over millions of kilometers.)
      </p>
      <StretchChart trialMassExponent={massExp} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is the black hole’s mass in Suns (a Sun is the mass of our Sun). <strong>Up the side</strong> is the stretch across a {BODY_LENGTH_METERS}-meter body when it is at the black hole’s edge, in <strong>g</strong>: 1 g is the pull of Earth’s gravity at the surface, so 2 g is twice that. Each line on both scales is ten times the one before, so a bar twice as high is far more than twice the stretch.</li>
          <li><strong>The violet line</strong> is this page’s stretch formula, worked out at the edge of a black hole of each mass. It slopes down: the bigger the black hole, the gentler the stretch at its edge.</li>
          <li><strong>The teal dots</strong> are five particular black holes: this page’s three (10 Suns, Sagittarius A*, M87*), Gaia BH3 (33 Suns, ESO) and one of about a million Suns, the size ESO and NASA describe in two star-shredding flares.</li>
          <li><strong>The dashed white line</strong> is 1 g. <strong>The dashed teal line</strong> marks the mass where the stretch at the edge falls to exactly 1 g. <strong>The amber line</strong> is our own rough estimate, not a published result: above that mass, a Sun-like star would reach the edge whole, before it is pulled apart.</li>
          <li><strong>The pink ring and dotted line</strong> follow the slider below.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> Sagittarius A* has {massText(sgr.object.massSolarMasses / ten.object.massSolarMasses)} times the mass of the 10-Sun black hole, and the stretch at the edge goes as 1 ÷ mass². So its stretch is the 10-Sun figure divided by that ratio squared: {formatG(ten.stretchAtHorizonInG)} ÷ ({formatBig(sgr.object.massSolarMasses / ten.object.massSolarMasses)})² = {formatG(sgr.stretchAtHorizonInG)}. At about {massText(oneG)} Suns the same formula gives 1 g.</p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The violet line, from the top left to the bottom right.', means: `A 1-Sun black hole’s edge would stretch a ${BODY_LENGTH_METERS}-meter body by ${formatG(stretchInG(1, 1))}, a 10-Sun one by ${formatG(ten.stretchAtHorizonInG)}, Sagittarius A* by ${formatG(sgr.stretchAtHorizonInG)}.`, matters: 'A bigger black hole is not a rougher place to fall into at its edge. Its edge is simply far wider, so gravity changes more slowly across your body.' },
            { look: 'Where the violet line crosses the dashed 1 g line.', means: `At about ${massText(oneG)} Suns the stretch across ${BODY_LENGTH_METERS} meters at the edge is 1 g.`, matters: 'For black holes much lighter than this, a person is torn apart before reaching the edge. For much heavier ones, the stretch at the edge is less than what you feel standing on Earth. It is a number from this page’s formula, not a safety limit (section 6).' },
            { look: 'The amber line, far to the right of the three small black holes.', means: `Our rough estimate says a Sun-like star is swallowed whole above about ${massText(SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES)} Suns, and torn apart outside the edge below that. The million-Sun and Sagittarius A* dots are left of it; M87* is farther along the scale.`, matters: 'It shows that the picture of “everything is torn apart” has a limit: for the heaviest black holes, a star can go in with no flare from tearing outside the edge.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the masses of Gaia BH3 (ESO eso2408) and of the two flares’ black holes (ESO eso2018, NASA). <em>Calculated here:</em> the violet line, every dot’s height, the 1 g mass, from this page’s stretch formula for a black hole that does not spin. <em>Imagined for the question:</em> the amber line, from our own rule (the stretch across the star’s width equals the star’s own pull at its surface), and the pink trial value. <em>Not claimed:</em> that a real star or person behaves exactly like this: it ignores how stars are built and how black holes spin.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a black hole (trial values)</p>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Mass: <strong>{massText(trial.massSolarMasses)} Suns</strong>
          <input
            type="range"
            min={HORIZON_STRETCH_SLIDER.minExponent}
            max={HORIZON_STRETCH_SLIDER.maxExponent}
            step={HORIZON_STRETCH_SLIDER.step}
            value={massExp}
            onChange={(e) => setMassExp(Number(e.target.value))}
            aria-label="Trial mass in Suns, from 1 to ten billion; each step multiplies it by the same amount"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          Its edge is <strong>{formatDistance(trial.horizonRadiusKm)}</strong> from its centre. A {BODY_LENGTH_METERS}-meter body there would be stretched by <strong>{formatG(trial.stretchAtHorizonInG)}</strong>
          {trial.stretchAtHorizonInG >= 1 ? ', more than Earth’s gravity.' : ', less than Earth’s gravity.'}
        </p>
        <p style={{ margin: '0 0 0.25rem' }}>
          A Sun-like star would be pulled apart at about <strong>{radiiText(trial.starTornApartAtHorizonRadii)} horizon radii</strong> from the centre (our rough rule), {trial.starTornApartOutsideHorizon ? 'outside the edge, so it is torn before it can cross.' : 'inside the edge, so it goes in whole.'}
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>
          These are trial values for the thought experiment: they do not say that a black hole of that mass exists. They use this page’s formula for a black hole that does not spin, and our own rough rule for the star.
        </p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Five black holes: the stretch at their edge, and where a Sun-like star would be torn apart (our rough rule)</caption>
          <thead>
            <tr>
              <th style={cell}>Black hole</th>
              <th style={cell}>Mass and edge radius</th>
              <th style={cell}>Stretch across {BODY_LENGTH_METERS} m at the edge</th>
              <th style={cell}>Sun-like star torn apart at</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.object.id}>
                <td style={cell}>{r.object.label}</td>
                <td style={cell}>{massText(r.object.massSolarMasses)} Suns, {formatDistance(r.horizonRadiusKm)}</td>
                <td style={cell}>{formatG(r.stretchAtHorizonInG)}</td>
                <td style={cell}>{radiiText(r.starTornApartAtHorizonRadii)} horizon radii ({r.starTornApartOutsideHorizon ? 'outside the edge' : 'inside the edge: goes in whole'})</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, this page’s formula at the edge for five masses, and where our rough rule puts the tearing of a Sun-like star. <strong>What it means</strong>: the stretch falls by a factor of {fmt(Math.round(ten.stretchAtHorizonInG / sgr.stretchAtHorizonInG), 0)} between a 10-Sun black hole and Sagittarius A*, and the star is torn well outside the edge for all but the heaviest. <strong>Why it matters</strong>: it joins the stretch you felt on the page to the star-shredding flares astronomers have seen. It is a check of the idea, not a test: the rule is ours and ignores how a star is built. Sagittarius A* here is the page’s {massText(sgr.object.massSolarMasses)} Suns, not ESO’s four million.
      </p>
    </>
  )
}

// ---- Section 3: one ESO picture ----
function EsoArtwork() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/black-holes/tidal-disruption-artwork-eso2018a.jpg`}
        alt="A dark red illustration. A bright white-yellow teardrop of glowing gas at the upper left trails a long thin curved tail toward the centre. At the centre a small black disc with a thin bright rim sits inside a tilted ring of orange gas. Wide orange-red streams of gas flow out from it toward the upper left and the lower right."
        width={1280}
        height={776}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '760px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>A star being stretched by a black hole, drawn.</strong> ESO’s caption: “This illustration depicts a star (in the foreground) experiencing spaghettification as it’s sucked in by a supermassive black hole (in the background) during a ‘tidal disruption event’.” ESO’s release says the real star “had roughly the same mass as our own Sun” and “lost about half of that to the monster black hole, which is over a million times more massive”.
        <br />
        <em>Credit: ESO/M. Kornmesser. Licensed by ESO under Creative Commons Attribution 4.0 International (ESO’s copyright page); the credit is unaltered. We used ESO’s 1,280-pixel “screen” size (ESO lists a 4,800 by 2,910 original), otherwise unaltered. ESO states the image is not AI generated.</em>
        <br />
        <strong>How to read this picture.</strong> <strong>The bright teardrop with a tail</strong> is the star, pulled into a long stream. <strong>The small black disc</strong> is the black hole, and <strong>the tilted orange ring around it</strong> is gas falling toward it. <strong>The two wide orange streams</strong> are gas thrown outward. The black hole’s size, the star’s shape and the colours are the artist’s: it is a drawing, not a photograph. Nobody has taken a picture like this.
        <br />
        <strong>A worked moment.</strong> The same page’s measurements: the flare, called AT2019qiz, was “just over 215 million light-years” away, and the black hole is “over a million times more massive” than the Sun. In this guide’s own formula, a 1-million-Sun black hole’s edge stretches a {BODY_LENGTH_METERS}-meter body by about {formatG(stretchInG(1e6, 1))}, so the tearing in this picture happens far outside the edge, where a star’s width is a big part of the distance.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the long tail behind the bright head. <strong>What it means:</strong> the near side of the star was pulled harder than the far side, and the star became a thin stream: the stretch you met on this page, on a whole star. <strong>Why it matters:</strong> this is the closest thing astronomers have seen to the stretching in your thought experiment, though of a star and not a traveler.
        <br />
        &bull; <strong>Look at</strong> where the star is relative to the black hole. <strong>What it means:</strong> the star is well outside the black hole’s edge as it is torn. <strong>Why it matters:</strong> the pull across a star’s width becomes large before the star reaches the edge, so no one sees it cross; the page’s model stops at the edge.
        <br />
        &bull; <strong>Look at</strong> the gas streaming away. <strong>What it means:</strong> ESO’s release says material reached “velocities up to 10 000 km/s”. <strong>Why it matters:</strong> some of the star is flung out rather than swallowed, which is why the flare is bright and visible from 215 million light-years.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn by the credited artist:</em> everything you see. <em>Measured:</em> the star’s mass, the flare, the distance and the outflow speed (ESO eso2018, from the MNRAS paper by Nicholl and colleagues). <em>Calculated here:</em> the stretch at a million-Sun black hole’s edge. <em>Not claimed:</em> that the shapes or colours are to scale.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_discovers_a_new_family_of_black_holes', label: 'ESA: “Gaia discovers a new family of black holes” (30 March 2023)', what: 'where the nearest known black hole, Gaia BH1, is placed: “just 1560 light-years away”.' },
  { href: 'https://science.nasa.gov/mission/voyager/voyager-1/', label: 'NASA: “Voyager 1: The Farthest Spacecraft”', what: 'the spacecraft whose speed, 17.0 km/second relative to the Sun, the opening sum uses (the figure is dated 21 August 2024).' },
  { href: 'https://science.nasa.gov/universe/what-happens-when-something-gets-too-close-to-a-black-hole/', label: 'NASA: “What Happens When Something Gets ‘Too Close’ to a Black Hole?”', what: 'a plain page on tidal forces, spaghettification and how the effect depends on the black hole’s mass.' },
  { href: 'https://www.eso.org/public/news/eso2408/', label: 'ESO: “Most massive stellar black hole in our galaxy found” (Gaia BH3)', what: 'the 33-Sun black hole, “a mere 2000 light-years away”, used in the chart.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '2 Feb 1995 (page header)', what: 'NASA’s black-hole FAQ says a person could probably fall into a black hole of more than about 1,000 Suns alive (the page says it was last updated in 1995).', src: 'NASA FAQ' },
    { when: '14 Dec 2011', what: 'ESO predicts that the gas cloud G2 “is not going to survive the experience” of passing Sagittarius A*.', src: 'ESO eso1151' },
    { when: 'May 2014', what: 'G2 makes its closest approach to Sagittarius A*.', src: 'ESO eso1512' },
    { when: '26 Mar 2015', what: 'ESO reports that G2 “appears not to have been significantly stretched”.', src: 'ESO eso1512' },
    { when: '13 Dec 2016', what: 'ESA reports a flare that suggests a very massive black hole swallowed a star.', src: 'ESA (the tutor’s point 9)' },
    { when: '12 Oct 2020', what: 'ESO shows the nearest tidal disruption flare yet, 215 million light-years away, a Sun-like star that “lost about half” of itself.', src: 'ESO eso2018' },
    { when: '30 Mar 2023', what: 'ESA places the nearest known black hole, Gaia BH1, “just 1560 light-years away”.', src: 'ESA' },
    { when: '27 Jul 2026', what: 'NASA’s Swift sees a star shredded by a black hole of about a million Suns, about 750 million light-years away.', src: 'NASA (the page’s news block)' },
    { when: '19 Aug 2026', what: 'ESO reports S301, passing about 1.78 billion km from Sagittarius A*; one idea is that its partner star was torn away.', src: 'ESO eso2612 (the page’s news block)' },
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

export function FallingInFieldGuide() {
  const rows = horizonStretchRows()
  const ten = rows.find((r) => r.object.id === 'ten-suns')!
  const sgr = rows.find((r) => r.object.id === 'sgr-a-star')!
  const m87 = rows.find((r) => r.object.id === 'm87')!
  const oneG = horizonMassForStretchInG(1)
  const swallowed = SUN_LIKE_STAR_SWALLOWED_WHOLE_SOLAR_MASSES
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="falling-in-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Falling In field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You let a traveler fall straight in and found two clocks and a stretch. This guide asks how that stretch changes with the size of the black hole, what has really been seen of it, and where
        the sources and this page’s numbers do not line up. It sorts popular ideas into myth, fact and open question. Seven short sections, with one ESO picture, a chart of its own and a slider.
        Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“Anything that falls into a black hole is torn apart before it reaches the edge.”</td>
              <td style={cell}><strong>Myth, for big black holes</strong></td>
              <td style={cell}>On this page’s formula the stretch across {BODY_LENGTH_METERS} meters at the edge is {formatG(ten.stretchAtHorizonInG)} for a 10-Sun black hole but {formatG(sgr.stretchAtHorizonInG)} for Sagittarius A* and {formatG(m87.stretchAtHorizonInG)} for M87*. NASA says the exact effect “depends on its mass”.</td>
            </tr>
            <tr>
              <td style={cell}>“A bigger black hole pulls harder, so it stretches you more at its edge.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>The stretch at the edge goes as 1 ÷ mass², so ten times the mass gives a hundredth of the stretch (this page, the tutor’s point 5). It is the opposite of the first guess many people make.</td>
            </tr>
            <tr>
              <td style={cell}>“Time stops for someone falling in.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>It is the far-away clock that never reaches the edge. The traveler’s own watch gets there after a finite time (the page’s Table 2 and the tutor’s points 1 to 3).</td>
            </tr>
            <tr>
              <td style={cell}>“Astronomers have seen stars stretched into streams by a black hole.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>ESO’s release of 12 October 2020: a star of roughly the Sun’s mass “lost about half of that to the monster black hole”, 215 million light-years away. This is a star outside the edge, not a traveler crossing it.</td>
            </tr>
            <tr>
              <td style={cell}>“A very heavy black hole cannot tear a star apart before swallowing it.”</td>
              <td style={cell}><strong>Fact, as a rule of thumb</strong></td>
              <td style={cell}>ESA (13 December 2016) says a black hole of at least 100 million Suns “would normally be unable to disrupt stars outside of its event horizon”. Our own rough rule puts the line near {massText(swallowed)} Suns (section 6).</td>
            </tr>
            <tr>
              <td style={cell}>“Scientists know what it is like to cross the edge.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>Nobody has watched anything cross one. NASA says: “There is much we don’t know about black holes, like what matter looks like inside their event horizons.” The clocks and the stretch here come from the equations this page was given.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How hard is the stretch at the edge, for black holes of different mass?">
        <Label kind="page-numbers" />
        <StretchSection />
      </Section>

      <Section n={3} title="A star torn apart, drawn by ESO">
        <Label kind="measured" />
        <p style={paragraph}>
          Nothing has been seen to fall into a black hole’s edge, but stars have been seen torn apart on the way. ESO’s telescopes watched one flare for six months and measured how much of the star was lost. The picture is an artist’s drawing of what that looks like.
        </p>
        <EsoArtwork />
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
            <tr><td style={cell}>A near side is pulled harder than a far side, and this stretches an object</td><td style={cell}>Newton’s tides, and the same formula in Einstein’s theory for this case (this page)</td><td style={cell}><strong>Measured</strong>: it is why the Moon raises ocean tides (NASA)</td></tr>
            <tr><td style={cell}>Stars are torn into streams near black holes of about a million Suns</td><td style={cell}>ESO’s VLT and NTT on AT2019qiz (2020); NASA’s Swift (2026)</td><td style={cell}><strong>Observed</strong> as flares; the details of the tearing are modelled</td></tr>
            <tr><td style={cell}>A traveler’s own clock reaches the edge in a finite time; a far-away clock never does</td><td style={cell}>The equations of this page (Einstein’s theory, a black hole that does not spin)</td><td style={cell}><strong>A prediction</strong>; nobody has watched it</td></tr>
            <tr><td style={cell}>The stretch at the edge is {formatG(ten.stretchAtHorizonInG)}, {formatG(sgr.stretchAtHorizonInG)} and {formatG(m87.stretchAtHorizonInG)}</td><td style={cell}>This page’s formula, 2GM × length ÷ distance³</td><td style={cell}><strong>Our calculation</strong>, for a black hole that does not spin and a {BODY_LENGTH_METERS}-meter body</td></tr>
            <tr><td style={cell}>A person crosses the edge unharmed above about {massText(oneG)} Suns</td><td style={cell}>Our reading of 1 g across {BODY_LENGTH_METERS} meters</td><td style={cell}><strong>Our rough marker only</strong>; not a published limit (section 6)</td></tr>
            <tr><td style={cell}>A Sun-like star goes in whole above about {massText(swallowed)} Suns</td><td style={cell}>Our own rule, with the star’s width set against its own pull</td><td style={cell}><strong>Our rough estimate</strong>; ESA’s rule of thumb is 100 million</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>1,000 Suns or {massText(oneG)}?</strong> NASA’s FAQ (a page dated 1995) says that for a person the stretching becomes survivable for black holes larger than about 1,000 Suns. Our 1 g marker is at about {massText(oneG)} Suns. They are not the same number because they ask different questions: we set a 2-meter body at 1 g; the FAQ page, as we read it, gives its own limit and we could not see how it was worked out. At 1,000 Suns this page’s formula gives {formatG(stretchInG(1000, 1))}, far above 1 g. We have not tried to reconcile them.</li>
          <li><strong>100 million or {massText(swallowed)} Suns?</strong> ESA says a black hole of at least 100 million Suns would “normally” be unable to disrupt stars outside its edge. Our rough rule says {massText(swallowed)}. They agree to within a factor of about {fmt(Math.round(swallowed / 1e8 * 10) / 10, 1)}, which is all that a rule that ignores the star’s structure and the black hole’s spin can promise. ESA’s page is about one event and says spin may be needed to explain it.</li>
          <li><strong>A prediction that did not hold.</strong> In 2011 ESO said G2 “is not going to survive the experience”. In 2015 ESO said it appeared “not to have been significantly stretched” and was most likely “a young star with a massive core”. A 2014 paper (arXiv 1407.4354, abstract read) suggested it may be a knot in a longer stream. What G2 is has not been settled by the pages we read.</li>
          <li><strong>The million-Sun black hole.</strong> ESO says “over a million times more massive”; NASA’s 2026 page says about a million. The chart’s dot uses exactly one million, and the stretch there ({formatG(stretchInG(1e6, 1))}) would be a little lower for a heavier one.</li>
          <li><strong>Sagittarius A*’s mass.</strong> This page uses 4.3 million Suns (Black Holes 1); ESO uses four million. The chart uses the page’s figure so that it agrees with the tables above. With four million, the stretch at the edge would be about {fmt((4.3e6 / 4e6) ** 2 * 100 - 100, 0)}% larger.</li>
          <li><strong>Not covered:</strong> what the traveler would see (Black Holes 6), what colour it is (Black Holes 7), a spinning black hole’s edge (Black Holes 8), and anything inside the edge. No plain NASA, ESA or ESO page that says a very massive black hole swallows a star whole could be found, so ESA’s 2016 page stands in. Not read: NASA’s Scientific Visualization Studio pages for the 2024 fall, and the full papers.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Four new pages, each opening in a new tab. (The pages already listed above are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 18 December 2026 as raw text: ESO’s releases eso1151 (14 December 2011), eso1512 (26 March 2015), eso2018 (12 October 2020) and eso2408; ESO’s copyright page (CC BY 4.0 for images, credit unaltered); NASA’s “What Happens When Something Gets ‘Too Close’ to a Black Hole?” (3 May 2023) and “Black Holes” pages; NASA’s Voyager 1 page (17.0 km/second, as of 21 August 2024); ESA’s Gaia release of 30 March 2023 (read through a helper). Read earlier and kept: NASA’s 1995 FAQ and ESA’s release of 13 December 2016.
        Not read: the full text of any paper, NASA’s Scientific Visualization Studio pages. The Sun’s radius and the horizon radius per Sun are this page’s own constants (Black Holes 1). The rule for a star torn apart is ours, not a published one. The sentence about the NASA FAQ’s 1,000 Suns is as the page already states it.
      </p>
    </div>
  )
}
