import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  GUIDE_GAMMA_SLIDER,
  KRAUS_DICE_SPEED_FRACTIONS,
  LBL_RHIC_ENERGY_PER_NUCLEON_GEV,
  apparentTurnDegrees,
  frontFaceWidth,
  guideLorentzFactor,
  guideRotatedMarks,
  lorentzFactorFromKineticGeVPerNucleon,
  lorentzFactorOf,
  photographWidth,
  speedFromLorentzFactor,
  sphereOutlineRadius,
  trailingFaceWidth,
} from '../physics/rotatedObject'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 10: the opening hook and "The measured and the photographed field guide" (Step 10, 19 December 2026), shown after the tutor's added detail so that it gives away
// nothing before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/10-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). One picture: an animation from Wikimedia Commons, "Terrell Rotation Sphere.gif" by Prokaryotic Caspase Homolog (CC BY-SA 4.0), shown unchanged.
// Sources read on 19 December 2026 (through helpers, not by me): Berkeley Lab, "RHIC Records First Head-on Collisions" (19 June 2000); Brookhaven's "The Physics of RHIC"; Appell, "The invisibility of
// length contraction" (Physics World, 13 August 2019); the OPENING of Weisskopf, "The visual appearance of rapidly moving objects" (Physics Today, September 1960; the rest is a PDF and was not read);
// Wikimedia Commons' file page for the animation. The animation's frames at speeds 0, 0.20, 0.40, 0.52, 0.70, 0.90 and 0.999999 c were viewed by me.

const BASE = import.meta.env.BASE_URL
export const TERRELL_SPHERE_IMAGE = `${BASE}images/spacetime-rotated-cube/terrell-rotation-sphere-wikimedia.gif`

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const plain = (n: number, digits = 3) => String(Number(n.toPrecision(digits)))
const FRONT = '#fbbf24'
const TRAILING = '#2dd4bf'
const TRIAL = '#f472b6'
const gammaText = (gamma: number) => (gamma >= 100 ? String(Math.round(gamma)) : plain(gamma, 3))
const speedText = (speed: number) => (speed < 0.99 ? `${plain(speed, 3)}c` : `${plain(speed, 7)}c`)

// 0.0093 -> "0.93 percent"; 0.8 -> "80 percent".
const percentText = (fraction: number) => `${plain(fraction * 100, 3)} percent`

