import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { LEAN_EXAMPLES, leanAngleDegrees, worldlineLeanFor } from '../physics/spacetimeDiagramView'
import { SPEED_OF_LIGHT_METRES_PER_SECOND } from '../physics/relativityOfSimultaneityExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { LookForList } from './WideBinariesExperiment'

// Relativity of Time and Motion, Experiment 8, added detail, interface part B: our own drawing "How far does a line lean?", "Going further" (links) and the
// field guide, shown after the tutor's explanation. Wording approved by the owner on 2026-12-07 ("all defaults"): docs/audit/relativity-of-time-and-motion/
// 08-enrichment-draft-wording.md, sections 3.2, 3.3, 4, 6, 8 and 10. Sources read on 2026-12-07 through summarising fetch tools, so quotations are extracts:
// Minkowski, "Space and Time" (1908), the Wikisource translation by Meghnad Saha (1920): "Henceforth, space for itself, and time for itself shall completely
// reduce to a mere shadow, and only some sort of union of the two shall preserve independence."; "I will call a space-point at a time-point, i.e., a system of
// values x, y, z, t, as a world-point."; a curve in the world, "the world-line". Plus magazine (Millennium Mathematics Project, University of Cambridge),
// "Quantum pictures" (22 July 2013): "the straight and wriggly lines don't represent real trajectories of particles, but only probabilities that particles are
// first at one point in space and time and then another." Einstein Online, "Elementary Tour, part 5: Spacetime" (no date). Speeds: NASA, "Spot the Station
// Frequently Asked Questions" (6 May 2025: the ISS "travels at about 17,500 mph (28,000 kilometers per hour)"); NASA Science, "Basics of Space Flight", chapter 2
// (28 Jan 2026: Earth goes round the Sun "at a speed ranging from 29.29 to 30.29 km/s"); NASA Glenn, "Speed of Sound Interactive" (26 Feb 2026: "about 761 mph or
// 1100 feet/second"); NHS, "Walking for health" (reviewed 15 Dec 2022: "A brisk walk is about 3 miles an hour").
// Picture (downloaded 2026-12-07 and viewed): minkowski-portrait.jpg, "Hermann Minkowski Portrait.jpg" on Wikimedia Commons, "cropped from a scan taken from Raum und
// Zeit (Jahresberichte der Deutschen Mathematiker-Vereinigung, Leipzig, 1909.)", public domain (Public Domain Mark; PD-old-70-expired); the Commons "author" field
// names the subject, so the photographer is unknown. Resized from 813 x 1093 to 565 x 760 px.
// Our own words, not from a read page: the drawing "How far does a line lean?" and its sums, the "How far does it lean?" tool and its sentences, the conversions of the
// speeds to metres a second, "nobody has photographed a world-line", and "We are not saying Minkowski took the idea from them".
// Not linked: the Perimeter Institute lecture (only its abstract could be read), the UNLV page, Minkowski's better-known Perrett and Jeffery translation (not fetched).
// Every number comes from the physics module (CLAUDE.md §9). White is only the learner's guess (§14), so nothing here is white.

const BASE = import.meta.env.BASE_URL
const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

const BLOCK_COLOR = '#5eead4' // teal: the block at 0.5c (one object here, so not the blue and purple of its two ends)
const LIGHT_COLOR = '#e6a700' // the flash, as in Part 1's diagram
const REAL_COLOR = '#9ca3af' // mid grey (clearly not white, which is the learner's guess): the parked line and the real speeds that lie on it

