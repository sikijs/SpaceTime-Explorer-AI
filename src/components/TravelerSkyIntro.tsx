import type { CSSProperties, ReactNode } from 'react'
import { DEFAULT_SOURCE_NM } from '../physics/dopplerShift'
import { TravelerSkyHook } from './TravelerSkyFieldGuide'

// The introduction, the "Words and formulas" entries and the "Want to know more?" links of Experiment 9. Rebuilt in the audit of 2026-11-24
// from docs/audit/spacetime-geometry/09-draft-wording.md (approved by the owner on 2026-11-24, "all defaults", §28.1). Nothing here says which
// way a brightness changes, or that it changes at all (§12): the drawings show what brightness is made of and who the two observers are.

export const PART_ONE_SPEED = 0.6

const small: CSSProperties = { fontSize: '0.875rem', color: 'var(--text-muted)' }
const para: CSSProperties = { marginTop: 0, marginBottom: '0.75rem' }
const TEXT = '#e2e8f0'
const MUTED = '#94a3b8'
const SVG: CSSProperties = { display: 'block', width: '100%', maxWidth: '640px', height: 'auto', border: '1px solid var(--border-color, #ccc)', borderRadius: '8px', backgroundColor: '#0b1020' }

// Terms the introduction defines, repeated in the "Words and formulas" panel with no new claims. The formula for the brightness factor is
// added to this panel after the run.
export const REFERENCE_ENTRIES: { term: string; meaning: string }[] = [
  { term: 'Lab observer and traveler', meaning: 'the lab observer is at rest relative to the stars, sitting at the centre of the ring. The traveler flies through the middle of the ring at a steady speed.' },
  { term: 'Direction of travel and the angle θ', meaning: 'the direction of travel is the way the traveler is moving, drawn as an arrow. θ (the Greek letter “theta”) is how far a star is from straight ahead, in degrees: 0° is straight ahead, 90° is exactly sideways, 180° is straight behind. (As in Experiment 7.)' },
  { term: 'Speed written as 0.6c', meaning: 'a fraction of the speed of light, c. 0.6c is six tenths of the speed of light.' },
  { term: 'Frequency, wavelength and color', meaning: 'frequency is how many wave crests pass you each second, and wavelength is the distance between two crests, written in nanometres (nm). A higher frequency means a shorter wavelength and a bluer color. The eye sees about 400 nm to 700 nm; shorter is ultraviolet (UV) and longer is infrared (IR). (As in Experiment 8.)' },
  { term: 'The shift factor f′ ÷ f', meaning: 'the frequency the traveler measures divided by the frequency the lab measures for the same light. 2.00 means twice the frequency, and 0.50 means half. (As in Experiment 8.)' },
  { term: 'Photon', meaning: 'a tiny packet of light. Light from a star reaches you as a stream of photons. The photons of a bluer light carry more energy each than the photons of a redder light.' },
  {
    term: 'Photon energy: energy = h × frequency',
    meaning:
      'the energy of one photon is its frequency multiplied by Planck’s constant, h = 6.626 × 10⁻³⁴ joule-seconds. The frequency of light is the speed of light, 3.0 × 10⁸ metres per second, divided by its wavelength in metres. Worked example, hydrogen’s red photon of 656 nm: frequency = 3.0 × 10⁸ ÷ 6.56 × 10⁻⁷ ≈ 4.6 × 10¹⁴ per second, so energy ≈ 6.626 × 10⁻³⁴ × 4.6 × 10¹⁴ ≈ 3.0 × 10⁻¹⁹ joules. Its violet photon of 410 nm has about 7.3 × 10¹⁴ per second, so about 4.8 × 10⁻¹⁹ joules, about 1.6 times as much.',
  },
  { term: 'Electromagnetic field', meaning: 'the field that fills space and carries light and other radiation. A photon is one packet of energy of that field. It is not a substance that carries photons.' },
  { term: 'Thermal radiation', meaning: 'the photons that any hot object gives out because it is hot. Your skin gives out mostly infrared, and a glowing heating element gives out infrared and visible light. Heat itself is energy moving from hotter to cooler; a photon carries energy but is not “heat inside a packet”.' },
  { term: 'Sensor facing the star', meaning: 'a flat surface turned toward the star that collects its light. Brightness is measured by what lands on it.' },
  { term: 'Brightness', meaning: 'how much energy the light from a star brings to a surface facing the star each second. A brighter star brings more. It is the number of photons arriving each second multiplied by the energy of each. Here it means what an instrument facing the star measures, not what an eye reports.' },
  { term: 'The brightness factor B′ ÷ B', meaning: 'the brightness the traveler measures divided by the brightness the lab measures for the same star. 2.00 means twice as bright, and 0.50 means half as bright.' },
  { term: 'The three layers', meaning: 'when you run the experiment, the traveler’s sky is built in three layers: first where each star is (the direction), then its color, then its brightness.' },
]

// Added to the panel only after the run: the formula and its worked example show which way a brightness changes, which the predictions ask (§12).
export const FORMULA_ENTRIES: { term: string; meaning: string }[] = [
  {
    term: 'The brightness factor formula',
    meaning:
      'B′ ÷ B = (f′ ÷ f)² = ((1 + β cos θ) ÷ D)², where θ is the lab’s angle for the star, β is the traveler’s speed as a fraction of c, cos is a number between 1 (straight ahead) and −1 (straight behind), and D = √(1 − β²) is the time dilation factor of Experiment 3. The factor is squared because two things change at once: the photons arrive f′ ÷ f times as often, and each carries f′ ÷ f times the energy. Example: β = 0.6, so D = 0.8. For the star the lab sees sideways, cos 90° = 0, so f′ ÷ f = 1 ÷ 0.8 = 1.25 and B′ ÷ B = 1.25 × 1.25 = 1.56. The stars have not changed; each observer measures the light that reaches them.',
  },
]

// Drawing A: what brightness is made of. It uses made-up numbers (100 photons at 2 units, 50 photons at 4 units) and no moving observer.
function DrawingA() {
  return (
    <svg viewBox="0 0 640 250" style={SVG} role="img" aria-label="Drawing A. A star on the left sends a row of photons to a flat sensor on the right. Brightness is the number of photons landing each second times the energy of each photon. 100 photons a second at 2 units each, and 50 photons a second at 4 units each, both give 200 units a second.">
      <text x="12" y="24" fill={TEXT} fontSize="18" fontWeight="bold">Drawing A: what brightness is made of</text>
      <circle cx="60" cy="92" r="16" fill="#facc15" />
      <text x="60" y="130" fill={TEXT} fontSize="15" textAnchor="middle">a star</text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={130 + i * 52} cy={92 + (i % 2 === 0 ? -6 : 6)} r="5" fill="#38bdf8" />
      ))}
      <text x="270" y="64" fill="#38bdf8" fontSize="15" textAnchor="middle">photons (tiny packets of light)</text>
      <rect x="520" y="52" width="14" height="80" fill={TEXT} />
      <text x="527" y="150" fill={TEXT} fontSize="15" textAnchor="middle">sensor facing</text>
      <text x="527" y="168" fill={TEXT} fontSize="15" textAnchor="middle">the star</text>
      <rect x="12" y="184" width="196" height="46" rx="4" fill="none" stroke={MUTED} />
      <text x="110" y="204" fill={TEXT} fontSize="14" textAnchor="middle">photons landing each second:</text>
      <text x="110" y="222" fill={TEXT} fontSize="14" textAnchor="middle">count them</text>
      <text x="224" y="214" fill={TEXT} fontSize="22" textAnchor="middle">×</text>
      <rect x="240" y="184" width="196" height="46" rx="4" fill="none" stroke={MUTED} />
      <text x="338" y="204" fill={TEXT} fontSize="14" textAnchor="middle">energy of each photon:</text>
      <text x="338" y="222" fill={TEXT} fontSize="14" textAnchor="middle">bluer is more</text>
      <text x="452" y="214" fill={TEXT} fontSize="22" textAnchor="middle">=</text>
      <rect x="468" y="184" width="160" height="46" rx="4" fill="none" stroke="#facc15" />
      <text x="548" y="204" fill="#facc15" fontSize="14" textAnchor="middle">brightness: energy</text>
      <text x="548" y="222" fill="#facc15" fontSize="14" textAnchor="middle">collected each second</text>
    </svg>
  )
}