// The opening hook, placed at the very top of the introduction. It says nothing about what a photograph shows (CLAUDE.md §12).
export function RotatedObjectHook() {
  return (
    <div data-testid="rotated-object-hook" style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}>
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>Brookhaven National Laboratory shows two gold ions about to collide as flat disks.</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        On Brookhaven&rsquo;s page &ldquo;The Physics of RHIC&rdquo;, the first picture of an animation is captioned &ldquo;Ions about to collide&rdquo;, and a footnote says: &ldquo;The ions appear as flat disks because of a relativistic effect called &lsquo;Lorentz contraction.&rsquo;&rdquo;
        Berkeley Lab&rsquo;s report of the collider&rsquo;s first head-on collisions, on 12 June 2000, says its gold nuclei were accelerated &ldquo;to energies as high as 100 billion electron volts (100 GeV) per nucleon&rdquo;.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        Now suppose a camera could take a single snapshot of one of those ions as it flew past. Would the photograph show a flat disk? Guess first, then see.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: Brookhaven National Laboratory, &ldquo;The Physics of RHIC&rdquo; (the page shows no date), and Lawrence Berkeley National Laboratory, &ldquo;RHIC Records First Head-on Collisions&rdquo; (19 June 2000), read on 19 December 2026 through a helper. As of December 2026.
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

// ---- Section 2: our own picture, "Measured and photographed" ----
// Two columns (the lab's measurement at one instant, and the photograph) and two rows (a cube, a sphere), each drawn to one scale; the dashed outline is the same object at rest.
const U = 74
function MeasuredAndPhotographed({ speed }: { speed: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const D = frontFaceWidth(speed)
  const beta = trailingFaceWidth(speed)
  const W = photographWidth(speed)
  const radius = sphereOutlineRadius(speed)
  const gamma = lorentzFactorOf(speed)
  const rows = { cube: 125, sphere: 300 }
  const cols = { measured: 200, photo: 560 }
  const thin = (w: number) => Math.max(w * U, 1.5)
  const alt = `Two columns, the lab's measurement at one instant and the photograph, and two rows, a cube and a sphere, drawn to one scale at ${speedText(speed)}. A dashed outline in each shows the same object at rest. The lab measures the cube ${plain(D, 3)} of its rest width and the sphere an ellipse ${plain(D, 3)} of its rest width. The photograph of the cube is ${plain(W, 4)} of its rest width, a front face of ${plain(D, 3)} and a trailing face of ${plain(beta, 3)}; the photograph of the sphere is a circle of radius ${plain(radius, 4)}, the same as at rest.`
  return (
    <svg viewBox="0 0 760 420" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Measured and photographed: a cube and a sphere at the speed you choose</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here, seen from above, the motion toward the right. The dashed outline is the same object at rest.</text>
      <text x={cols.measured} y={66} fill={text} fontSize={12} fontWeight="bold" textAnchor="middle">What the lab measures at one instant</text>
      <text x={cols.photo} y={66} fill={text} fontSize={12} fontWeight="bold" textAnchor="middle">What a camera records</text>
      {/* the cube */}
      <rect x={cols.measured - U / 2} y={rows.cube - U / 2} width={U} height={U} fill="none" stroke="#64748b" strokeDasharray="3 4" />
      <rect x={cols.measured - (D * U) / 2} y={rows.cube - U / 2} width={thin(D)} height={U} fill={FRONT} />
      <text x={cols.measured} y={rows.cube + U / 2 + 18} fill={FRONT} fontSize={11} fontWeight="bold" textAnchor="middle">cube: {plain(D, 3)} of its rest width</text>
      <rect x={cols.photo - U / 2} y={rows.cube - U / 2} width={U} height={U} fill="none" stroke="#64748b" strokeDasharray="3 4" />
      <rect x={cols.photo - (W * U) / 2} y={rows.cube - U / 2} width={thin(D)} height={U} fill={FRONT} />
      <rect x={cols.photo - (W * U) / 2 + thin(D)} y={rows.cube - U / 2} width={thin(beta)} height={U} fill={TRAILING} />
      <text x={cols.photo} y={rows.cube + U / 2 + 18} fill={text} fontSize={11} fontWeight="bold" textAnchor="middle">
        <tspan fill={FRONT}>front {plain(D, 3)}</tspan> + <tspan fill={TRAILING}>trailing {plain(beta, 3)}</tspan> = {plain(W, 4)}
      </text>
      {/* the sphere */}
      <circle cx={cols.measured} cy={rows.sphere} r={U} fill="none" stroke="#64748b" strokeDasharray="3 4" />
      <ellipse cx={cols.measured} cy={rows.sphere} rx={Math.max(D * U, 0.75)} ry={U} fill="#7c3aed" fillOpacity={0.35} stroke="#c4b5fd" strokeWidth={2} />
      <text x={cols.measured} y={rows.sphere + U + 20} fill="#c4b5fd" fontSize={11} fontWeight="bold" textAnchor="middle">sphere: {percentText(D)} as thick as it is wide</text>
      <circle cx={cols.photo} cy={rows.sphere} r={U} fill="none" stroke="#64748b" strokeDasharray="3 4" />
      <circle cx={cols.photo} cy={rows.sphere} r={radius * U} fill="#7c3aed" fillOpacity={0.35} stroke="#c4b5fd" strokeWidth={2} />
      <text x={cols.photo} y={rows.sphere + U + 20} fill="#c4b5fd" fontSize={11} fontWeight="bold" textAnchor="middle">outline: a circle of radius {plain(radius, 4)}</text>
      <text x={16} y={414} fill={muted} fontSize={10}>γ = {gammaText(gamma)} · speed {speedText(speed)} · amber: front face · teal: trailing face · purple: sphere · grey dashes: at rest</text>
    </svg>
  )
}

function MeasuredSection() {
  const [exponent, setExponent] = useState<number>(GUIDE_GAMMA_SLIDER.startExponent)
  const marks = guideRotatedMarks()
  const gamma = guideLorentzFactor(exponent)
  const speed = speedFromLorentzFactor(gamma)
  const rhicGamma = lorentzFactorFromKineticGeVPerNucleon(LBL_RHIC_ENERGY_PER_NUCLEON_GEV)
  const rhicSpeed = speedFromLorentzFactor(rhicGamma)
  const sixty = marks[0].speed
  const isOn = (s: number) => Math.abs(Math.log10(gamma) - Math.log10(lorentzFactorOf(s))) < 0.006
  return (
    <>
      <p style={paragraph}>
        The page&rsquo;s cube was drawn at 0.6c. Here the same two quantities, what the lab measures at one instant and what a camera records, are drawn for a cube and a sphere at any speed up to a gold ion&rsquo;s.
        (A daily-life comparison: a drone filmed from far below. The ruler laid beside it says it is short in the direction it flies; the photograph says only where the light from each part came from.)
      </p>
      <MeasuredAndPhotographed speed={speed} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>The picture is a view from above</strong>, the object moving to the right, all drawn to one scale. Each dashed grey outline is the same cube or sphere at rest, for comparison.</li>
          <li><strong>The left column</strong> is what the lab&rsquo;s rulers measure at one instant: the cube&rsquo;s width and the sphere&rsquo;s width are cut down to 1 ÷ γ of their rest values, where γ (the Lorentz factor) is 1 ÷ D, the page&rsquo;s contraction factor turned upside down. A larger γ means a faster object.</li>
          <li><strong>The right column</strong> is what a camera far away records. For the cube it is the amber front face, D wide, plus the teal trailing face, β wide, together D + β. For the sphere it is the outline only.</li>
          <li><strong>The buttons and slider below</strong> set the speed (trial values), from 0.6c up to a gold ion&rsquo;s. Press the gold-ion button to see the lab&rsquo;s sphere become a thin line while the photograph&rsquo;s outline stays as wide as at rest.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> A gold nucleon with 100 GeV of energy of motion has γ = 1 + 100,000 ÷ 938.27 = {plain(rhicGamma, 4)}, because a proton&rsquo;s rest energy is 938.27 MeV (we use it for a nucleon, a rough figure). So D = 1 ÷ {plain(rhicGamma, 4)} = {plain(1 / rhicGamma, 3)}: the lab measures the ion {percentText(1 / rhicGamma)} as thick as it is wide, a flat disk. The speed is √(1 − 1 ÷ γ²) = {plain(rhicSpeed, 7)}c. A cube at that speed has a trailing face of {plain(trailingFaceWidth(rhicSpeed), 5)} and a photograph {plain(photographWidth(rhicSpeed), 5)} wide: {percentText(photographWidth(rhicSpeed) - 1)} wider than at rest (our arithmetic).
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The sphere on the left, thin as a line at the gold ion’s speed.', means: `The lab measures the ion ${percentText(1 / rhicGamma)} as thick as it is wide.`, matters: 'This is what “a flat disk” means on Brookhaven’s page: a measurement of the ion at one instant of the lab’s time.' },
            { look: 'The sphere on the right, the same size as the dashed circle at every speed.', means: `The camera's outline has a radius of ${plain(sphereOutlineRadius(rhicSpeed), 4)} of the sphere's own, at ${speedText(rhicSpeed)} as at 0.6c.`, matters: 'A snapshot of a fast sphere never shows a flat disk. The two columns are different questions with different answers, and both are right.' },
            { look: 'The cube’s photograph against its measured width, amber plus teal.', means: `At 0.6c the lab measures ${plain(frontFaceWidth(sixty), 3)} but the photograph is ${plain(photographWidth(sixty), 3)} wide; at the gold ion's speed the lab measures ${plain(frontFaceWidth(rhicSpeed), 3)} and the photograph is ${plain(photographWidth(rhicSpeed), 5)} wide.`, matters: 'The faster the cube, the more the teal trailing face makes up for the shrinking amber front face. The photograph never shows the squash.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> 100 GeV a nucleon (Berkeley Lab), the proton&rsquo;s rest energy (NIST, used on Experiment 5&rsquo;s page), and the page&rsquo;s own 0.6c, 0.9c and 0.999c (Hornof&rsquo;s sphere). <em>Calculated here:</em> every width, thickness and outline, from the page&rsquo;s contraction D and the light&rsquo;s travel time. <em>Imagined for the question:</em> a cube and a sphere, a camera far away, and your trial speed. <em>Not claimed:</em> that a camera could photograph a gold ion; that a real ion is a hard sphere (a nucleus has no sharp edge).
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a speed (trial values)</p>
        <div role="group" aria-label="Choose a speed" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {marks.map((m) => (
            <button key={m.id} type="button" onClick={() => setExponent(Math.log10(lorentzFactorOf(m.speed)))} aria-pressed={isOn(m.speed)} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: isOn(m.speed) ? 'bold' : 'normal', border: isOn(m.speed) ? `2px solid ${TRIAL}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {m.label}
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Lorentz factor γ: <strong>{gammaText(gamma)}</strong> (speed {speedText(speed)})
          <input type="range" min={GUIDE_GAMMA_SLIDER.minExponent} max={GUIDE_GAMMA_SLIDER.maxExponent} step={GUIDE_GAMMA_SLIDER.step} value={exponent} onChange={(e) => setExponent(Number(e.target.value))} aria-label="Lorentz factor from 1 to 1000; each step multiplies it by the same amount" style={{ display: 'block', width: '100%', maxWidth: '520px' }} />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          The lab measures the cube <strong>{plain(frontFaceWidth(speed), 3)}</strong> of its rest width and the sphere <strong>{percentText(frontFaceWidth(speed))}</strong> as thick as it is wide. The camera records the cube <strong>{plain(photographWidth(speed), 4)}</strong> wide, turned by <strong>{plain(apparentTurnDegrees(speed), 4)} degrees</strong>, and the sphere as a circle of radius <strong>{plain(sphereOutlineRadius(speed), 4)}</strong>.
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values for the thought experiment. They do not say any real object moves at this speed.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Five speeds: measured and photographed</caption>
          <thead>
            <tr>
              <th style={cell}>Who</th>
              <th style={cell}>Speed (γ)</th>
              <th style={cell}>Lab measures the thickness at</th>
              <th style={cell}>Cube&rsquo;s photograph is</th>
              <th style={cell}>Matching turn</th>
              <th style={cell}>Sphere&rsquo;s outline</th>
            </tr>
          </thead>
          <tbody>
            {marks.map((m) => (
              <tr key={m.id}>
                <td style={cell}>{m.label}</td>
                <td style={cell}>{speedText(m.speed)} (γ = {gammaText(lorentzFactorOf(m.speed))})</td>
                <td style={cell}>{percentText(frontFaceWidth(m.speed))}</td>
                <td style={cell}>{plain(photographWidth(m.speed), 4)} of its rest width</td>
                <td style={cell}>{plain(apparentTurnDegrees(m.speed), 4)}°</td>
                <td style={cell}>a circle of radius {plain(sphereOutlineRadius(m.speed), 4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the same object measured by the lab and recorded by a camera at five speeds, from the page&rsquo;s own rule. <strong>What it means</strong>: the lab&rsquo;s thickness falls from {percentText(frontFaceWidth(0.6))} at 0.6c to {percentText(frontFaceWidth(rhicSpeed))} for a gold ion, while the cube&rsquo;s photograph stays between {plain(photographWidth(rhicSpeed), 3)} and {plain(photographWidth(marks[1].speed), 3)} of its rest width and the sphere&rsquo;s outline never changes. <strong>Why it matters</strong>: the page&rsquo;s result, that a camera sees a turned cube and not a squashed one, holds all the way up to a particle accelerator&rsquo;s speeds; the flat disk is a measurement, not a snapshot. These are our calculations.
      </p>
    </>
  )
}

// ---- Section 3: published figures, checked ----
function PublishedCheck() {
  const rhicGamma = lorentzFactorFromKineticGeVPerNucleon(LBL_RHIC_ENERGY_PER_NUCLEON_GEV)
  const rhicSpeed = speedFromLorentzFactor(rhicGamma)
  const [d90, d95] = KRAUS_DICE_SPEED_FRACTIONS
  return (
    <>
      <p style={paragraph}>
        Berkeley Lab, Brookhaven and Physics World give statements we can set beside this page&rsquo;s rule. The animation below the table is from Wikimedia Commons.
      </p>
      <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Published statements beside this page&rsquo;s arithmetic</caption>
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
              <td style={cell}>How flat the gold ions are</td>
              <td style={cell}>Brookhaven: the ions &ldquo;appear as flat disks because of a relativistic effect called &lsquo;Lorentz contraction&rsquo;&rdquo;; it gives no thickness. Berkeley Lab: &ldquo;100 billion electron volts (100 GeV) per nucleon&rdquo;</td>
              <td style={cell}>γ = {plain(rhicGamma, 4)}, speed {plain(rhicSpeed, 7)}c, thickness {percentText(1 / rhicGamma)} of the diameter</td>
              <td style={cell}>&ldquo;Flat disks&rdquo; fits: about a hundredth as thick as wide. The thickness is our arithmetic; neither lab page gives one.</td>
            </tr>
            <tr>
              <td style={cell}>What a camera sees of a cube</td>
              <td style={cell}>Physics World: it &ldquo;will thus look the same as an undistorted, rotated, non-relativistic cube&rdquo;; the side face is L(v/c); &ldquo;θ = arcsin(v/c)&rdquo;</td>
              <td style={cell}>At {d90}c the side face is {plain(trailingFaceWidth(d90), 3)} of the edge and the turn is {plain(apparentTurnDegrees(d90), 4)}°</td>
              <td style={cell}>The same relations as this page&rsquo;s trailing face β and turn arcsin β.</td>
            </tr>
            <tr>
              <td style={cell}>Dice in Kraus&rsquo;s pictures</td>
              <td style={cell}>Physics World&rsquo;s captions: dice at &ldquo;90% of the speed of light&rdquo; and &ldquo;95%&rdquo;</td>
              <td style={cell}>Turns of {plain(apparentTurnDegrees(d90), 4)}° and {plain(apparentTurnDegrees(d95), 4)}°; front faces of {plain(frontFaceWidth(d90), 3)} and {plain(frontFaceWidth(d95), 3)}</td>
              <td style={cell}>Our arithmetic; the article gives the speeds, not the angles.</td>
            </tr>
            <tr>
              <td style={cell}>A moving sphere</td>
              <td style={cell}>Physics World: it will &ldquo;retain a circular outline no matter what its speed&rdquo;</td>
              <td style={cell}>The outline has a radius of {plain(sphereOutlineRadius(d90), 4)}, {plain(sphereOutlineRadius(rhicSpeed), 4)} at the gold ion&rsquo;s speed (a sphere of radius 1)</td>
              <td style={cell}>The same: a circle of the sphere&rsquo;s own radius at every speed.</td>
            </tr>
            <tr>
              <td style={cell}>What people used to expect</td>
              <td style={cell}>Weisskopf (the article&rsquo;s opening): &ldquo;We all believed that&hellip; an object in motion appears to be contracted in the direction of motion&rdquo;</td>
              <td style={cell}>At {d90}c a sphere would be measured {plain(frontFaceWidth(d90), 3)} as thick as wide: an ellipse, as the belief said</td>
              <td style={cell}>The belief describes the lab&rsquo;s measurement, not the photograph.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, five published statements beside the arithmetic of this page. <strong>What it means</strong>: Physics World&rsquo;s cube, its side face L(v/c) and its sphere&rsquo;s circular outline all come out of the rule you tested, and Brookhaven&rsquo;s flat disks are a fair description of the lab&rsquo;s measurement at {plain(rhicGamma, 3)} times the rest energy per nucleon. <strong>Why it matters</strong>: a mistake that took physicists a long time to correct is only a matter of which question you ask: what a ruler measures at one instant, or what a camera records from light that left at different times. These are our calculations from the sources&rsquo; numbers.
      </p>
      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={TERRELL_SPHERE_IMAGE}
          alt="An animation with two wire-grid globes side by side, labelled Measured Contraction on the left and Visual Appearance on the right, with the speed shown at the bottom. At speed 0 the two are identical round globes. As the speed rises the left one narrows into a thin upright ellipse and, at 0.999999 c, a single vertical line, while the right one stays a round globe whose grid of lines tilts as if the globe were turned; a small red cross marks the point nearest the eye."
          width={1080}
          height={560}
          style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '8px', border: '1px solid var(--border-color, #ccc)', background: '#fff' }}
        />
        <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
          <p style={{ margin: '0 0 0.4rem' }}>
            <strong>&ldquo;Comparing the measured shape of a Lorentz-contracted sphere versus its visual appearance.&rdquo;</strong> This is a looping animation (104 frames, about 22 seconds) of a sphere at speeds from 0 to 0.999999c. The description on Wikimedia Commons says the sphere is &ldquo;observed from three diameters distance from its nearest point on the surface&rdquo;, so its camera is close, not far away like this page&rsquo;s. We viewed its frames at speeds 0, 0.20, 0.40, 0.52, 0.70, 0.90 and 0.999999c.
          </p>
          <ul style={{ margin: '0 0 0.4rem', paddingLeft: '1.25rem' }}>
            <li><strong>Look at</strong> the left globe, narrowing to a thin ellipse at 0.90c and a single line at 0.999999c. <strong>What it means:</strong> this is the lab&rsquo;s measured shape at one instant, the flat disk. <strong>Why it matters:</strong> it is the contraction you met in the first chapter, drawn as the lab&rsquo;s ruler gives it.</li>
            <li><strong>Look at</strong> the right globe, round at every speed shown. <strong>What it means:</strong> the camera&rsquo;s outline stays a circle, though the grid of lines on it tilts as if the globe were turned. <strong>Why it matters:</strong> it is the picture of this page&rsquo;s result for a sphere: no flat disk.</li>
            <li><strong>Look at</strong> the small red cross. <strong>What it means:</strong> Commons says it marks &ldquo;the point closest to the eye&rdquo;; in our frames it moves from the middle to the right-hand edge as the speed rises. <strong>Why it matters:</strong> the camera sees a different part of the sphere facing it, which is the turn.</li>
          </ul>
          <p style={{ margin: 0, color: 'var(--text-muted)' }}>
            <strong>Where the picture comes from.</strong> <em>A computer drawing, not a photograph or a measurement.</em> Credit: &ldquo;Terrell Rotation Sphere.gif&rdquo; by Prokaryotic Caspase Homolog, own work, 5 November 2022 (current version 8 November 2022), on Wikimedia Commons, licensed
            <ExternalLink href="https://creativecommons.org/licenses/by-sa/4.0/"> CC BY-SA 4.0</ExternalLink>. Shown unchanged, at its original size of 1,080 by 560 pixels; the licence&rsquo;s share-alike term applies to any version made from it. Commons&rsquo; description says the circular outline comes from the transformation being a conformal map, with a proof in Penrose and Rindler&rsquo;s &ldquo;Spinors and Spacetime&rdquo; (not read here).
          </p>
        </figcaption>
      </figure>
      <p style={note}>
        <strong>Where the real figures come from.</strong> <em>Measured and published:</em> every statement in the &ldquo;source says&rdquo; column. <em>Calculated here:</em> the &ldquo;rule gives&rdquo; column. <em>Not claimed:</em> that Berkeley Lab&rsquo;s 100 GeV is kinetic or total energy (the page does not say; the difference changes γ by about 1 percent); that a nucleus has a sharp edge.
      </p>
    </>
  )
}

const LINKS = [
  { href: 'https://physicsworld.com/a/the-invisibility-of-length-contraction/', label: 'Physics World: “The invisibility of length contraction” (David Appell, 13 August 2019)', what: 'the history of the mistake and its correction, with the cube, the sphere and the dice pictures. Some of it sits behind a free-account wall. Read through a helper.' },
  { href: 'https://physicstoday.aip.org/features/the-visual-appearance-of-rapidly-moving-objects', label: 'Physics Today: “The visual appearance of rapidly moving objects” (Victor Weisskopf, September 1960)', what: 'the 1960 article that explained the result for physicists. Only its opening is readable on the page; the rest is a PDF that we did not read.' },
  { href: 'https://www.bnl.gov/RHIC/physics.php', label: 'Brookhaven National Laboratory: The Physics of RHIC', what: 'the animation of gold ions about to collide and its footnote about “flat disks”. It gives no energy and no thickness. Read through a helper.' },
  { href: 'https://www2.lbl.gov/Science-Articles/Archive/RHIC-first.html', label: 'Berkeley Lab: RHIC Records First Head-on Collisions (19 June 2000)', what: 'the first head-on collisions of gold nuclei at 100 GeV a nucleon. Read through a helper.' },
  { href: 'https://commons.wikimedia.org/wiki/File:Terrell_Rotation_Sphere.gif', label: 'Wikimedia Commons: Terrell Rotation Sphere.gif', what: 'the animation above, with its description and licence.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1905', what: 'Einstein’s paper, which Physics World says “had said that such a sphere would look like an ellipsoid”.', src: 'Physics World' },
    { when: '1922', what: 'Lorentz “erroneously claimed” that the contraction could be photographed.', src: 'Physics World' },
    { when: '1924', what: 'Anton Lampa publishes a paper on how a moving rod looks (Zeitschrift für Physik 27, 138); it is “largely overlooked”.', src: 'Physics World' },
    { when: '1940', what: 'Gamow’s Mr Tompkins shows bicycles “simply shortened”, which Physics World says gets length contraction wrong.', src: 'Physics World' },
    { when: '1957', what: 'Terrell first has the idea, in an internal article at Los Alamos.', src: 'Physics World' },
    { when: '1959', what: 'Terrell (Physical Review 116, 1041) and Penrose (Proceedings of the Cambridge Philosophical Society 55, 137) publish, working independently.', src: 'Physics World; Physics Today' },
    { when: 'Sept 1960', what: 'Weisskopf writes the Physics Today article for physicists.', src: 'Physics Today' },
    { when: '12 June 2000', what: 'RHIC records its first head-on collisions of gold nuclei, at up to 100 GeV a nucleon.', src: 'Berkeley Lab' },
    { when: '2019', what: 'Physics World publishes “The invisibility of length contraction”.', src: 'Physics World' },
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

export function RotatedObjectFieldGuide() {
  const rhicGamma = lorentzFactorFromKineticGeVPerNucleon(LBL_RHIC_ENERGY_PER_NUCLEON_GEV)
  const marks = guideRotatedMarks()
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="rotated-object-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The measured and the photographed field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found that a camera records a fast cube turned, not squashed. This guide tells how long that took physicists to get right, draws what the lab measures beside what a camera records for a cube and a sphere at speeds up to a gold ion&rsquo;s, checks published statements against the rule you used,
        sorts popular ideas into myth, fact and open question, and says where the sources differ. Seven short sections, with a picture of our own, buttons and a slider, an animation and two tables. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Claim</th><th style={cell}>Verdict</th><th style={cell}>In plain words</th></tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“A fast object looks squashed in a photograph.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Physics World: the object “wouldn’t look shorter at all”; it “will appear to be the same length, but rotated”. Weisskopf’s article opens: “We all believed that… an object in motion appears to be contracted in the direction of motion”, and says that is wrong.</td>
            </tr>
            <tr>
              <td style={cell}>“Even Einstein and Lorentz saw this right.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Physics World: Einstein’s 1905 paper “had said that such a sphere would look like an ellipsoid”, and “in 1922 Lorentz erroneously claimed” the contraction could be photographed.</td>
            </tr>
            <tr>
              <td style={cell}>“Terrell and Penrose were the first to notice.”</td>
              <td style={cell}><strong>Not quite</strong></td>
              <td style={cell}>Physics World: Anton Lampa published on it in 1924, “largely overlooked”; Terrell had the idea in 1957; the 1959 papers of Terrell and Penrose were independent.</td>
            </tr>
            <tr>
              <td style={cell}>“A photograph of a fast sphere is always a circle.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>Physics World: it will “retain a circular outline no matter what its speed”. By this page’s rule the outline’s radius is {plain(sphereOutlineRadius(0.9), 4)} of the sphere’s own at 0.9c and {plain(sphereOutlineRadius(marks[4].speed), 4)} at a gold ion’s speed.</td>
            </tr>
            <tr>
              <td style={cell}>“Brookhaven’s flat disks are an illusion.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Brookhaven: “The ions appear as flat disks because of … ‘Lorentz contraction’.” Physics World: “there is little doubt that Lorentz contraction occurs if length is measured”, at one instant of the lab’s time. A flat disk is a measurement; a camera would not show it.</td>
            </tr>
            <tr>
              <td style={cell}>“Length contraction has been measured directly.”</td>
              <td style={cell}><strong>Still open, as of 2019</strong></td>
              <td style={cell}>Physics World (2019): “Length contraction has never been directly measured”; its effects show up, for example, in the magnetic force between wires. The laboratory test already on this page imitates a fast object; it did not move anything fast.</td>
            </tr>
            <tr>
              <td style={cell}>“A gold ion is flatter than a hundredth of its width.”</td>
              <td style={cell}><strong>By our arithmetic, yes</strong></td>
              <td style={cell}>With Berkeley Lab’s 100 GeV a nucleon, γ = {plain(rhicGamma, 4)} and the lab measures the thickness at {percentText(1 / rhicGamma)} of the diameter. Neither lab page gives a thickness.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Measured and photographed">
        <Label kind="page-numbers" />
        <MeasuredSection />
      </Section>

      <Section n={3} title="Published statements, checked against this page’s rule">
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
            <tr><td style={cell}>A camera records a fast sphere as a circle of its own radius</td><td style={cell}>Physics World; this page’s rule, tested</td><td style={cell}><strong>Published and calculated</strong></td></tr>
            <tr><td style={cell}>A cube is recorded turned by arcsin(v/c)</td><td style={cell}>Physics World’s figure caption; this page’s rule</td><td style={cell}><strong>Published and calculated</strong>, for a camera far away</td></tr>
            <tr><td style={cell}>The history (Einstein 1905, Lorentz 1922, Lampa 1924, Terrell and Penrose 1959)</td><td style={cell}>Physics World, 2019</td><td style={cell}><strong>Published</strong>; the original papers were not read</td></tr>
            <tr><td style={cell}>A gold ion is measured {percentText(1 / rhicGamma)} as thick as wide</td><td style={cell}>Berkeley Lab’s 100 GeV a nucleon and this page’s rule</td><td style={cell}><strong>Our calculation</strong>; neither lab gives a thickness</td></tr>
            <tr><td style={cell}>Weisskopf’s article says the old belief is wrong</td><td style={cell}>Its opening on Physics Today’s page</td><td style={cell}><strong>Published</strong>; only the opening was read, the rest is a PDF</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Measured or not?</strong> Physics World says both that “there is little doubt that Lorentz contraction occurs if length is measured” and that “Length contraction has never been directly measured”. This guide gives both as written and does not reconcile them.</li>
          <li><strong>The ion’s speed.</strong> Berkeley Lab gives 100 GeV a nucleon without saying whether that is energy of motion or total energy; the gold ion’s γ changes by about 1 percent either way. A search result gave other numbers (a factor of 100, “about 1 percent”) from a page we did not read; they are not used.</li>
          <li><strong>A camera far away or near.</strong> This page’s cube is photographed from far away, where the rays are nearly parallel. The animation’s camera is three diameters from the sphere, and Physics World says a sphere keeps its circular outline “no matter what its speed and subtended solid angle”, that is, however large it looks; for a cube, the page’s laboratory paper says near cameras give curved edges (earlier on this page).</li>
          <li><strong>Weisskopf.</strong> Only the opening of the Physics Today article was readable; the statement of what a photograph shows is from Physics World.</li>
          <li><strong>A nucleus is not a hard sphere.</strong> It has no sharp edge, so “the diameter” and the sphere are ideas, not measurements.</li>
          <li><strong>Not read.</strong> Terrell’s, Penrose’s and Lampa’s papers, Brookhaven’s image page, Kraus’s dice site. Not covered: how a spinning object looks, how colour and brightness change (the last two experiments) and what an eye, rather than a camera, would see.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Five pages, each opening in a new tab.</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 19 December 2026 through a helper: Berkeley Lab&rsquo;s &ldquo;RHIC Records First Head-on Collisions&rdquo;, Brookhaven&rsquo;s &ldquo;The Physics of RHIC&rdquo;, Physics World&rsquo;s &ldquo;The invisibility of length contraction&rdquo; (part sits behind a free-account wall), the opening of Weisskopf&rsquo;s Physics Today article and Wikimedia Commons&rsquo; file page for the animation; seven frames of the animation were viewed.
        Read earlier and kept: the pages already linked on this chapter (Hornof and others, TU Wien, Penrose&rsquo;s citation page), NIST&rsquo;s masses. Not read: the original papers. Every width, thickness, turn and γ in the tables is this page&rsquo;s own calculation.
      </p>
    </div>
  )
}