const L = {
  tour5: <ExternalLink href="https://www.einstein-online.info/en/spacetime/">Einstein Online: “Elementary Tour, part 5: Spacetime”</ExternalLink>,
  minkowski: <ExternalLink href="https://en.wikisource.org/wiki/Translation:Space_and_Time">Minkowski, “Space and Time” (1908), in Saha’s 1920 translation (Wikisource)</ExternalLink>,
  plus: <ExternalLink href="https://plus.maths.org/quantum-pictures">Plus magazine: “Quantum pictures”</ExternalLink>,
  marey: <ExternalLink href="https://commons.wikimedia.org/wiki/File:Ibry%27s_Visual_Train_Schedule.png">Marey and Ibry’s train graph (Wikimedia Commons)</ExternalLink>,
  portrait: <ExternalLink href="https://commons.wikimedia.org/wiki/File:Hermann_Minkowski_Portrait.jpg">Wikimedia Commons</ExternalLink>,
  iss: <ExternalLink href="https://www.nasa.gov/missions/station/spot-the-station-frequently-asked-questions/">NASA: “Spot the Station Frequently Asked Questions”</ExternalLink>,
  earth: <ExternalLink href="https://science.nasa.gov/learn/basics-of-space-flight/chapter2-1/">NASA Science: “Basics of Space Flight, Chapter 2: Reference Systems”</ExternalLink>,
  sound: <ExternalLink href="https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/speed-of-sound-interactive/">NASA Glenn: “Speed of Sound Interactive”</ExternalLink>,
  walk: <ExternalLink href="https://www.nhs.uk/Live-well/exercise/running-and-aerobic-exercises/walking-for-health/">NHS: “Walking for health”</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4). Each opens in a new tab.
