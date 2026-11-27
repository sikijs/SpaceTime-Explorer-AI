import type { CSSProperties, ReactNode } from 'react'
import { lightSpeedFacts, setupDrawingNumbers } from '../physics/lightBendingExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { ExternalLink } from './TidalEffectExperiment'

// Gravity and Curved Spacetime, Experiment 8: the pictures added to the introduction (docs/audit/gravity-and-curved-spacetime/
// 08-enrichment-draft-wording.md, section 9, approved by the owner on 2026-11-27). Everything here is neutral: nothing says whether light
// bends, whether closer is more, or how the real universe compares with ordinary gravity (CLAUDE.md §12). White is the learner's guess and
// nothing else (§14), so nothing here is white. The three NASA pictures were viewed before their captions were written. NASA says its images
// are "generally not subject to copyright", may be used for educational purposes and that NASA should be acknowledged as the source (NASA
// media usage guidelines, read 2026-11-27). They are shown unchanged. The numbers in the set-up drawing come from the physics module (§9).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const imgStyle: CSSProperties = { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }

const PATH_COLOR = '#7dd3fc' // sky blue: a path light would take with no gravity
const START_COLOR = '#22d3ee' // cyan: where the light starts
const MASS_COLOR = '#facc15' // yellow: the mass
const HORIZON_COLOR = '#f87171' // red: the event horizon

// The set-up drawing. It shows only where light would go if gravity did nothing: no bent path, no angle, no outcome.
export function SetupDrawing() {
  const d = setupDrawingNumbers()
  const unit = 50 // pixels for one unit
  const massX = 320
  const massY = 200
  const farY = massY - d.farAim * unit
  const closeY = massY - d.closeAim * unit
  const horizonPx = d.eventHorizonRadius * unit
  return (
    <svg
      viewBox="0 0 640 270"
      role="img"
      aria-label={`A top view of the set-up. A yellow dot in the middle is the mass, which does not move, with a dotted ring around it at ${d.eventHorizonRadius} units that marks its event horizon. Two straight dashed lines run from left to right above it, with arrows: one ${d.farAim} units above the mass and one ${d.closeAim} unit above it. They show where light would go if gravity did nothing. A cyan dot at the left end of each marks where the light starts. Brackets labelled aim ${d.farAim} and aim ${d.closeAim} show the distance from the mass to each line. A scale bar shows one unit. Nothing else is drawn: only the straight lines.`}
      style={{ ...svgStyle, maxWidth: '640px' }}
    >
      <defs>
        <marker id="setup8-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill={PATH_COLOR} />
        </marker>
      </defs>
      <rect x={0} y={0} width={640} height={270} fill="#0b1020" rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        The set-up, seen from above
      </text>
      {[
        { y: farY, aim: d.farAim },
        { y: closeY, aim: d.closeAim },
      ].map(({ y, aim }) => (
        <g key={aim}>
          <line x1={70} y1={y} x2={610} y2={y} stroke={PATH_COLOR} strokeWidth={2} strokeDasharray="8 6" markerEnd="url(#setup8-arrow)" />
          <circle cx={70} cy={y} r={6} fill={START_COLOR} />
          <text x={590} y={y - 8} fontSize="12" fill={PATH_COLOR} textAnchor="end">
            straight path if gravity did nothing (aim {aim})
          </text>
        </g>
      ))}
      <text x={70} y={farY + 22} fontSize="12" fill={START_COLOR}>
        light starts here
      </text>
      {/* the aim brackets: from the mass up to each straight path */}
      <g stroke={MUTED_COLOR} strokeWidth={1.5}>
        <line x1={250} y1={farY} x2={250} y2={massY} />
        <line x1={244} y1={farY} x2={256} y2={farY} />
        <line x1={244} y1={massY} x2={256} y2={massY} />
        <line x1={390} y1={closeY} x2={390} y2={massY} />
        <line x1={384} y1={closeY} x2={396} y2={closeY} />
        <line x1={384} y1={massY} x2={396} y2={massY} />
      </g>
      <text x={242} y={(farY + massY) / 2 + 4} fontSize="13" fill={TEXT_COLOR} textAnchor="end">
        aim {d.farAim}
      </text>
      <text x={398} y={(closeY + massY) / 2 + 4} fontSize="13" fill={TEXT_COLOR}>
        aim {d.closeAim}
      </text>
      {/* the mass and its event horizon */}
      <circle cx={massX} cy={massY} r={horizonPx} fill="none" stroke={HORIZON_COLOR} strokeWidth={1.5} strokeDasharray="2 4" />
      <circle cx={massX} cy={massY} r={6} fill={MASS_COLOR} />
      <text x={massX - 10} y={massY + 34} fontSize="12" fill={MASS_COLOR} textAnchor="end">
        the mass (it does not move)
      </text>
      <text x={massX + 10} y={massY + 34} fontSize="12" fill={HORIZON_COLOR}>
        dotted ring: event horizon, radius {d.eventHorizonRadius}
      </text>
      {/* the scale bar */}
      <line x1={70} y1={252} x2={70 + unit} y2={252} stroke={TEXT_COLOR} strokeWidth={2} />
      <line x1={70} y1={247} x2={70} y2={257} stroke={TEXT_COLOR} strokeWidth={2} />
      <line x1={70 + unit} y1={247} x2={70 + unit} y2={257} stroke={TEXT_COLOR} strokeWidth={2} />
      <text x={70 + unit + 8} y={256} fontSize="12" fill={TEXT_COLOR}>
        1 unit
      </text>
    </svg>
  )
}

