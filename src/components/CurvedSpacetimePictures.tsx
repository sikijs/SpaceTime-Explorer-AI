import { gravityProbeBNumbers } from '../physics/curvedSpacetimeExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { CaptionBox, LookFor } from './TidalEffectExperiment'

// Gravity and Curved Spacetime, Experiment 4: the pictures added in the "added detail" pass (docs/audit/gravity-and-curved-spacetime/
// 04-enrichment-draft-wording.md). Both are drawings made for this page, not measurements. The setup drawing shows only the starting
// line, with no paths and no pole, so it does not show the answer (CLAUDE.md §12). White is the learner's guess and nothing else
// (§14), so the gyroscope arrows are cyan and amber. Every number in the Gravity Probe B drawing comes from the physics module (§9).

const LEFT_COLOR = '#0d9488' // teal: the left traveler, as in the scenes below
const RIGHT_COLOR = '#e11d48' // red: the right traveler
const START_ARROW_COLOR = '#22d3ee' // cyan: the gyroscope direction at the start
const TURNED_ARROW_COLOR = '#f59e0b' // amber: the gyroscope direction a year later

function TravelerPair({ cx, y, label }: { cx: number; y: number; label: string }) {
  const left = cx - 40
  const right = cx + 40
  return (
    <g>
      <circle cx={left} cy={y} r={9} fill={LEFT_COLOR} />
      <circle cx={right} cy={y} r={9} fill={RIGHT_COLOR} />
      <line x1={left} y1={y - 12} x2={left} y2={y - 62} stroke={TEXT_COLOR} strokeWidth={2} markerEnd="url(#setup-arrow)" />
      <line x1={right} y1={y - 12} x2={right} y2={y - 62} stroke={TEXT_COLOR} strokeWidth={2} markerEnd="url(#setup-arrow)" />
      <text x={cx} y={y - 72} fontSize="11" fill={TEXT_COLOR} textAnchor="middle">
        each walks straight ahead
      </text>
      <line x1={left} y1={y + 20} x2={right} y2={y + 20} stroke={MUTED_COLOR} strokeWidth={1.5} />
      <line x1={left} y1={y + 15} x2={left} y2={y + 25} stroke={MUTED_COLOR} strokeWidth={1.5} />
      <line x1={right} y1={y + 15} x2={right} y2={y + 25} stroke={MUTED_COLOR} strokeWidth={1.5} />
      <text x={cx} y={y + 38} fontSize="11" fill={MUTED_COLOR} textAnchor="middle">
        {label}
      </text>
    </g>
  )
}

export function SetupSketch() {
  return (
    <svg
      viewBox="0 0 640 290"
      role="img"
      aria-label="Two panels. On the left, a flat surface with two travelers side by side, 1 metre apart, each with an arrow pointing straight ahead. On the right, a curved surface, a sphere, with the same two travelers side by side, 1 metre apart, each with an arrow pointing straight ahead."
      style={{ ...svgStyle, maxWidth: '640px' }}
    >
      <defs>
        <marker id="setup-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={TEXT_COLOR} />
        </marker>
      </defs>
      <rect x={0} y={0} width={640} height={290} fill="#0b1020" rx={8} />
      <text x={160} y={24} fontSize="13" fontWeight="bold" fill={TEXT_COLOR} textAnchor="middle">
        Flat surface
      </text>
      <rect x={30} y={70} width={260} height={190} fill="#1e293b" stroke="#475569" strokeWidth={1.5} rx={4} />
      <text x={46} y={90} fontSize="11" fill={MUTED_COLOR}>
        flat ground
      </text>
      <TravelerPair cx={160} y={200} label="1 m apart" />

      <text x={480} y={24} fontSize="13" fontWeight="bold" fill={TEXT_COLOR} textAnchor="middle">
        Curved surface (a sphere)
      </text>
      <circle cx={480} cy={165} r={105} fill="#1e293b" stroke="#64748b" strokeWidth={2} />
      <text x={480} y={106} fontSize="11" fill={MUTED_COLOR} textAnchor="middle">
        sphere (outline)
      </text>
      <TravelerPair cx={480} y={215} label="1 m apart" />
    </svg>
  )
}