// Drawing B: the same moment, two instruments. No arrow says which way anything changes.
function DrawingB() {
  return (
    <svg viewBox="0 0 640 230" style={SVG} role="img" aria-label="Drawing B. The lab observer, who is not moving, and the traveler, who is moving, are at the centre of the ring at the same moment. A star sends a ray of light to both. Each measures the direction, color and brightness of the light.">
      <text x="12" y="24" fill={TEXT} fontSize="18" fontWeight="bold">Drawing B: the same moment, two instruments</text>
      <circle cx="260" cy="96" r="58" fill="none" stroke={MUTED} strokeDasharray="6 5" />
      <text x="260" y="40" fill={MUTED} fontSize="14" textAnchor="middle">centre of the ring</text>
      <rect x="236" y="104" width="18" height="18" fill="#38bdf8" />
      <text x="250" y="142" fill="#38bdf8" fontSize="14" textAnchor="end">lab observer</text>
      <text x="250" y="158" fill="#38bdf8" fontSize="14" textAnchor="end">(not moving)</text>
      <polygon points="288,84 266,76 266,92" fill="#c4b5fd" />
      <text x="300" y="130" fill="#c4b5fd" fontSize="14">traveler (moving, at the</text>
      <text x="300" y="146" fill="#c4b5fd" fontSize="14">speed you choose)</text>
      <circle cx="580" cy="96" r="14" fill="#facc15" />
      <text x="580" y="130" fill={TEXT} fontSize="14" textAnchor="middle">one star</text>
      <line x1="564" y1="96" x2="296" y2="96" stroke="#facc15" strokeWidth="2" strokeDasharray="6 4" />
      <text x="430" y="86" fill="#facc15" fontSize="14" textAnchor="middle">a ray of its light reaches both</text>
      <rect x="12" y="180" width="616" height="38" rx="4" fill="none" stroke={MUTED} />
      <text x="320" y="204" fill={TEXT} fontSize="15" textAnchor="middle">each measures, for each star: the direction, the color and the brightness</text>
    </svg>
  )
}

// Drawing C: the wave and the photons. The wave is drawn across a straight path; its strength (height) and its frequency (how close the crests are)
// are the two things that match brightness and the energy of each photon. No moving observer appears.
function wavePath(x0: number, x1: number, y: number, amplitude: number, wavelength: number): string {
  const points: string[] = []
  for (let x = x0; x <= x1; x += 2) points.push(`${x === x0 ? 'M' : 'L'} ${x} ${(y - amplitude * Math.sin(((x - x0) / wavelength) * 2 * Math.PI)).toFixed(1)}`)
  return points.join(' ')
}

function DrawingC() {
  return (
    <svg
      viewBox="0 0 640 480"
      style={SVG}
      role="img"
      aria-label="Drawing C. A light wave is drawn across a straight path. The height of the wiggle is the strength of the fields, which sets the energy arriving each second. How close the crests are is the frequency, which sets the energy of each photon. A wave twice as strong with the same color brings four times the energy each second. A wave with the same strength and a bluer color brings the same energy each second in bigger packets, so fewer photons."
    >
      <text x="12" y="24" fill={TEXT} fontSize="18" fontWeight="bold">Drawing C: the wave and the photons</text>

      <text x="12" y="52" fill={TEXT} fontSize="14" fontWeight="bold">One light wave</text>
      <line x1="40" y1="104" x2="600" y2="104" stroke={MUTED} strokeWidth="2" strokeDasharray="6 5" />
      <polygon points="612,104 600,98 600,110" fill={MUTED} />
      <path d={wavePath(40, 560, 104, 28, 104)} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
      <line x1="170" y1="76" x2="170" y2="104" stroke="#facc15" strokeWidth="3" />
      <text x="178" y="68" fill="#facc15" fontSize="13">strength: how big the fields get</text>
      <text x="606" y="150" fill={MUTED} fontSize="13" textAnchor="end">the path (a straight line): the light travels this way →</text>
      <line x1="170" y1="166" x2="274" y2="166" stroke="#c4b5fd" strokeWidth="3" />
      <line x1="170" y1="160" x2="170" y2="172" stroke="#c4b5fd" strokeWidth="2" />
      <line x1="274" y1="160" x2="274" y2="172" stroke="#c4b5fd" strokeWidth="2" />
      <text x="222" y="190" fill="#c4b5fd" fontSize="13" textAnchor="middle">one repeat (crest to crest): how fast it repeats gives the color</text>

      <text x="12" y="224" fill={TEXT} fontSize="14" fontWeight="bold">What each feature of the wave sets</text>
      <text x="12" y="244" fill="#facc15" fontSize="13">strength (squared) sets the energy arriving each second: the brightness</text>
      <text x="12" y="262" fill="#c4b5fd" fontSize="13">frequency (color) sets the energy of each photon</text>
      <text x="12" y="280" fill={TEXT} fontSize="13">number of photons each second = brightness ÷ energy of each photon</text>

      <text x="12" y="312" fill={TEXT} fontSize="14" fontWeight="bold">Two changes to the wave (the thin wave is the starting wave)</text>
      <rect x="12" y="322" width="300" height="148" rx="4" fill="none" stroke={MUTED} />
      <path d={wavePath(24, 300, 360, 14, 52)} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.5" />
      <path d={wavePath(24, 300, 405, 28, 52)} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
      <text x="162" y="452" fill={TEXT} fontSize="12" textAnchor="middle">twice as strong, same color:</text>
      <text x="162" y="465" fill={TEXT} fontSize="12" textAnchor="middle">4× the energy each second</text>
      <rect x="328" y="322" width="300" height="148" rx="4" fill="none" stroke={MUTED} />
      <path d={wavePath(340, 616, 360, 14, 52)} fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.5" />
      <path d={wavePath(340, 616, 405, 14, 26)} fill="none" stroke="#c4b5fd" strokeWidth="2.5" />
      <text x="478" y="452" fill={TEXT} fontSize="12" textAnchor="middle">same strength, bluer: same energy</text>
      <text x="478" y="465" fill={TEXT} fontSize="12" textAnchor="middle">each second, in bigger packets (fewer photons)</text>
    </svg>
  )
}

// Drawing D: photons are not beads riding the wiggle. Left: the photons travel in a straight line and the wiggle is the field strength, drawn
// beside the path, not under the photons. Right: photons land one at a time on a screen; where the wave is stronger, more of them land. The
// dots are placed at fixed, evenly spread quantiles of the same bell curve that is drawn above the screen, so they pile up under its hump. The
// positions are made up for the picture.
const LANDING_QUANTILES = [0.05, 0.16, 0.26, 0.37, 0.49, 0.61, 0.74, 0.89, 1.05, 1.26, 1.54, 2.03]
const SCREEN_CENTRE = 490
const SCREEN_SPREAD = 55