export function SetupCaption() {
  const d = setupDrawingNumbers()
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> It is a sketch of the set-up, made for this page. It shows only where light would go if gravity did nothing. It does not show what
      gravity does.
      <br />
      &bull; <strong>The yellow dot</strong> is the mass. It never moves. <strong>The dotted ring</strong> is its event horizon, at {d.eventHorizonRadius} units (Experiment 7).
      <br />
      &bull; <strong>The dashed lines</strong> are paths that light would follow if gravity did nothing, going from left to right. <strong>The cyan dots</strong> are where the light
      starts.
      <br />
      &bull; <strong>The &ldquo;aim&rdquo;</strong> is the straight-line distance from the mass to one of those paths, measured at right angles to it. Aim {d.closeAim} is a close pass.
      Aim {d.farAim} is a far pass, {d.farAim / d.closeAim} times as far away. <strong>The scale bar</strong> shows what one unit looks like. A unit is only this page&rsquo;s measuring
      stick, like one square on graph paper.
      <br />
      <strong>Look at:</strong> the two dashed lines and the &ldquo;aim&rdquo; brackets. <strong>What it means:</strong> aim is how far from the mass the light would pass if gravity did
      nothing, so the upper line is {d.farAim / d.closeAim} times as far from the mass as the lower one. <strong>Why it matters:</strong> the whole experiment is about what changes when the
      aim changes, so you need to know what aim {d.closeAim} and aim {d.farAim} look like.
      <br />
      <strong>Look at:</strong> the dotted ring. <strong>What it means:</strong> the lower line passes outside the event horizon, at {d.closeAim / d.eventHorizonRadius} times its radius.{' '}
      <strong>Why it matters:</strong> light that passes the mass without being aimed into it is a different case from Experiment 7&rsquo;s light, which was aimed straight in.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a drawing made for this page. It is not a photograph and not a measurement, and it carries no
      guess mark.
    </div>
  )
}

const NASA_TERMS = (
  <>
    NASA says its images are generally not subject to copyright and may be used for educational purposes if NASA is acknowledged as the source (
    <ExternalLink href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA media usage guidelines</ExternalLink>). Shown unchanged.
  </>
)