export function SetupSketchCaption() {
  return (
    <CaptionBox>
      <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
        <strong>How to read this drawing.</strong> It is a sketch of the starting line, made for this page. It shows nothing that was
        measured or calculated, and it does not show where the travelers end up.
      </p>
      <ul style={{ marginTop: 0, marginBottom: '0.5rem', paddingLeft: '1.25rem' }}>
        <li>
          <strong>The left panel</strong> is the flat surface, like a floor or a playing field. <strong>The right panel</strong> is the
          curved surface, a sphere like a ball or a small planet, drawn as it would look from outside.
        </li>
        <li>
          <strong>The teal traveler</strong> is the left one and <strong>the red traveler</strong> is the right one, on both surfaces. They
          keep these colours in the pictures below, so you can follow each one.
        </li>
        <li>
          <strong>&ldquo;1 m apart&rdquo;</strong> is the gap between them at the start. A metre is a little more than a big stride.{' '}
          <strong>The arrows</strong> show the direction each traveler walks. They point the same way, because both face the same
          direction.
        </li>
      </ul>
      <LookFor
        items={[
          {
            look: 'The two travelers side by side on each surface.',
            means: 'They start in exactly the same way, 1 m apart and facing the same direction, on both surfaces.',
            matters:
              'The only thing that differs between the two panels is the shape of the ground, so any difference you see later in the distance between them comes from the ground.',
          },
          {
            look: 'The two arrows on each surface.',
            means: 'Each traveler is told only "walk straight ahead", never "turn".',
            matters: 'Nobody steers either traveler sideways, so any change in the distance cannot be put down to a push or a turn.',
          },
        ]}
      />
      <p style={{ marginTop: 0, marginBottom: 0 }}>
        <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a drawing made for this page. It is not a
        photograph and not a measurement, and it carries no guess mark.
      </p>
    </CaptionBox>
  )
}

// The tutor's picture for point 6. Earth, orbit and satellite are not to scale, and the turn of the gyroscope direction is drawn far
// too big (the module gives the real size and the factor).
export function GravityProbeBDrawing() {
  const g = gravityProbeBNumbers()
  return (
    <svg
      viewBox="0 0 600 310"
      role="img"
      aria-label={`A sketch, not to scale. The Earth is a blue circle with a ring around it for the satellite's orbit, which passes over both poles. A satellite on the ring has two arrows. A cyan arrow points at a distant star, the direction the gyroscopes pointed at the start. An amber arrow is turned a little from it, the direction a year later. The turn is drawn far too big: the real turn is ${g.predictedDegreesPerYear.toFixed(4)} degrees a year.`}
      style={{ ...svgStyle, maxWidth: '600px', borderRadius: '6px' }}
    >
      <defs>
        <marker id="gpb-start-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={START_ARROW_COLOR} />
        </marker>
        <marker id="gpb-turned-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={TURNED_ARROW_COLOR} />
        </marker>
      </defs>
      <rect x={0} y={0} width={600} height={310} fill="#0b1020" />
      <text x={16} y={22} fontSize="11" fill={MUTED_COLOR}>
        Orbit: over both poles, about {g.orbitAltitudeKm} km up (not to scale)
      </text>
      <circle cx={170} cy={150} r={85} fill="none" stroke={MUTED_COLOR} strokeWidth={1.5} strokeDasharray="5 4" />
      <circle cx={170} cy={150} r={55} fill="#2563eb" stroke="#93c5fd" strokeWidth={1.5} />
      <text x={170} y={154} fontSize="13" fontWeight="bold" fill="#f1f5f9" textAnchor="middle">
        Earth
      </text>
      <text x={170} y={110} fontSize="9" fill="#dbeafe" textAnchor="middle">
        North Pole
      </text>
      <text x={170} y={200} fontSize="9" fill="#dbeafe" textAnchor="middle">
        South Pole
      </text>
      <rect x={219} y={79} width={12} height={12} fill="#cbd5e1" stroke="#94a3b8" transform="rotate(-50 225 85)" />
      <text x={236} y={70} fontSize="10" fill={TEXT_COLOR}>
        satellite
      </text>
      <path d="M 520 30 L 523 37 L 530 40 L 523 43 L 520 50 L 517 43 L 510 40 L 517 37 z" fill="#fde68a" />
      <text x={520} y={66} fontSize="10" fill={TEXT_COLOR} textAnchor="middle">
        a distant star
      </text>
      <line x1={225} y1={85} x2={363} y2={64} stroke={START_ARROW_COLOR} strokeWidth={2.5} markerEnd="url(#gpb-start-arrow)" />
      <line x1={225} y1={85} x2={359} y2={124} stroke={TURNED_ARROW_COLOR} strokeWidth={2.5} markerEnd="url(#gpb-turned-arrow)" />
      <path d="M 314 71.4 A 90 90 0 0 1 311.4 110.3" fill="none" stroke={TEXT_COLOR} strokeWidth={1.5} />
      <text x={326} y={96} fontSize="10" fill={TEXT_COLOR}>
        the turn (drawn far too big)
      </text>
      <line x1={36} y1={262} x2={64} y2={262} stroke={START_ARROW_COLOR} strokeWidth={3} />
      <text x={72} y={266} fontSize="11" fill={TEXT_COLOR}>
        Direction the gyroscopes pointed at the start, towards a distant star
      </text>
      <line x1={36} y1={286} x2={64} y2={286} stroke={TURNED_ARROW_COLOR} strokeWidth={3} />
      <text x={72} y={290} fontSize="11" fill={TEXT_COLOR}>
        Direction a year later
      </text>
    </svg>
  )
}