function DrawingD() {
  const strengthCurve = Array.from({ length: 61 }, (_, i) => {
    const x = 360 + i * 4.33
    const strength = Math.exp(-(((x - SCREEN_CENTRE) / SCREEN_SPREAD) ** 2) / 2)
    return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${(168 - 70 * strength).toFixed(1)}`
  }).join(' ')
  const dots = LANDING_QUANTILES.flatMap((z, i) => [-1, 1].map((side, j) => ({ x: SCREEN_CENTRE + side * z * SCREEN_SPREAD, y: 196 + ((i * i * 11 + j * 29 + i * 5 + 7) % 62) })))
  return (
    <svg
      viewBox="0 0 640 400"
      style={SVG}
      role="img"
      aria-label="Drawing D. Left: photons are drawn as dots travelling along a straight line, with the wavy line of field strength drawn separately above it. The photons do not sit on the wiggle and do not zigzag. Right: photons land one at a time on a screen, and where the wave is stronger more of them land."
    >
      <text x="12" y="24" fill={TEXT} fontSize="18" fontWeight="bold">Drawing D: photons do not ride the wiggle</text>

      <text x="12" y="56" fill={TEXT} fontSize="14" fontWeight="bold">Along the path</text>
      <path d={wavePath(30, 300, 120, 24, 90)} fill="none" stroke="#38bdf8" strokeWidth="2" strokeOpacity="0.7" />
      <text x="30" y="86" fill="#38bdf8" fontSize="12">the wave: field strength rising and falling</text>
      <text x="30" y="168" fill="#38bdf8" fontSize="12">strength = how tall the wiggle is,</text>
      <text x="30" y="184" fill="#38bdf8" fontSize="12">not how far apart the crests are</text>
      <line x1="30" y1="210" x2="300" y2="210" stroke={MUTED} strokeWidth="2" strokeDasharray="6 5" />
      <polygon points="312,210 300,204 300,216" fill={MUTED} />
      {[50, 100, 150, 200, 250].map((x) => (
        <circle key={x} cx={x} cy="210" r="7" fill="#facc15" />
      ))}
      <text x="30" y="242" fill="#facc15" fontSize="13">photons: dots in a straight line.</text>
      <text x="30" y="260" fill="#facc15" fontSize="13">They do not sit on the wiggle,</text>
      <text x="30" y="278" fill="#facc15" fontSize="13">and they do not zigzag.</text>
      <text x="30" y="318" fill={MUTED} fontSize="12">The wave and the photons are one light,</text>
      <text x="30" y="334" fill={MUTED} fontSize="12">described two ways. There is no photon</text>
      <text x="30" y="350" fill={MUTED} fontSize="12">sitting on a wave.</text>

      <line x1="340" y1="40" x2="340" y2="384" stroke={MUTED} strokeOpacity="0.5" />

      <text x="356" y="56" fill={TEXT} fontSize="14" fontWeight="bold">What the wave tells you</text>
      <text x="356" y="74" fill={TEXT} fontSize="14" fontWeight="bold">about where photons land</text>
      <text x="356" y="96" fill={MUTED} fontSize="12">Light shone at a screen, seen from the front.</text>
      <path d={strengthCurve} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
      <rect x="360" y="170" width="260" height="100" fill="#0f172a" stroke={MUTED} />
      {dots.map((dot, i) => (
        <circle key={i} cx={dot.x} cy={dot.y} r="3.4" fill="#facc15" />
      ))}
      <text x="356" y="306" fill="#38bdf8" fontSize="12">blue hump: how tall the wave’s wiggle is</text>
      <text x="356" y="322" fill="#38bdf8" fontSize="12">at each place (its strength)</text>
      <text x="356" y="344" fill="#facc15" fontSize="12">yellow dots: photons, each landing as</text>
      <text x="356" y="360" fill="#facc15" fontSize="12">one spot, one at a time</text>
      <text x="356" y="382" fill={TEXT} fontSize="12" fontWeight="bold">Taller wiggle: more photons land.</text>
    </svg>
  )
}

// Drawing E: one fire sends out two kinds of photon, and each lands on something different. An illustration only: no measured numbers are drawn.
function photonDots(x0: number, y0: number, x1: number, y1: number, n: number) {
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 0.5) / n
    return { x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t }
  })
}

function DrawingE() {
  const IR = '#f87171'
  const VIS = '#facc15'
  return (
    <svg viewBox="0 0 640 320" style={SVG} role="img" aria-label="Drawing E. A fire on the left sends out two kinds of photon. Infrared photons travel to a hand on the upper right and are absorbed by the skin, which warms up. Visible photons travel to an eye on the lower right and the eye detects them, so you see light. Both kinds are photons.">
      <defs>
        <marker id="arrE-ir" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={IR} /></marker>
        <marker id="arrE-vis" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={VIS} /></marker>
      </defs>
      <text x="12" y="24" fill={TEXT} fontSize="18" fontWeight="bold">Drawing E: one fire, two kinds of photon</text>
      <path d="M70,215 C40,185 58,160 66,138 C72,160 88,150 84,120 C112,150 118,190 98,215 Z" fill="#fb923c" />
      <path d="M72,215 C58,198 68,184 76,170 C82,186 92,196 84,215 Z" fill="#facc15" />
      <text x="76" y="240" fill={TEXT} fontSize="15" textAnchor="middle">a fire</text>
      <text x="76" y="258" fill={MUTED} fontSize="13" textAnchor="middle">(gives out photons of many energies)</text>

      <line x1="130" y1="150" x2="470" y2="100" stroke={IR} strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#arrE-ir)" />
      {photonDots(140, 148.5, 455, 102, 5).map((p, i) => (<circle key={i} cx={p.x} cy={p.y} r="5" fill={IR} />))}
      <text x="270" y="102" fill={IR} fontSize="14" textAnchor="middle">infrared photons (lower energy)</text>
      <rect x="482" y="62" width="130" height="64" rx="16" fill="#7c2d12" stroke="#fdba74" strokeWidth="2" />
      <text x="547" y="88" fill={TEXT} fontSize="14" textAnchor="middle" fontWeight="bold">your hand</text>
      <text x="547" y="108" fill={TEXT} fontSize="13" textAnchor="middle">(skin) warms up</text>
      <text x="547" y="146" fill={IR} fontSize="13" textAnchor="middle">the skin absorbs them</text>

      <line x1="130" y1="190" x2="470" y2="236" stroke={VIS} strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#arrE-vis)" />
      {photonDots(140, 191.5, 455, 234, 5).map((p, i) => (<circle key={i} cx={p.x} cy={p.y} r="5" fill={VIS} />))}
      <text x="270" y="232" fill={VIS} fontSize="14" textAnchor="middle">visible photons (higher energy)</text>
      <ellipse cx="540" cy="240" rx="40" ry="22" fill="none" stroke={TEXT} strokeWidth="2" />
      <circle cx="540" cy="240" r="11" fill={TEXT} />
      <circle cx="540" cy="240" r="5" fill="#0b1020" />
      <text x="540" y="282" fill={TEXT} fontSize="14" textAnchor="middle" fontWeight="bold">your eye</text>
      <text x="540" y="300" fill={VIS} fontSize="13" textAnchor="middle">detects them: you see light</text>
    </svg>
  )
}

// Drawing F: a pond ripple beside light crossing empty space. Left: a disturbance in a material, any size. Right: packets crossing empty space.
function DrawingF() {
  const WATER = '#38bdf8'
  const PH = '#facc15'
  return (
    <svg viewBox="0 0 640 340" style={SVG} role="img" aria-label="Drawing F. Left panel, a ripple on a pond: a stone drops into water and rings of ripple spread out through the water, carrying energy away; the ripple can be any size and needs the water. Right panel, light across empty space: an atom gives out photons, drawn as separate dots, that cross empty space with no material and land on an eye or skin. Under both, one line: energy leaves one place, travels, and arrives somewhere else.">
      <defs>
        <clipPath id="clipF-water"><rect x="20" y="86" width="284" height="124" /></clipPath>
        <marker id="arrF" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill={PH} /></marker>
      </defs>
      <text x="12" y="24" fill={TEXT} fontSize="18" fontWeight="bold">Drawing F: a ripple, and light across empty space</text>

      <text x="162" y="62" fill={TEXT} fontSize="15" textAnchor="middle" fontWeight="bold">A ripple on a pond</text>
      <rect x="20" y="86" width="284" height="124" fill="#0c4a6e" stroke={MUTED} />
      <g clipPath="url(#clipF-water)" fill="none" stroke={WATER} strokeWidth="2">
        {[22, 48, 76, 106, 138].map((r) => (<circle key={r} cx="64" cy="148" r={r} opacity={1 - r / 190} />))}
      </g>
      <circle cx="64" cy="148" r="7" fill={TEXT} />
      <text x="64" y="176" fill={TEXT} fontSize="12" textAnchor="middle">stone</text>
      <text x="162" y="230" fill={WATER} fontSize="13" textAnchor="middle">water: the material it needs</text>
      <text x="162" y="248" fill={WATER} fontSize="13" textAnchor="middle">energy spreads out as rings</text>
      <text x="162" y="266" fill={MUTED} fontSize="12" textAnchor="middle">the ripple can be any size you like</text>

      <text x="478" y="62" fill={TEXT} fontSize="15" textAnchor="middle" fontWeight="bold">Light across empty space</text>
      <rect x="336" y="86" width="284" height="124" fill="#070b16" stroke={MUTED} strokeDasharray="5 4" />
      <circle cx="366" cy="148" r="12" fill="none" stroke="#c4b5fd" strokeWidth="2" />
      <circle cx="366" cy="148" r="4" fill="#c4b5fd" />
      <text x="366" y="176" fill="#c4b5fd" fontSize="12" textAnchor="middle">atom drops</text>
      <line x1="386" y1="148" x2="582" y2="148" stroke={PH} strokeWidth="2" strokeDasharray="6 5" markerEnd="url(#arrF)" />
      {[420, 470, 520].map((x) => (<circle key={x} cx={x} cy="148" r="6" fill={PH} />))}
      <rect x="590" y="130" width="22" height="36" rx="4" fill={TEXT} />
      <text x="601" y="184" fill={TEXT} fontSize="12" textAnchor="middle">eye or skin</text>
      <text x="478" y="230" fill={PH} fontSize="13" textAnchor="middle">nothing in between: no water, no air</text>
      <text x="478" y="248" fill={PH} fontSize="13" textAnchor="middle">energy goes in separate packets, photons</text>
      <text x="478" y="266" fill={MUTED} fontSize="12" textAnchor="middle">each dot is one whole photon</text>

      <rect x="12" y="288" width="616" height="40" rx="4" fill="none" stroke={MUTED} />
      <text x="320" y="313" fill={TEXT} fontSize="15" textAnchor="middle">energy leaves one place → travels → arrives somewhere else</text>
    </svg>
  )
}

const capBox: CSSProperties = { margin: '0.25rem 0 0.75rem', fontSize: '0.8125rem', padding: '0.5rem 0.75rem', borderLeft: '4px solid var(--border-color, #ccc)' }
const capList: CSSProperties = { margin: '0.25rem 0', paddingLeft: '1.25rem' }

function FireCaption() {
  return (
    <div style={capBox}>
      <strong>How to read this diagram.</strong> It shows one fire and what two different kinds of its light do when they arrive. It is an illustration, not a measurement: no real numbers are drawn.
      <ul style={capList}>
        <li><strong>The fire</strong> on the left is the source. A hot fire gives out photons of many different energies.</li>
        <li><strong>Red dots on a dashed line</strong> are infrared photons. Each dot is one photon. They carry less energy each than visible photons. The line is the direction they travel.</li>
        <li><strong>Yellow dots on a dashed line</strong> are visible photons, the ones our eyes can detect. They carry more energy each than infrared photons.</li>
        <li><strong>Your hand</strong> (upper right) is what the infrared photons land on. <strong>Your eye</strong> (lower right) is what the visible photons land on.</li>
        <li><strong>Infrared</strong> is light of a lower frequency than red light, too low for the eye to see. “Visible” means the small range of colors the eye can see.</li>
      </ul>
      <strong>A worked moment.</strong> The red photon of hydrogen at 656 nm, worked out above, carries about 3.0 × 10<sup>−19</sup> joules. An infrared photon has less than that, because its wavelength is longer. A fire gives out both
      at once: you feel the infrared on your hand while you see the yellow-orange light in your eye.
      <ul style={capList}>
        <li><strong>Look at</strong> the red and yellow dots leaving the same fire. <strong>What it means:</strong> both are photons; the fire does not send out one thing called “heat” and another called “light”. <strong>Why it matters:</strong> it shows that what we call heat radiation and light are one kind of thing, with different energies.</li>
        <li><strong>Look at</strong> what is written under the hand and the eye. <strong>What it means:</strong> the same kind of packet has a different effect depending on what absorbs it. <strong>Why it matters:</strong> it is the reason a photon is not “heat inside a packet”: warming is what happens when skin takes in a photon’s energy.</li>
      </ul>
      <strong>Where this drawing comes from.</strong> It is an illustration made for this page. Nothing in it was measured, and no size or number in it is to scale.
    </div>
  )
}

function PondCaption() {
  return (
    <div style={capBox}>
      <strong>How to read this diagram.</strong> It puts a pond ripple (left) beside light crossing empty space (right), so you can see what the comparison gets right and where it stops. It is an illustration, not a measurement.
      <ul style={capList}>
        <li><strong>Left panel, the pond.</strong> The blue rectangle is water. The white dot is a stone dropping in. The blue rings are the ripple: the energy of the stone spreading out through the water. Fainter rings are farther from the stone.</li>
        <li><strong>Right panel, empty space.</strong> The dark rectangle with the dashed edge is empty space, with nothing in it. The purple ring is an atom whose electron has just dropped a step. The yellow dots are photons, drawn one by one, travelling along the dashed line to an eye or to skin.</li>
        <li><strong>The line at the bottom</strong> is what both panels have in common: energy leaves one place, travels, and arrives somewhere else.</li>
      </ul>
      <strong>A worked moment.</strong> Drop a stone and the ripple can be tiny or large, with any amount of energy, because it can be made as small as you like. A photon cannot: the dots are whole packets, and the energy of each is its frequency times Planck’s constant. The red photon
      of 656 nm is about 3.0 × 10<sup>−19</sup> joules, and you can receive 1 or 2 or 1,000 of them but never one and a half.
      <ul style={capList}>
        <li><strong>Look at</strong> the water in the left panel and the empty space in the right. <strong>What it means:</strong> a ripple needs water to travel through, and light needs nothing. <strong>Why it matters:</strong> it is why starlight can cross the empty space between a star and us.</li>
        <li><strong>Look at</strong> the smooth rings on the left and the separate dots on the right. <strong>What it means:</strong> the ripple can be any size, but light gives and takes its energy in whole photons. <strong>Why it matters:</strong> it is the limit of the comparison, and the reason photons can be counted when we measure brightness.</li>
      </ul>
      <strong>Where this drawing comes from.</strong> It is an illustration made for this page. Nothing in it was measured, and no size or number in it is to scale.
    </div>
  )
}

export function TravelerSkyIntroduction() {
  return (
    <div style={{ marginBottom: '2rem', ...small }}>
      <TravelerSkyHook />
      <p style={para}>
        <strong>The question.</strong> In Experiment 7 we saw that a traveler and the lab see the same stars in different directions. In Experiment 8 we asked about their colors. Now we ask
        about <em>brightness</em>: how bright does each star look to the traveler, compared with how bright the same star looks to the lab? And what would the traveler’s sky look like with
        direction, color and brightness all together?
      </p>

      <div style={{ marginBottom: '0.75rem' }}>
        <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
          <strong>What “brightness” means here.</strong> In everyday talk, “bright” just means “easy to see”. In this experiment it means something exact that an instrument can measure, so
          let us build it up step by step.
        </p>
        <div style={{ margin: '0 0 0.75rem', padding: '0.5rem 0.75rem', borderLeft: '4px solid var(--border-color, #ccc)' }}>
          <p style={{ margin: '0 0 0.25rem' }}>
            <strong>First, what is a photon?</strong> A photon is the smallest packet of light of one color that there can be. Light does not come in any amount you like: it comes in whole
            packets, and a photon is one such packet.
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li>
              <strong>Whole packets only.</strong> You can receive 1 photon, 2 photons or 1,000 photons, but never one and a half. That is why photons can be <em>counted</em>. It is like
              coins: you can have three coins or four, but not three and a half coins.
            </li>
            <li>
              <strong>Where they come from.</strong> A star is a huge ball of very hot gas. Here is how that hot gas makes photons, step by step.
              <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
                <li>
                  <strong>Heat means fast, jostling atoms.</strong> “Hot” does not mean anything mysterious. In a gas, the atoms are flying around and bumping into each other all the time,
                  and the hotter the gas, the faster they fly and the harder they bump. The visible surface of the Sun is at about 5,500 °C. At that temperature the atoms collide with each
                  other again and again, and each hard bump hands some energy to the atom that was hit.
                </li>
                <li>
                  <strong>An atom has a nucleus with electrons around it.</strong> The electrons cannot have just any energy. Each one can only sit at certain fixed energy levels, a bit like
                  a ball that can rest on the steps of a staircase but never in between the steps. Normally an electron sits on a low step.
                </li>
                <li>
                  <strong>A hard bump lifts an electron up a step.</strong> When a collision gives an atom enough energy, one of its electrons jumps to a higher step. The atom is then called
                  “excited”. It is like lifting a ball from a low stair to a higher one: the energy you spent is now stored in the ball.
                </li>
                <li>
                  <strong>An excited atom does not stay excited.</strong> The higher step is unstable. After a very short time (a tiny fraction of a second), the electron drops back down to a lower step. The energy it stored cannot just vanish, so the atom gives it away as <em>one photon</em>. One drop makes one photon.
                  A ball dropping down the stairs gives its stored energy away as a thump and some heat. An electron dropping gives it away as a packet of light.
                </li>
                <li>
                  <strong>What the photon is, really.</strong> It is easy to picture a photon as a tiny ball with energy packed inside it, but that picture is wrong.
                  <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
                    <li>
                      <strong>No parts, no container.</strong> A photon has no parts, no size that anyone can measure, and nothing inside it that holds the energy.
                    </li>
                    <li>
                      <strong>One packet of the light itself.</strong> It is one packet of the wave of electric and magnetic fields described under “How they travel” below. Its energy is a
                      property of that packet, the way the frequency is a property of a wave. It is not cargo that the packet is carrying.
                    </li>
                    <li>
                      <strong>A packet of the electromagnetic field.</strong> The electromagnetic field is the field that fills space and carries light and other radiation. It is not a
                      substance that carries photons the way a river carries leaves. A photon is a quantum of that field: a single, smallest packet of energy that the field can give or take.
                      It has no rest mass, but it carries energy and momentum. It is neither an ordinary ball nor an ordinary water wave: it can spread and interfere like a wave, yet be
                      absorbed in one single, small spot. (We write “electromagnetic field” and not “EMF”, because EMF usually means electromotive force, or voltage.)
                    </li>
                    <li>
                      <strong>The frequency fixes the energy.</strong> The energy of a photon is its frequency multiplied by a fixed number called Planck’s constant, h:
                      <strong> energy = h × frequency</strong>. Here h = 6.626 × 10<sup>−34</sup> joule-seconds (a joule is the everyday scientific unit of energy). A higher frequency means
                      more energy in every photon of that color.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>What “carries away” really means.</strong> We say the photon “carries away” the energy the electron lost, but this only means that no energy goes missing.
                  <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
                    <li>The atom’s energy goes down by some amount when the electron drops.</li>
                    <li>
                      The electromagnetic field gains one excitation, a photon. The electron does <em>not</em> turn into the photon, and the photon was not hiding inside the electron. The atom
                      changes to a lower state while a new photon is created in the field. What links the two is the pull between the atom’s charged particles and the field.
                    </li>
                    <li>
                      A photon appears with exactly that much energy. (To be exact: for an atom that starts out at rest and alone, the photon takes almost all of the energy the atom lost,
                      and a tiny amount goes into the atom’s recoil.)
                    </li>
                    <li>The total energy is the same before and after, so nothing has been lost. The photon is not a container that the energy is put into.</li>
                    <li>It is the same bookkeeping as the ball on the stairs: the energy the ball loses shows up again as sound and heat.</li>
                  </ul>
                </li>
                <li>
                  <strong>The size of the drop sets the photon’s color.</strong> The photon’s energy is exactly the energy the atom lost, so a bigger drop gives a photon with more energy and a
                  shorter wavelength, and a smaller drop gives a photon with less energy and a longer wavelength. Hydrogen is the standard example. Its smallest visible drop gives a red photon
                  of wavelength 656 nm (a nanometre, nm, is a billionth of a metre), and its largest visible drop gives a violet photon of 410 nm. Drops in between give 486 nm (blue-green) and
                  434 nm (blue). Since each kind of atom has its own set of steps, each kind of atom makes its own set of colors.
                </li>
                <li>
                  <strong>A worked check with hydrogen’s two lines.</strong> Let us use energy = h × frequency on the red and violet photons above. We also need one more fact: the frequency of
                  light is the speed of light divided by its wavelength. Take the speed of light as 3.0 × 10<sup>8</sup> metres per second, and remember 656 nm = 6.56 × 10<sup>−7</sup> metres.
                  <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
                    <li>
                      <strong>Red, 656 nm.</strong> Frequency = 3.0 × 10<sup>8</sup> ÷ 6.56 × 10<sup>−7</sup> ≈ 4.6 × 10<sup>14</sup> per second. Energy = 6.626 × 10<sup>−34</sup> × 4.6 ×
                      10<sup>14</sup> ≈ <strong>3.0 × 10<sup>−19</sup> joules</strong>.
                    </li>
                    <li>
                      <strong>Violet, 410 nm.</strong> Frequency = 3.0 × 10<sup>8</sup> ÷ 4.10 × 10<sup>−7</sup> ≈ 7.3 × 10<sup>14</sup> per second. Energy = 6.626 × 10<sup>−34</sup> × 7.3 ×
                      10<sup>14</sup> ≈ <strong>4.8 × 10<sup>−19</sup> joules</strong>.
                    </li>
                    <li>
                      <strong>What it shows.</strong> The violet photon carries about 1.6 times the energy of the red one (4.8 ÷ 3.0). That matches the larger drop: the atom loses 1.6 times as
                      much energy when it makes a violet photon, and the photon takes exactly that. (Atomic physicists often use a smaller unit, the electron-volt, where 1 electron-volt =
                      1.6 × 10<sup>−19</sup> joules. In it, the red photon is about 1.9 and the violet one about 3.0.)
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Where this explanation stops.</strong> We have described the energy bookkeeping: what the atom loses, what the photon has, and how the color is set. How the atom
                  actually makes the photon is a question for quantum physics, and this page does not try to explain that part.
                </li>
                <li>
                  <strong>Loose electrons can glow too.</strong> If a collision knocks an electron right out of its atom, that loose electron can also give out light: when it passes close to a
                  positively charged atom, the pull bends its path, and it gives out a photon as it is bent. This is a second way that hot gas makes photons. This page does not say how much of
                  a star’s light comes from each way.
                </li>
                <li>
                  <strong>Why a star sends out so many.</strong> Every bump that excites an atom can end in a photon, and there are an enormous number of atoms bumping each other. The Sun
                  sends out an enormous number of photons every second, in every direction. Only the tiny fraction that happens to head toward us ever reaches a
                  sensor. Everyday example: how hot something is changes the color it shines with. NASA gives the example of a star at 3,000 °C looking reddish, the Sun at 5,500 °C looking
                  yellow, and a star at 12,000 °C looking blue. A hotter object gives out more of its light at shorter wavelengths.
                </li>
                <li>
                  <strong>Light that comes from heat is called thermal radiation.</strong> Any hot object can give out photons. Your skin gives out mostly infrared. A glowing heating element
                  gives out both infrared and visible light.
                </li>
                <li>
                  <strong>A photon and heat are not the same thing.</strong> A photon carries energy. Heat is energy that moves from a hotter place to a cooler place because of the
                  difference in temperature. When your skin absorbs photons from something hotter, their energy adds to the skin’s own energy and it warms up. Heat is not a separate
                  substance inside the photon. Energy can also pass from hot to cool without travelling as radiation: a hot spoon warms your hand by <em>conduction</em> (touch), and moving
                  warm air carries energy by <em>convection</em>.
                </li>
                <li style={{ listStyle: 'none', marginLeft: '-1.25rem' }}>
                  <details style={{ margin: '0.25rem 0', padding: '0.5rem 0.75rem', border: '1px solid var(--border-color, #ccc)', borderRadius: '8px' }}>
                    <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Two everyday comparisons: feeling and seeing a fire, and a ripple on a pond</summary>
                    <p style={{ margin: '0.5rem 0' }}>
                      <strong>Feeling and seeing a fire.</strong> Hold your hand near a fire and you feel warmth without touching it: infrared photons are landing on your skin and warming it. Now look
                      at the fire: other photons, visible ones, enter your eyes and you see light. Both are photons. The fire is not sending out two substances called “light” and “heat”. It gives
                      out radiation across a range of frequencies, and what happens on arrival depends on the frequency and on what absorbs it. Your eyes detect visible photons. Your skin absorbs
                      infrared photons and warms up (visible photons can warm it too).
                    </p>
                    <div style={{ margin: '0.5rem 0 0' }}>
                      <DrawingE />
                    </div>
                    <FireCaption />
                    <p style={{ margin: '0.5rem 0 0' }}>
                      <strong>A ripple on a pond.</strong> Make a ripple in a pond: you put energy into the water, and the disturbance carries energy away. In the same way, energy put into the
                      electromagnetic field can travel away as radiation. Unlike the ripple, radiation needs no water or other material. The comparison has a limit too: the ripple can be any
                      size, but radiation gives and takes its energy in packets, the photons. So the whole path is: energy leaves one place, travels as a photon, and arrives somewhere else,
                      where it might produce a signal in your eye or warmth in your skin.
                    </p>
                    <div style={{ margin: '0.5rem 0 0' }}>
                      <DrawingF />
                    </div>
                    <PondCaption />
                  </details>
                </li>
              </ul>
            </li>
            <li>
              <strong>Every photon has a color.</strong> The color of a photon is the frequency of its light. Photons of the same color all carry exactly the same amount of energy. The photon
              is not a tiny colored ball: the color is a property of the packet, the way the frequency is a property of the wave. (This is the wave and the packet seen as two sides of the same
              light.)
            </li>
            <li>
              <strong>Photons are not only visible light.</strong> Photons make up electromagnetic radiation across the whole spectrum. They are all the same kind of excitation, with
              different frequencies and energies.
              <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
                <li><strong>Radio waves and microwaves:</strong> lower-energy photons.</li>
                <li><strong>Infrared:</strong> photons we usually link with warmth.</li>
                <li><strong>Visible light:</strong> the small range our eyes can detect.</li>
                <li><strong>Ultraviolet, X-rays and gamma rays:</strong> higher-energy photons.</li>
              </ul>
              Atomic drops make photons only of certain energies, because an atom’s steps have certain gaps. A photon already travelling freely through space is not tied to those steps,
              so for free light we simply say “photons with different energies”.
            </li>
            <li>
              <strong>A stronger beam means more photons, not bigger ones.</strong> A stronger light beam usually means more photons arriving each second, not more energy in each photon.
              The energy of one photon depends only on its frequency.
            </li>
            <li>
              <strong>How they travel.</strong> A photon is not like a thrown ball that slows down and drops. Here is what it does instead:
              <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
                <li>
                  <strong>What moves it? Nothing pushes it.</strong> This is the question most people ask first, so here is the answer in four parts.
                  <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
                    <li>
                      <strong>It starts out already moving.</strong> When an atom in the star gives out a photon, the photon is created already travelling at the speed of light. It is never at
                      rest, so it never has to be started. A photon has no mass, and a thing with no mass can never sit still or move slowly: it always goes at the speed of light.
                    </li>
                    <li>
                      <strong>Nothing slows it down, so nothing has to keep pushing it.</strong> Everyday things slow down because something rubs against them or pulls on them, and we push
                      them to keep them going. But even a ball thrown in empty space would carry on without a push, because nothing is there to slow it. A photon crossing empty space has
                      nothing to rub against, and it has no mass for a pull to slow.
                    </li>
                    <li>
                      <strong>The wave carries itself along.</strong> Light is made of an electric field and a magnetic field, linked together. At any one spot, the two fields rise and fall
                      (that is the wiggle in the drawings, and it happens <em>in place</em>, across the direction of travel). A changing electric field creates a changing magnetic field right
                      next to it, and that creates a changing electric field a little further <em>along</em> the path, and so on. Each one sets up the next, so the pattern moves forward in a
                      straight line with no material and no engine. In the stadium wave along a row, each person only stands up and sits down in place, yet the wave travels along the whole
                      row. (The difference is that light needs no crowd, because the fields pass the wave to each other.) The wave and the photon are two ways of describing the same light: the
                      wave is the pattern of fields carrying itself along, and the photon is a packet of that light’s energy.
                    </li>
                    <li>
                      <strong>What this does not explain.</strong> Physics describes that light travels this way, and its predictions are very accurate. Why nature has a fixed speed of light
                      at all goes beyond what this page can answer.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>It needs nothing to travel through.</strong> Sound needs air to carry it, and so there is no sound in empty space. Light needs no air or other material, so photons
                  cross the empty space between a star and us.
                </li>
                <li>
                  <strong>It goes in a straight line.</strong> In empty space a photon keeps heading in the same direction. That is why we can say a star is “in a direction”: the photons we
                  receive from it came straight along that line. (In this experiment nothing bends them.) One caution: quantum theory says that a single photon generally has no definite path
                  between being made and being caught. It describes how the photon’s state travels and predicts where it might be detected. “A straight line” is the right picture for the
                  direction a star’s light arrives from, which is all this experiment needs.
                  <br />
                  <strong>This does not clash with the wavy drawings of light.</strong> When light is drawn as a wavy line, the wiggle is <em>not</em> the path the light takes. The wiggle shows how
                  strong the electric and magnetic fields are at each point along the path, rising and falling, and it is drawn <em>across</em> the path. (How this connects to photons is explained in the box below, “How the wave and the photons fit together”.) The path itself is the straight line
                  that the wiggle is drawn along. A stadium wave along one row of seats is a good comparison: each person only goes up and down, but the wave itself runs straight along the row.
                </li>
                <li>
                  <strong>It goes at the speed of light, c.</strong> That is about 300,000 kilometres every second, so fast that light could go around the Earth about seven times in one
                  second. A photon does not speed up or slow down on its way through empty space, and a bluer photon does not travel faster than a redder one. Different colors differ in
                  their energy, not in their speed.
                </li>
                <li>
                  <strong>It has no mass.</strong> A photon has no weight, in the sense that there is no “stuff” in it to be pulled along or slowed down. It is a packet of energy that
                  travels.
                </li>
                <li>
                  <strong>It keeps going until something takes it in.</strong> A photon is not used up by the journey. It carries on until it lands on something that absorbs it, such as a
                  camera sensor, a wall, a leaf or the back of your eye. When that happens, its energy is handed over. For this experiment we ignore anything that might absorb or bend light on
                  the way.
                </li>
                <li>
                  <strong>The journey can take a long time.</strong> Sunlight takes about 8 minutes to reach us, so the photons that warm your face left the Sun about 8 minutes ago. Light
                  from the stars you can see at night has been travelling for years, and for the farthest ones, much longer. (Experiment 4 looked at this.) In this experiment the stars are far
                  away and at rest, and we look only at the photons as they arrive.
                </li>
              </ul>
            </li>
            <li>
              <strong>Is every change in the field a photon?</strong> No. A photon is a quantum of electromagnetic <em>radiation</em>, not just any change in field strength. The electric field
              where you stand changes when a charge walks toward you, yet that is not radiation travelling away.
              <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
                <li><strong>Around a still electric charge</strong> there is an electric field. It can push or pull another charge, and the charge sends out no light.</li>
                <li><strong>Around a still magnet</strong> there is a magnetic field. It can turn a compass needle, and no beam of photons runs from the magnet to the compass.</li>
                <li><strong>In electromagnetic radiation</strong>, energy travels away through the field. Photons are the packets of that radiation.</li>
              </ul>
              So the field can store energy around charges and magnets, and it can carry energy away as radiation. (This is a simple first split, not a claim that still fields fall outside
              quantum physics.)
            </li>
            <li>
              <strong>You have seen them.</strong> Take a photo in a very dim room and the picture comes out grainy and speckled. A camera’s sensor is catching so few photons that it registers
              them almost one by one, and the grain is the sign of that. In bright light the photons arrive in such huge numbers that the picture looks smooth.
            </li>
          </ul>
        </div>
        <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Step 1: light comes in packets.</strong> Light from a star reaches you as a stream of tiny packets called <strong>photons</strong>. You can think of them as grains of
            light. Sand is a good comparison: poured from a bucket, sand looks like a smooth stream, yet it is made of separate grains, and you could in principle count them. Light looks
            smooth in the same way, because the photons are so many and so small that we cannot pick out one at a time with our eyes.
            <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
              <li>
                A <strong>faint</strong> star sends you only a thin trickle of photons: a few land on a sensor each second. A <strong>bright</strong> star sends a heavy stream: many land each
                second. So one thing that makes a star brighter is simply <em>more photons arriving each second</em>.
              </li>
              <li>
                Photons are not used up on the way and do not stop and start. They keep arriving, one after another, for as long as the star shines, so we can talk about “how many land each
                second”, just as we can talk about how many cars pass a spot on a road each minute.
              </li>
              <li>
                Light also behaves like a wave, as you saw in Experiment 8, and both descriptions are correct. Here it helps to think of packets, because packets can be counted, and counting
                is what brightness needs.
              </li>
            </ul>
          </li>
          <li>
            <strong>Step 2: each photon carries some energy, and the amount depends on the color.</strong> Every photon brings a definite amount of energy with it. The amount is tiny, but it is
            not the same for every photon: it depends on the photon’s color.
            <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
              <li>
                <strong>Bluer light, more energy per photon.</strong> A photon of blue light carries more energy than a photon of red light. Ultraviolet photons carry more still, and infrared
                photons carry less than red ones. The same rule that you met in Experiment 8 links this to frequency: the higher the frequency (the more crests pass you each second, and the bluer
                the light), the more energy each photon carries. A photon with twice the frequency carries twice the energy.
              </li>
              <li>
                <strong>Made-up numbers to hold on to.</strong> Suppose one red photon carries 2 units of energy. A bluer photon with 1.5 times the frequency would carry 3 units, and one with
                twice the frequency would carry 4 units. The units are only for counting, but the pattern is real: bluer means more energy in each photon.
              </li>
              <li>
                <strong>Why this matters here.</strong> If two stars send the same number of photons each second, the star whose photons are bluer brings more energy, so it is the brighter of
                the two. Brightness depends on the <em>energy</em> that arrives, not on the photon count alone.
              </li>
            </ul>
          </li>
          <li>
            <strong>Step 3: a sensor collects what lands on it.</strong> Imagine holding up a flat sensor, like the light-measuring plate in a camera or a solar panel, turned so that it faces the
            star. Photons land on it, and each one deposits its energy. After one second, the sensor has collected a certain amount of energy.
          </li>
          <li>
            <strong>Step 4: brightness is the energy collected each second.</strong> It depends on <em>two</em> things at once: <strong>how many photons land each second</strong> and{' '}
            <strong>how much energy each photon carries</strong>. The brightness is the two multiplied together: brightness = (number of photons per second) × (energy of each photon).
          </li>
        </ul>
        <p style={{ margin: '0 0 0.5rem' }}>
          <strong>A daily-life picture.</strong> Think of a bucket standing under a tap that drips. The water collected in one second depends on two things: how many drops fall into the bucket
          each second, and how much water each drop holds. Many tiny drops can fill the bucket as fast as a few big drops. Brightness works the same way, with photons as the drops and the energy
          of a photon as the size of a drop.
        </p>
        <p style={{ margin: '0 0 0.5rem' }}>
          <strong>A worked example with made-up numbers</strong> (the units are only for counting). Star P sends 100 photons a second onto the sensor, and each carries 2 units of energy, so
          the sensor collects 100 × 2 = 200 units of energy each second. Star Q sends only 50 photons a second, but each carries 4 units (it is a bluer light), so the sensor collects 50 × 4 =
          200 units each second. The two stars have the same brightness, even though one sends more photons and the other sends more energetic ones. If star P sent 200 photons a second instead,
          the sensor would collect 200 × 2 = 400 units, so star P would be twice as bright as before.
        </p>
        <div style={{ margin: '0 0 0.75rem', padding: '0.5rem 0.75rem', borderLeft: '4px solid var(--border-color, #ccc)' }}>
          <p style={{ margin: '0 0 0.25rem' }}>
            <strong>How the wave and the photons fit together.</strong> You have now met light as a <em>wave</em> (Experiment 8) and as a stream of <em>photons</em>. They are not two
            different kinds of light. They are two ways of describing the same light, and each feature of the wave matches one feature of the photons.
          </p>
          <ul style={{ margin: '0 0 0.25rem', paddingLeft: '1.25rem' }}>
            <li>
              <strong>How fast the wave repeats (its frequency, which is its color) sets the energy of each photon.</strong> Crests packed closer together mean a bluer color and more energy in
              each photon.
            </li>
            <li>
              <strong>How strong the wave is (how big its electric and magnetic fields get: the <em>height</em> of the wiggle, not the distance between crests) sets the energy arriving each second, which is the brightness.</strong> In Einstein’s paper, the
              strength of the wave, squared, is the energy of the light in each bit of space. So a wave twice as strong brings four times the energy each second.
            </li>
            <li>
              <strong>The number of photons then follows.</strong> The number of photons arriving each second is the brightness divided by the energy of each photon. That is the same sum as in
              Step 4, turned around.
            </li>
          </ul>
          <p style={{ margin: '0.5rem 0 0.25rem' }}>
            <strong>Do the photons ride along on the wave?</strong> No. This is the picture people most often imagine, and it is not right. A photon is not a tiny bead sitting on the wiggle and
            sliding up and down it, and it does not zigzag along the wave.
          </p>
          <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.25rem' }}>
            <li>
              <strong>There are not two things, a wave and a photon.</strong> There is one thing, the light. The wave is the description of how its electric and magnetic fields rise and fall.
              The photon is the description of how its energy arrives, in whole packets. So there is no photon sitting on top of a wave, just as the “wave” in a stadium is not something the
              spectators ride.
            </li>
            <li>
              <strong>The path is straight, and the light moves along it as a whole.</strong> The pattern of fields moves forward along the straight path, and the packets of energy move forward
              with it, at the speed of light. The wiggle is not a track that the photons follow. It is the strength of the fields at each point, drawn across the path.
            </li>
            <li>
              <strong>What the wave tells you about the photons is where they will land.</strong> Where the wave is strong (its wiggle is tall), many photons land. Where it is weak (its wiggle is small), few land. Strength is about the <em>height</em> of the wiggle. The distance between crests is a different thing: it is the color. Shine light at a
              screen and you do not see a smooth glow arriving: the light lands photon by photon, each as one tiny spot. Each spot lands somewhere you could not have named in advance, but after
              many photons the spots pile up where the wave is strong. This is why the wave’s strength tells you the brightness.
            </li>
            <li>
              <strong>An everyday comparison.</strong> A rain forecast map shows where the rain will fall heavily and where it will fall lightly. The raindrops do not ride the map, and the map
              does not carry them. Yet the map tells you where to expect many drops and where to expect few. The drops land one at a time, and over a whole afternoon they fill the map in. The
              wave is like the map, and the photons are like the drops.
            </li>
            <li>
              <strong>No everyday picture is perfect.</strong> Light is not a bead, a wave on a rope, or a raindrop, and each picture is right about one thing and misleading about another.
              Physics keeps the two descriptions, because the wave describes how light spreads and how strong it is, and the photons describe how it is taken in.
            </li>
          </ul>
          <div style={{ margin: '0.5rem 0' }}>
            <DrawingD />
          </div>
          <p style={{ margin: '0 0 0.25rem' }}>
            <strong>A worked example with made-up numbers.</strong> Take a red wave whose photons carry 2 units each, and suppose its strength brings 200 units of energy each second. That is 200 ÷ 2 =
            100 photons a second. Make the wave <em>twice as strong</em>, with the same color: now it brings 4 × 200 = 800 units each second, still 2 units per photon, so 800 ÷ 2 = 400 photons a
            second. Or keep the strength the same but make the light <em>bluer</em>, with photons of 4 units: it still brings 200 units each second, but in bigger packets, so only 200 ÷ 4 = 50
            photons a second.
          </p>
          <div style={{ margin: '0.5rem 0' }}>
            <DrawingC />
          </div>
          <p style={{ margin: '0 0 0.25rem' }}>
            <strong>Why this matters here.</strong> Later, the page works out the traveler’s brightness for each star by counting photons, and checks the answer against a formula for the
            strength of the wave. They agree because they are the same brightness counted in two ways.
          </p>
          <p style={{ margin: 0 }}>
            <strong>One limit.</strong> For a huge number of photons, as with starlight, “the strength of the wave sets the energy arriving each second” is accurate on average. For a single photon,
            physics says the wave’s strength tells you the chance of finding it at a spot. That belongs to quantum physics and is beyond this page.
          </p>
        </div>
        <p style={{ margin: 0 }}>
          <strong>Two cautions.</strong> First, brightness here is what an <em>instrument</em> facing the star measures. It is not what an eye reports. An eye cannot see ultraviolet or
          infrared at all, and it does not respond to brightness in a simple proportional way, but an instrument can still collect their energy and give them a brightness. Second, we look at one
          star at a time, as a single point of light. We do not add up the glow of the whole sky.
        </p>
      </div>
      <div style={{ marginBottom: '0.75rem' }}>
        <DrawingA />
        <p style={{ margin: '0.25rem 0 0', fontSize: '0.8125rem' }}>
          Two stars can have the same brightness with different photon counts and different energies. Here, 100 photons at 2 units each and 50 photons at 4 units each both give 200.
        </p>
      </div>

      <p style={para}>
        <strong>Two observers at the same place.</strong> The lab observer sits still at the centre of the ring. The traveler flies through that same centre, at one instant, at a steady speed.
        At that instant both are at the same spot and the same light reaches both, so the only difference between them is that one is moving. Each has an instrument that measures the same
        three things for each star: the direction the light comes from, its color, and its brightness. Neither measurement is wrong. This experiment asks how the two sets of numbers compare.
      </p>
      <div style={{ marginBottom: '0.75rem' }}>
        <DrawingB />
      </div>

      <div style={{ marginBottom: '0.75rem' }}>
        <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
          <strong>Some new words.</strong> Most of these you have already met. The new ones are brightness, photon, photon energy, electromagnetic field, thermal radiation, sensor facing the star and the brightness factor.
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li>
            <strong>Frequency, wavelength and color</strong> (from Experiment 8): frequency is how many wave crests pass you each second, and wavelength is the distance between two crests,
            written in nanometres (nm). A higher frequency is a bluer color. The eye sees about 400 nm to 700 nm. Shorter is ultraviolet (UV) and longer is infrared (IR), and the pictures mark
            those with the letters UV and IR.
          </li>
          <li>
            <strong>The shift factor</strong> (written f′ ÷ f, from Experiment 8): the frequency the traveler measures divided by the frequency the lab measures for the same light. A factor
            of 2.00 means twice the frequency, and 0.50 means half.
          </li>
          <li>
            <strong>Photon:</strong> a tiny packet of light. The light from a star reaches you as a stream of photons. The photons of a bluer light carry more energy each than the photons of
            a redder light.
          </li>
          <li>
            <strong>Photon energy:</strong> the energy of one photon is its frequency multiplied by a fixed number, Planck’s constant (energy = h × frequency). A higher frequency means more
            energy in each photon. The worked example is under “Where they come from”, above.
          </li>
          <li>
            <strong>Electromagnetic field:</strong> the field that fills space and carries light and other radiation. A photon is one packet of energy of that field. It is not a
            substance that carries photons.
          </li>
          <li>
            <strong>Thermal radiation:</strong> the photons that any hot object gives out because it is hot. Your skin gives out mostly infrared, and a glowing heating element gives out
            infrared and visible light.
          </li>
          <li>
            <strong>Sensor facing the star:</strong> a flat surface turned toward the star that collects its light.
          </li>
          <li>
            <strong>Brightness:</strong> how much energy the light from a star brings to a surface that faces the star, each second. A brighter star brings more. It depends on how many
            photons arrive each second and how much energy each one carries. Here, brightness means what an instrument facing the star measures. It is not what an eye would report.
          </li>
          <li>
            <strong>The brightness factor</strong> (written B′ ÷ B): the brightness the traveler measures divided by the brightness the lab measures for the same star. A factor of 2.00 means
            twice as bright, and 0.50 means half as bright.
          </li>
          <li>
            <strong>The angle θ and the direction of travel:</strong> as in Experiment 7, θ is how far a star is from straight ahead, measured from the direction the traveler is moving. 0
            degrees is straight ahead, 90 degrees is exactly sideways, and 180 degrees is straight behind.
          </li>
          <li>
            <strong>Speed written as 0.6c:</strong> a fraction of the speed of light, <em>c</em>. So 0.6c is six tenths of the speed of light, and 0.9c is nine tenths.
          </li>
        </ul>
      </div>

      <p style={para}>
        <strong>What happens.</strong> A ring of 24 stars surrounds the lab, as in Experiments 7 and 8. They are all very far away and at rest relative to the lab, and they are spaced evenly,
        one every 15 degrees. Every star sends out the same single color of light, a yellow-green of {DEFAULT_SOURCE_NM} nm, and for the lab every star has the same brightness. Part 1 uses a
        traveler flying at {PART_ONE_SPEED}c. When you press Run, the traveler’s sky is built in three layers. First, where each star is (the direction, as in Experiment 7). Second, the color of
        each star (as in Experiment 8). Third, how bright each star is. When all three layers are on, you are looking at the traveler’s whole sky.
      </p>
      <p style={para}>
        <strong>Your job.</strong> In Part 1 the traveler flies at {PART_ONE_SPEED}c. Predict the brightness of two stars as the traveler measures them: the star straight ahead, and the star the
        lab observer sees exactly sideways. Press Run. You are not graded while you predict.{' '}
        <strong>
          Your predictions never change the real pictures or tables. They are drawn on the brightness bar in white, and shown again beside the results.
        </strong>{' '}
        The Run button stays off until you have made both predictions. After the run, Part 2 lets you try other speeds (these change the drawings; your guesses do not), and Part 4’s tutor compares
        your guesses with the result.
      </p>
      <p style={{ marginTop: 0, marginBottom: 0 }}>
        <strong>What we assume.</strong> Every star is a single point sending out one pure color. Real stars send out a mixture of colors, so the real sky would change in a more complicated way. The
        stars are very far away and at rest in the lab. The traveler moves at a steady speed, and we look only at the moment the traveler is at the middle of the ring. We show a flat slice of the
        sky, the ring along the line of travel. Brightness is what an instrument facing the star measures, not what an eye reports, and we show each star’s own brightness, not the glow of the
        whole sky.
      </p>
    </div>
  )
}

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const linkItem: CSSProperties = { marginBottom: '0.4rem' }

// Every link below was fetched on 2026-11-24 through a fetch helper that returned a summary of each page (docs/audit/spacetime-geometry/09-draft-wording.md,
// section 7). The page texts were not read in full by the author of this page; the notes say only what the helper reported.
export function TravelerSkyLinks() {
  return (
    <div style={{ marginBottom: '1.5rem', ...small }}>
      <h4 style={{ margin: '0 0 0.5rem' }}>Want to know more?</h4>
      <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>Plain pages</p>
      <ul style={{ marginTop: 0, marginBottom: '0.75rem', paddingLeft: '1.25rem' }}>
        <li style={linkItem}>
          <Ext href="https://imagine.gsfc.nasa.gov/science/toolbox/emspectrum1.html">NASA, Imagine the Universe!, “Electromagnetic Spectrum: Introduction”</Ext> (plain language; page read on 24
          November 2026): light described as a stream of photons, each carrying a certain amount of energy, and the kinds of light (radio, infrared, visible, ultraviolet, X-rays and gamma rays)
          told apart by the energy of their photons. It does not name blue and red inside the visible band, and it does not say how a count of photons makes a brightness.
        </li>
        <li style={linkItem}>
          <Ext href="https://imagine.gsfc.nasa.gov/science/toolbox/atom.html">NASA, Imagine the Universe!, “Understanding the Atom”</Ext> (plain language; page read on 25 November 2026): that
          the electrons of an atom sit in orbitals that each have a set energy, that an electron can be lifted to a higher one if it is given extra energy (for example by colliding with a
          nearby atom or particle), and that it soon falls back and gives out a photon. It does not say that a bigger drop makes a bluer photon, and it does not talk about stars as the source.
        </li>
        <li style={linkItem}>
          <Ext href="https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-how-absorption-and-emission-spectra-work/">NASA Science (Webb), “Spectroscopy 101:
          How Absorption and Emission Spectra Work”</Ext> (plain language; page read on 25 November 2026): using hydrogen, that an electron gives out a photon when it drops from one energy level
          to a lower one, that the farther it drops the shorter the wavelength and the higher the energy of the photon, and that hydrogen’s lines run from red (656 nm, the smallest drop shown) to
          violet (410 nm, the largest). It gives the lines’ colors beside their wavelengths but does not itself say “higher energy means bluer”. It does not say that heat or collisions excite the
          atoms, and it does not describe hot gas or stars as the source of the light.
        </li>
        <li style={linkItem}>
          <Ext href="https://imagine.gsfc.nasa.gov/science/toolbox/spectra2.html">NASA, Imagine the Universe!, “Spectral Analysis”</Ext> (a harder page, aimed at high-school level and
          above; page read on 25 November 2026): that heated hydrogen gives out photons when its excited electrons fall back, that each kind of atom has its own pattern of colors, and that an
          electron passing close to a positive ion is pulled off course and gives out light (it calls this bremsstrahlung, or “braking radiation”). It is mostly about X-rays.
        </li>
        <li style={linkItem}>
          <Ext href="https://science.nasa.gov/ems/02_anatomy/">NASA Science, “Anatomy of an Electromagnetic Wave”</Ext> (plain language; page read on 24 November 2026): that light is made of
          discrete packets of energy called photons, and that the energy of a wave rises as its wavelength gets shorter (a jump-rope picture). It does not talk about brightness.
        </li>
        <li style={linkItem}>
          <Ext href="https://science.nasa.gov/ems/09_visiblelight/">NASA Science, “Visible Light”</Ext> (plain language; page read on 24 November 2026): the range of wavelengths the eye can see.
          NASA gives that range as 380 to 700 nanometres, with violet at about 380. It also gives the examples of a 3,000 °C star looking reddish, the Sun at 5,500 °C looking yellow and a 12,000 °C star looking blue. This page uses a round “about 400” for the violet end, as Experiment 8 does.
        </li>
        <li style={linkItem}>
          <Ext href="https://imagine.gsfc.nasa.gov/features/yba/M31_velocity/spectrum/doppler_more.html">NASA, Imagine the Universe!, “Doppler Shift”</Ext> (plain language; page read on 24 November
          2026): the siren example, what blueshift and redshift mean, and a note that its simple formulas fail near the speed of light. It does not say how the shift changes brightness.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>The original paper</p>
      <ul style={{ marginTop: 0, marginBottom: '0.75rem', paddingLeft: '1.25rem' }}>
        <li style={linkItem}>
          <Ext href="https://www.fourmilab.ch/etexts/einstein/specrel/www/">Einstein, “On the Electrodynamics of Moving Bodies” (1905)</Ext> (a physics paper, not a plain page; read on 24 November
          2026, Fourmilab’s copy of the 1923 English translation): section 7, “Theory of Doppler’s Principle and of Aberration”, gives how the strength of a light wave, A′² ÷ A², changes for a
          moving observer, and section 8 treats A′²/8π as the energy of the light per unit of volume in the moving system. The paper does not use the word “brightness” or the word “photon”. This
          page’s check-up in Part 3 takes the energy flowing onto a surface facing a far-away star to be proportional to that energy per volume; that step is this page’s reading, not a line of the
          paper. Section 8 also says that the energy of a whole pulse of light changes by the same factor as its frequency, to the first power, so the square comes from the strength of the wave (and,
          in the page’s picture, from the photons arriving more often as well). The formulas in the paper are pictures; they were read as their text equivalents.
        </li>
      </ul>
      <p style={{ margin: 0, fontSize: '0.75rem' }}>
        Not linked, because no plain page from an official source could be found and read (searched 24 November 2026, through NASA’s Imagine the Universe photon and toolbox pages; no web-search
        tool was available, so this means “not found on the pages reached”; on 25 November 2026 a web search was run for how hot gas makes photons, and the three “atom” and “spectroscopy” links above were found; none of them says
        that heat or collisions excite the atoms in a star, or that a star’s hot gas is the source of its light, and no page was found that does): a page explaining that brightness is the number of photons per second times the energy of each, and a page explaining
        why stars ahead of a fast traveler look brighter. A link is added only after the page has been read.
      </p>
    </div>
  )
}