function NasaFigure({ src, alt, width, height, maxWidth, side, children }: { src: string; alt: string; width: number; height: number; maxWidth: number; side?: boolean; children: ReactNode }) {
  const img = <img src={`${BASE}images/light/${src}`} alt={alt} width={width} height={height} style={{ ...imgStyle, width: `min(100%, ${maxWidth}px)` }} />
  if (side) {
    return (
      <figure style={{ margin: '1rem 0', padding: 0, display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start' }}>
        <div style={{ flex: `0 0 ${maxWidth}px`, width: `${maxWidth}px`, maxWidth: '100%' }}>{img}</div>
        <figcaption style={{ ...captionStyle, flex: '1 1 320px', marginTop: 0 }}>{children}</figcaption>
      </figure>
    )
  }
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      {img}
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

// NASA's picture of the electromagnetic spectrum (Imagine the Universe). Viewed: a tall chart, radio at the top and gamma rays at the bottom,
// each with a small photo and a label (AM radio, amateur radio, aircraft communication, microwave oven, TV remote control, night vision
// goggles, a light bulb and a rainbow strip, UV light from the Sun, an airport security scanner, a PET scan, terrestrial gamma-ray flashes),
// and a wavy line down the right that gets tighter and tighter towards the bottom.
export function EmSpectrumFigure() {
  return (
    <NasaFigure
      side
      src="nasa-em-spectrum-imagine-the-universe.jpg"
      alt="A tall chart of the kinds of light. From top to bottom the labels are radio, microwave, infrared, visible, ultraviolet, X-ray and gamma-ray, each with small pictures of everyday uses such as an AM radio, a microwave oven, a TV remote control, night-vision goggles, a light bulb and rainbow, sunlight on a beach, an airport scanner and a PET scan. A wavy line down the right side has long waves at the top and very short waves at the bottom."
      width={500}
      height={1141}
      maxWidth={260}
    >
      <strong>All the kinds of light (NASA).</strong>{' '}
      <em>
        Image: NASA&rsquo;s Imagine the Universe (<ExternalLink href="https://imagine.gsfc.nasa.gov/science/toolbox/emspectrum1.html">&ldquo;Electromagnetic Spectrum: Introduction&rdquo;</ExternalLink>). {NASA_TERMS}
      </em>
      <br />
      <strong>How to read this diagram.</strong> NASA draws it from the lowest energy and longest wavelength (at the top) to the highest energy and shortest wavelength (at the bottom).
      <br />
      &bull; <strong>The words down the left</strong> are the seven kinds of light: radio, microwave, infrared, visible, ultraviolet, X-ray and gamma-ray. <strong>The small pictures and labels</strong>{' '}
      are everyday uses of each: an AM radio and amateur radio, aircraft communication and a microwave oven, a TV remote control and night-vision goggles, a light bulb and a rainbow,
      UV light from the Sun (two people under a sunshade), an airport security scanner, and a PET scan and gamma-ray flashes (the picture shows lightning).
      <br />
      &bull; <strong>The wavy line down the right</strong> is a drawing of the light wave itself. At the top the crests are far apart. Going down they get closer and closer together.
      <br />
      <strong>Look at:</strong> the wavy line from top to bottom. <strong>What it means:</strong> radio waves have crests far apart, and gamma rays have crests very close together. The kinds of
      light differ in how long the wave is, and in how much energy it carries. <strong>Why it matters:</strong> they are all the same kind of thing. NASA&rsquo;s &ldquo;Anatomy of an Electromagnetic Wave&rdquo; says &ldquo;light&rdquo;,
      &ldquo;electromagnetic waves&rdquo; and &ldquo;radiation&rdquo; all mean the same physical thing, electromagnetic energy.
      <br />
      <strong>Look at:</strong> the &ldquo;Visible&rdquo; part, a light bulb and a rainbow. <strong>What it means:</strong> the colours our eyes can see are only a small part of the chart.{' '}
      <strong>Why it matters:</strong> when this page says &ldquo;light&rdquo; it means light in general, not only the colours you can see.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> an illustration made by NASA. It is not a measurement, and it carries no guess mark.
    </NasaFigure>
  )
}

// NASA's picture of frequency and wavelength (Anatomy of an Electromagnetic Wave). Viewed: two panels on a blue background. "Frequency":
// a row of wave crests between two vertical lines marked "1 second". "Wavelength": two crests joined by a bracket, with the crests and the
// trough between them labelled.
export function WaveDiagramFigure() {
  return (
    <NasaFigure
      src="nasa-anatomy-em-wave-frequency-wavelength.jpg"
      alt="Two diagrams of a wave on a blue background. The top one, labelled Frequency, shows several wave crests between two vertical lines marked 1 second. The bottom one, labelled Wavelength, shows two crests joined by a bracket, with the crests and the trough between them labelled."
      width={1020}
      height={690}
      maxWidth={520}
    >
      <strong>Frequency and wavelength (NASA).</strong>{' '}
      <em>
        Image: NASA Science, <ExternalLink href="https://science.nasa.gov/ems/02_anatomy/">&ldquo;Anatomy of an Electromagnetic Wave&rdquo;</ExternalLink> (no individual credit line is given on the page). {NASA_TERMS}
      </em>
      <br />
      <strong>How to read this diagram.</strong>
      <br />
      &bull; <strong>The top picture, &ldquo;Frequency&rdquo;,</strong> shows a wave. <strong>The two vertical lines</strong> mark one second. The number of crests that pass between them is the
      frequency. NASA says one wave, or cycle, per second is called a hertz.
      <br />
      &bull; <strong>The bottom picture, &ldquo;Wavelength&rdquo;,</strong> shows two crests and a bracket between them. <strong>A crest</strong> is the top of a wave and{' '}
      <strong>a trough</strong> is the dip between two crests. The distance between two crests is the wavelength.
      <br />
      <strong>Look at:</strong> the bracket between the two crests. <strong>What it means:</strong> the wavelength is the distance from one crest to the next. <strong>Why it matters:</strong> it is
      the number that tells the kinds of light apart. NASA&rsquo;s Imagine the Universe page gives the eye&rsquo;s range as about 400 to 700 nanometres (a nanometre is a billionth of a metre) and radio waves as far longer, about 1 centimetre to 1 kilometre.
      <br />
      <strong>Look at:</strong> the crests between the two &ldquo;1 second&rdquo; lines. <strong>What it means:</strong> more crests in a second means a higher frequency, and so shorter crests,
      closer together. <strong>Why it matters:</strong> NASA says &ldquo;energy increases as the wavelength shortens&rdquo;, so a shorter wave carries more energy.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> an illustration made by NASA. It is not a measurement, and it carries no guess mark.
    </NasaFigure>
  )
}

// NASA's picture of the two fields of a light wave. Viewed: a blue background with two wave drawings. "Electric Field": a wave with red arrows
// pointing up above the line and down below it. "Magnetic Field": a smaller wave with small blue arrows, drawn on a different axis at right
// angles to the first.
export function FieldWaveFigure() {
  return (
    <NasaFigure
      src="nasa-anatomy-em-wave-electric-magnetic.jpg"
      alt="Two wave diagrams on a blue background. The top one, labelled Electric Field, is a wave with red arrows pointing up under the crests and down under the troughs. The bottom one, labelled Magnetic Field, is a smaller wave with small blue arrows, drawn on its own axis at right angles to the first."
      width={800}
      height={541}
      maxWidth={520}
    >
      <strong>The two fields of a light wave (NASA).</strong>{' '}
      <em>
        Image: NASA Science, <ExternalLink href="https://science.nasa.gov/ems/02_anatomy/">&ldquo;Anatomy of an Electromagnetic Wave&rdquo;</ExternalLink> (no individual credit line is given on the page). {NASA_TERMS}
      </em>
      <br />
      <strong>How to read this diagram.</strong>
      <br />
      &bull; <strong>The top wave, &ldquo;Electric Field&rdquo;,</strong> has red arrows. They point up where the wave is above its line and down where it is below it. The longer the arrow, the
      stronger the field there.
      <br />
      &bull; <strong>The bottom wave, &ldquo;Magnetic Field&rdquo;,</strong> has small blue arrows. It is drawn on its own line, at right angles to the electric one.
      <br />
      <strong>Look at:</strong> the two waves together. <strong>What it means:</strong> a light wave is not one wiggle but two fields that change together. NASA says a changing magnetic field makes
      a changing electric field, and the other way round, so the two are linked. <strong>Why it matters:</strong> this is why light can cross empty space: NASA says electromagnetic waves do not need
      a medium, and can travel through the vacuum of space.
      <br />
      <strong>Look at:</strong> the red arrows getting longer and shorter along the wave. <strong>What it means:</strong> the field is strongest at the crests and troughs and zero where the wave
      crosses its line. <strong>Why it matters:</strong> the height of the wave is the strength of the field, a different thing from the distance between crests.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> an illustration made by NASA. It is not a measurement, and it carries no guess mark.
    </NasaFigure>
  )
}

export function HowFastText() {
  const f = lightSpeedFacts()
  return (
    <>
      Light goes about {f.speedKmPerSecond.toLocaleString('en-US')} kilometres every second. The Earth is about {f.earthCircumferenceKm.toLocaleString('en-US')} kilometres round, so in one second
      light could go round it about seven and a half times ({f.speedKmPerSecond.toLocaleString('en-US')} ÷ {f.earthCircumferenceKm.toLocaleString('en-US')} ≈ {f.lapsPerSecond.toFixed(1)}).
    </>
  )
}