export function GravityProbeBCaption() {
  const g = gravityProbeBNumbers()
  const factor = Math.round(g.drawnAngleOverRealAngle / 1000) * 1000
  return (
    <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', color: '#333', lineHeight: '1.6' }}>
      <strong>A sketch of the Gravity Probe B experiment, made for this page.</strong> It is not to scale.
      <br />
      <strong>How to read this drawing.</strong>
      <br />
      &bull; <strong>The blue circle</strong> is the Earth. <strong>The dashed ring</strong> is the satellite&rsquo;s orbit, over both
      poles, about {g.orbitAltitudeKm} km up. In real life that is only about a tenth of the Earth&rsquo;s radius above the surface
      ({g.orbitAltitudeKm} ÷ 6,371 = {g.orbitOverEarthRadius.toFixed(2)}), a thinner shell than the ring in the drawing.
      <br />
      &bull; <strong>The cyan arrow</strong> is the direction the gyroscopes pointed at the start, towards a distant star.{' '}
      <strong>The amber arrow</strong> is the direction a year later.
      <br />
      &bull; <strong>The angle between them</strong> is drawn about {factor.toLocaleString('en-US')} times too big so that you can see
      it. The real turn is {g.predictedDegreesPerYear.toFixed(4)} degrees a year.
      <br />
      <strong>Look at:</strong> the angle between the cyan and amber arrows. <strong>What it means:</strong> after a year of travelling
      the gyroscopes no longer point exactly where they started. The measured turn was {g.measuredMasPerYear.toLocaleString('en-US')}{' '}
      milliarcseconds a year, and general relativity predicted {g.predictedMasPerYear.toLocaleString('en-US')}.{' '}
      <strong>Why it matters:</strong> it is a measured sign that the Earth warps the spacetime around it, which is the idea the
      travelers on the sphere were a picture of.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> the turn, by the Gravity Probe B team (Stanford University
      and NASA; Everitt and 26 others, <em>Physical Review Letters</em> 106, 221101, 2011). <em>Imagined for explanation:</em> the
      drawing, the orbit and the size of the angle. It carries no guess mark.
    </figcaption>
  )
}