export function SpacetimeGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.tour5, what: 'a short section with a spacetime diagram, space across and time up, and light cones, and how to tell whether one event could influence another. It does not use the word worldline, and it is a short section inside a longer tour. (Max Planck Institute for Gravitational Physics.)' },
    { link: L.minkowski, what: 'the 1908 lecture in which Minkowski introduced this kind of picture and the words “world-line” and “world-point”. A primary source and advanced. (Wikisource; the translation by Meghnad Saha, 1920.)' },
    { link: L.plus, what: 'a plain article on Feynman diagrams, the pictures particle physicists draw, with space across and time up, and the warning that their lines are not real paths. It is from a university maths outreach magazine, not an official laboratory. (Plus magazine, University of Cambridge; 2013.)' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Pages from primary and educational sources, read on 7 December 2026. Each opens in a new tab. These pages draw or describe pictures like this one for the flash and the block, which is why they come only now. No plain NASA, ESA, CERN or LIGO
        page on spacetime diagrams or worldlines was found.
      </p>
      <ul style={{ marginTop: 0, marginBottom: 0, paddingLeft: '1.25rem' }}>
        {items.map((item, i) => (
          <li key={i}>
            {item.link} — {item.what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// An angle in degrees in plain digits, to two significant figures for the tiny ones (0.00000026, 0.000065, 0.0015) and one decimal place from 0.1 degrees up.
export function plainDegrees(angle: number): string {
  if (angle === 0) return '0'
  if (angle >= 0.1) return angle.toFixed(1)
  const decimals = Math.max(0, 1 - Math.floor(Math.log10(angle)))
  return angle.toFixed(decimals)
}

// ---- Our own drawing: "How far does a line lean?" ----
const W = 760
const H = 392
const ORIGIN_X = 330
const ORIGIN_Y = 340
const LINE_LEN = 270

export function LeanDrawing() {
  const block = LEAN_EXAMPLES.find((e) => e.id === 'block')!
  const real = LEAN_EXAMPLES.filter((e) => e.id !== 'block' && e.id !== 'light')
  const blockAngle = leanAngleDegrees(worldlineLeanFor(block.metresPerSecond).fractionOfC)
  const lightAngle = leanAngleDegrees(1)
  const end = (angle: number) => ({
    x: ORIGIN_X + LINE_LEN * Math.sin((angle * Math.PI) / 180),
    y: ORIGIN_Y - LINE_LEN * Math.cos((angle * Math.PI) / 180),
  })
  const blockEnd = end(blockAngle)
  const lightEnd = end(lightAngle)
  const label = `A spacetime diagram with five lines rising from one point. Straight up, in grey: a parked thing and, too close to straight up to tell apart, ${real
    .map((e) => `${e.label}, which leans ${plainDegrees(leanAngleDegrees(worldlineLeanFor(e.metresPerSecond).fractionOfC))} degrees`)
    .join(', ')}. In teal, the block at 0.5c, leaning ${plainDegrees(blockAngle)} degrees. As an orange dashed line, light, leaning ${plainDegrees(lightAngle)} degrees.`
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg className="narrow-scroll" width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          How far does a line lean? (position across, time up, equal scales)
        </text>
        <text x={14} y={38} fill={MUTED_COLOR} fontSize="11">
          Every line starts from the same point. The straighter up a line stands, the slower the thing.
        </text>
        {/* the arrows marked "time" and "position" */}
        <line x1={ORIGIN_X - 120} y1={ORIGIN_Y} x2={ORIGIN_X + 330} y2={ORIGIN_Y} stroke={MUTED_COLOR} strokeWidth={1} />
        <text x={ORIGIN_X + 330} y={ORIGIN_Y + 16} fill={MUTED_COLOR} fontSize="11" textAnchor="end">
          position &rarr;
        </text>
        <text x={ORIGIN_X - 126} y={ORIGIN_Y - 6} fill={MUTED_COLOR} fontSize="11" textAnchor="end">
          start
        </text>
        <line x1={ORIGIN_X} y1={ORIGIN_Y} x2={ORIGIN_X} y2={ORIGIN_Y - LINE_LEN} stroke={REAL_COLOR} strokeWidth={3} />
        <text x={ORIGIN_X + 8} y={ORIGIN_Y - LINE_LEN + 4} fill={REAL_COLOR} fontSize="11" fontWeight="bold">
          time &uarr;
        </text>
        {/* the straight-up line: a parked thing and every real speed below */}
        <text x={ORIGIN_X - 14} y={64} fill={REAL_COLOR} fontSize="11" fontWeight="bold" textAnchor="end">
          Parked: leans 0&deg;
        </text>
        <text x={ORIGIN_X - 14} y={84} fill={REAL_COLOR} fontSize="11" textAnchor="end">
          These all lie on the straight-up line,
        </text>
        <text x={ORIGIN_X - 14} y={98} fill={REAL_COLOR} fontSize="11" textAnchor="end">
          too small a lean to see:
        </text>
        {real.map((e, i) => (
          <text key={e.id} x={ORIGIN_X - 14} y={120 + i * 16} fill={REAL_COLOR} fontSize="11" textAnchor="end">
            {e.label}: {plainDegrees(leanAngleDegrees(worldlineLeanFor(e.metresPerSecond).fractionOfC))}&deg;
          </text>
        ))}
        {/* the block at 0.5c */}
        <line x1={ORIGIN_X} y1={ORIGIN_Y} x2={blockEnd.x} y2={blockEnd.y} stroke={BLOCK_COLOR} strokeWidth={3} />
        <text x={blockEnd.x + 8} y={blockEnd.y + 4} fill={BLOCK_COLOR} fontSize="11" fontWeight="bold">
          {block.label}: leans {plainDegrees(blockAngle)}&deg;
        </text>
        {/* light */}
        <line x1={ORIGIN_X} y1={ORIGIN_Y} x2={lightEnd.x} y2={lightEnd.y} stroke={LIGHT_COLOR} strokeWidth={3} strokeDasharray="6 4" />
        <text x={lightEnd.x + 8} y={lightEnd.y + 4} fill={LIGHT_COLOR} fontSize="11" fontWeight="bold">
          Light: leans {plainDegrees(lightAngle)}&deg;
        </text>
        <text x={W - 14} y={H - 8} fill={MUTED_COLOR} fontSize="10" textAnchor="end">
          grey: parked and the real speeds &middot; teal: the block, imagined &middot; orange dashed: light
        </text>
      </svg>
      <LeanCaption />
    </figure>
  )
}

function LeanCaption() {
  const iss = worldlineLeanFor(LEAN_EXAMPLES.find((e) => e.id === 'iss')!.metresPerSecond)
  const block = worldlineLeanFor(LEAN_EXAMPLES.find((e) => e.id === 'block')!.metresPerSecond)
  const walk = worldlineLeanFor(LEAN_EXAMPLES.find((e) => e.id === 'walk')!.metresPerSecond)
  return (
    <figcaption style={captionStyle}>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>How to read this drawing.</strong> It is a spacetime diagram like the one you made: <strong>position</strong> across and <strong>time</strong> up, both in the same units (light-seconds across, seconds up), so a line that leans 45&deg; is light. Every line starts from the
        same point at the bottom. A line&rsquo;s <strong>lean</strong> is how many degrees it tilts from straight up, and <strong>the straighter up a line stands, the slower the thing</strong>. The{' '}
        <span style={{ color: REAL_COLOR, fontWeight: 'bold' }}>grey</span> line standing straight up is a parked thing, and the real speeds listed beside it lie on top of it. The{' '}
        <span style={{ color: BLOCK_COLOR, fontWeight: 'bold' }}>teal</span> line is the block at 0.5c, imagined. The{' '}
        <span style={{ color: LIGHT_COLOR, fontWeight: 'bold' }}>orange dashed</span> line is light.
      </p>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>A worked moment.</strong> The International Space Station goes about 28,000 kilometres an hour, which is about {Math.round(iss.metresPerSecond).toLocaleString('en-US')} metres every second. Light goes {SPEED_OF_LIGHT_METRES_PER_SECOND.toLocaleString('en-US')} metres
        every second, so the station goes {Math.round(iss.metresPerSecond).toLocaleString('en-US')} &divide; {SPEED_OF_LIGHT_METRES_PER_SECOND.toLocaleString('en-US')} = about {iss.fractionOfC.toFixed(6)} of the speed of light. Its line leans{' '}
        {plainDegrees(iss.angleDegrees)}&deg; from straight up, far too little to draw, so it lies on the grey line.
      </p>
      <p style={{ margin: '0 0 0.25rem' }}>
        <strong>What to look for.</strong>
      </p>
      <LookForList
        items={[
          {
            look: 'the teal line for the block at 0.5c',
            means: `it leans ${plainDegrees(block.angleDegrees)}°, a little over half of light’s 45°, because 0.5c is half of light’s speed`,
            matters: 'this is the lean the block’s two lines had on your diagram',
          },
          {
            look: 'the grey line and the speeds listed beside it',
            means: `a brisk walk leans ${plainDegrees(walk.angleDegrees)}° and the space station ${plainDegrees(iss.angleDegrees)}°, far too small to draw`,
            matters: 'this is why, in daily life, nobody sees that things lean at all or that light has a limit',
          },
          {
            look: 'the orange dashed line for light',
            means: 'it leans 45° whatever any other thing is doing',
            matters: 'that fixed lean is why the back end’s line, which leans toward the light, meets it first',
          },
        ]}
      />
      <p style={{ margin: '0.5rem 0 0' }}>
        <strong>Where the real picture comes from.</strong> <strong>Calculated here</strong>, from the speeds. <strong>Measured by others:</strong> the space station&rsquo;s speed (NASA), Earth&rsquo;s speed round the Sun (NASA), the speed of sound (NASA Glenn) and a brisk walk (NHS); each speed&rsquo;s conversion to metres a
        second is ours. <strong>Imagined for the question:</strong> the block and its 0.5c. The block&rsquo;s lean is the one from your diagram.
      </p>
    </figcaption>
  )
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem' }}>
      <h4 style={{ margin: '0 0 0.5rem', fontSize: '1rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Deeper({ items }: { items: ReactNode[] }) {
  return (
    <p style={{ ...small, color: '#475569' }}>
      <strong>Look further:</strong>{' '}
      {items.map((item, i) => (
        <span key={i}>
          {i > 0 && ' · '}
          {item}
        </span>
      ))}
    </p>
  )
}

const fmt = (n: number) => n.toLocaleString('en-US')

// "1 part in N of light's speed" for a small fraction; a plain fraction of light's speed from 0.01 up.
export function fractionText(fractionOfC: number, oneInN: number): string {
  if (fractionOfC === 0) return 'it is not moving'
  if (fractionOfC >= 1) return 'the speed of light itself'
  if (fractionOfC >= 0.01) return `${Number(fractionOfC.toPrecision(3))} of the speed of light`
  return `1 part in ${fmt(Math.round(Number(oneInN.toPrecision(3))))} of the speed of light`
}

// Whole metres from 100 up (so light is exactly 299,792,458), three significant figures below that (a brisk walk is 1.34).
export function metresText(metresPerSecond: number): string {
  return (metresPerSecond >= 100 ? Math.round(metresPerSecond) : Number(metresPerSecond.toPrecision(3))).toLocaleString('en-US')
}

const CHOICES = LEAN_EXAMPLES
type ChoiceId = (typeof CHOICES)[number]['id'] | 'typed'

// Stop 2's interactive element: the lean of any speed. The learner's own choices; nothing here is a measurement of any real object.
export function HowFarDoesItLean() {
  const [choice, setChoice] = useState<ChoiceId>('iss')
  const [typed, setTyped] = useState('0.9')
  const example = CHOICES.find((e) => e.id === choice)
  const typedFraction = typed.trim() === '' ? NaN : Number(typed)
  const typedValid = Number.isFinite(typedFraction) && typedFraction >= 0 && typedFraction <= 1
  const metres = example ? example.metresPerSecond : typedValid ? typedFraction * SPEED_OF_LIGHT_METRES_PER_SECOND : null
  const lean = metres !== null ? worldlineLeanFor(metres) : null
  const toggle = (active: boolean): CSSProperties => ({ marginRight: '0.5rem', marginBottom: '0.4rem', padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: active ? 'bold' : 'normal', outline: active ? '2px solid #be185d' : 'none' })
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <p style={{ ...small, marginTop: 0 }}>
        <strong>Choose a thing.</strong>{' '}
        {CHOICES.map((e) => (
          <button key={e.id} type="button" aria-pressed={choice === e.id} className="toggle-button" style={toggle(choice === e.id)} onClick={() => setChoice(e.id)}>
            {e.label}
          </button>
        ))}
        <button type="button" aria-pressed={choice === 'typed'} className="toggle-button" style={toggle(choice === 'typed')} onClick={() => setChoice('typed')}>
          Type a speed
        </button>
      </p>
      {choice === 'typed' && (
        <p style={small}>
          <label>
            Speed as a fraction of the speed of light (0 up to and including 1):{' '}
            <input type="number" step="any" min={0} max={1} value={typed} onChange={(e) => setTyped(e.target.value)} aria-label="Speed as a fraction of the speed of light" style={{ width: '6rem' }} />
          </label>
        </p>
      )}
      {lean !== null ? (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>
          {example ? <strong>{example.label}</strong> : <strong>Your speed</strong>} goes <strong>{metresText(lean.metresPerSecond)} metres</strong> every second.{' '}
          {lean.fractionOfC >= 1 ? (
            <strong>That is the speed of light itself.</strong>
          ) : (
            <>
              Light goes {fmt(lean.lightMetresInOneSecond)} metres every second, so this is <strong>{fractionText(lean.fractionOfC, lean.oneInN)}</strong>.
            </>
          )} Its line on a spacetime diagram leans <strong>{plainDegrees(lean.angleDegrees)}&deg;</strong> from straight up; light&rsquo;s leans 45&deg;.
          {lean.angleDegrees < 0.01 && ' That is far too little to draw, so on a diagram it lies on the straight-up line.'}
          {example && <span style={{ display: 'block', ...small, marginBottom: 0 }}>Source: {example.source}.</span>}
        </p>
      ) : (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>Type a speed from 0 up to and including 1, for example 0.9.</p>
      )}
      <p style={{ ...small, marginBottom: 0 }}>
        These are your own numbers. A line&rsquo;s lean is its speed shown on a graph with equal scales, so it is for an ideal moving object and not a measurement of any real one. NASA gives the space station&rsquo;s speed in three rounded forms (17,500 mph, 28,000 km/h and five
        miles a second) that differ by about 3 percent; this page uses 28,000 km/h.
      </p>
    </div>
  )
}

function MinkowskiFigure() {
  return (
    <figure style={{ margin: '0.75rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-diagrams/minkowski-portrait.jpg`}
        alt="A black-and-white head-and-shoulders portrait of a man with dark, wavy hair, round glasses and a thick moustache, wearing a dark jacket with a high white collar and a dark bow tie."
        width={565}
        height={760}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 260px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>Hermann Minkowski, from the 1909 printing of his lecture &ldquo;Space and Time&rdquo; (&ldquo;Raum und Zeit&rdquo;).</strong>{' '}
        <em>
          Public domain, via {L.portrait}. The photographer is not named (the Commons page names the subject as its author). A resized copy (760 pixels tall), with no other change.
        </em>
        <br />
        &bull; <strong>Why it is here:</strong> he is the person who first drew this kind of picture for space and time (point 7).
        <br />
        <strong>Where the real picture comes from.</strong> A <em>photograph</em> reproduced from a printed page, cropped and contrast-corrected by whoever scanned it. Nothing in it was calculated or imagined by us.
      </figcaption>
    </figure>
  )
}

export function SpacetimeFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>How far does it lean? A field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops: how far a line leans for different speeds, a tool for any speed, where the picture came from, and where this goes next. Like the experiment, these stops keep to a steady speed in a straight line, with no gravity.
      </p>

      <Section n={1} title="How far does a line lean?">
        <p style={paragraph}>The lean of the block&rsquo;s lines and of light, set beside the lean of real things, so you can see why light&rsquo;s fixed lean mattered.</p>
        <LeanDrawing />
        <Deeper items={[L.tour5]} />
      </Section>

      <Section n={2} title="How far does it lean?">
        <p style={paragraph}>Pick a thing, or type a speed. The tool shows how fast it goes, what fraction of the speed of light that is, and how far its line leans from straight up.</p>
        <HowFarDoesItLean />
        <Deeper items={[L.walk, L.sound, L.iss, L.earth]} />
      </Section>

      <Section n={3} title="Where the picture came from">
        <p style={paragraph}>
          In 1908 Hermann Minkowski told a conference: &ldquo;Henceforth, space for itself, and time for itself shall completely reduce to a mere shadow, and only some sort of union of the two shall preserve independence&rdquo; (Saha&rsquo;s 1920 translation). He called a curve in space and time
          &ldquo;the world-line&rdquo; and a point on it a &ldquo;world-point&rdquo;. Train timetables had been drawn as graphs for decades before, as in the picture in the introduction; <strong>we are not saying Minkowski took the idea from them</strong>. <strong>A limit worth saying:</strong> a spacetime
          diagram is a drawing of a calculation, and nobody has photographed a world-line.
        </p>
        <MinkowskiFigure />
        <Deeper items={[L.minkowski, L.marey, L.plus]} />
      </Section>

      <Section n={4} title="Where this goes next">
        <p style={paragraph}>
          The two dots on your diagram are two events. We did not draw the line that joins events that happen at the same moment for someone, or what it does when the block moves: that is &ldquo;Same Time, Different Line&rdquo;. How two twins&rsquo; worldlines differ is &ldquo;The Twin Paradox&rdquo;. How a flash spreading
          in every direction splits the diagram into past and future is &ldquo;Light Cones&rdquo; (Spacetime Geometry).
        </p>
        <Deeper items={[L.tour5, L.minkowski]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 7 December 2026 through tools that summarise each page, so the wording is close to the pages&rsquo; own, not guaranteed word for word. Minkowski&rsquo;s lecture was read in the Saha translation, not the better-known Perrett and Jeffery
        one (not fetched). The drawing &ldquo;How far does a line lean?&rdquo;, the &ldquo;How far does it lean?&rdquo; tool and its sentences, the conversions of the speeds to metres a second, the sentence that we are not saying Minkowski took the idea from timetables, and the sentence that nobody has photographed a
        world-line are our own words and do not come from a page. No plain NASA, ESA, CERN or LIGO page on spacetime diagrams or worldlines was found. A Perimeter Institute lecture on spacetime diagrams was found, but only its abstract could be read, so it is not linked. No official laboratory page on Feynman
        diagrams could be read.
      </p>
    </div>
  )
}
