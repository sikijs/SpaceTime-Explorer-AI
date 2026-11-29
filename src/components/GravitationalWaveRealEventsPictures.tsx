import type { CSSProperties } from 'react'
import { REAL_EVENT_PRESETS, realSignalFacts } from '../physics/gravitationalWaveRealEventsExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { ExternalLink } from './TidalEffectExperiment'

// Gravitational Waves, Experiment 4: the pictures added in the added-detail pass (docs/audit/gravitational-waves/04-enrichment-draft-wording.md,
// wording approved by the owner on 2026-11-29). White is the learner's guess and nothing else (CLAUDE.md §14), so nothing here is white.
// The ESO artwork sits in the introduction and says nothing about a signal; it was viewed before its caption was written, and the caption
// differs from the approved draft because the picture is not two separate balls: it shows one bright burst with curved bands (see the
// comment on NeutronStarFigure). The drawing is in the tutor's explanation, after the run (§12), and every number comes from the physics
// module (§9). LIGO's GW170817 spectrogram was viewed and not used: it is a 300 × 123 pixel thumbnail with no axis labels.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const BACK = '#0b1020'
const TOY = '#a78bfa' // violet: this page's toy model
const REAL = '#22d3ee' // cyan: the real signals
const halo = { stroke: BACK, strokeWidth: 4, paintOrder: 'stroke' } as const

// Viewed 2026-11-29: a very bright white burst at the centre of a dark blue star field, with rings of paler blue around it and long curved blue
// bands sweeping across the picture. ESO's own description of the file reads "two tiny but very dense neutron stars at the point at which they
// merge and explode as a kilonova". Two separate stars are not drawn.
export function NeutronStarFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/gw-events/eso1733a.jpg`}
        alt="An artist's picture of two neutron stars at the moment they merge and explode. A very bright white burst fills the centre of a dark blue star field. Paler blue rings surround it, and long curved blue bands sweep outward across the picture."
        width={1280}
        height={843}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 700px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A merger and its explosion, as an artist imagines it.</strong>{' '}
        <em>
          Credit: ESO/L. Calçada/M. Kornmesser. Source:{' '}
          <ExternalLink href="https://www.eso.org/public/news/eso1733/">ESO press release eso1733</ExternalLink>. ESO&rsquo;s images are licensed under a{' '}
          <ExternalLink href="https://www.eso.org/public/copyright/">Creative Commons Attribution 4.0 International License</ExternalLink> (CC BY 4.0). Shown at a smaller size, with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> It is an artist&rsquo;s drawing, not a photograph, and nobody has seen a merger like this up close. ESO describes the file as two tiny but very dense neutron stars &ldquo;at the point at which they merge and explode as a kilonova&rdquo;. (A kilonova is the glow of hot, radioactive debris thrown out when two neutron stars merge; it is in the words box below.) The two stars are not drawn separately: at this moment they have become one bright burst.
        <br />
        <strong>Look at:</strong> the bright white burst at the centre. <strong>What it means:</strong> the moment the two neutron stars merge, with the explosion that follows. <strong>Why it matters:</strong> this is how a pair like the one behind GW170817 ends, and it is the kind of event whose numbers you meet below.
        <br />
        <strong>Look at:</strong> the long curved blue bands sweeping outward. <strong>What it means:</strong> they look to us like ripples spreading from the burst, which is how an artist might draw the idea; ESO&rsquo;s description does not say what they are, so this is our reading, not ESO&rsquo;s. <strong>Why it matters:</strong> spreading ripples are the idea behind this page&rsquo;s detector arms, which respond to a wave that has travelled out from its source.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> an artist&rsquo;s picture, credited to ESO. It is not a measurement and it carries no guess mark.
      </figcaption>
    </figure>
  )
}

// The tutor's drawing (point 9): how many times longer or fuller the neutron-star signal is than the black-hole one, in this page's toy
// model and in the real signals. Three bars on one scale.
export function DurationDrawing() {
  const f = realSignalFacts()
  const bars = [
    { label: "This page's toy model", detail: `run time ${REAL_EVENT_PRESETS[0].toyMass} ÷ ${REAL_EVENT_PRESETS[1].toyMass}`, value: f.toyRunTimeRatio, color: TOY },
    { label: 'The real signals: cycles', detail: `${f.gw170817.cycles.toLocaleString('en-US')} ÷ ${f.gw150914.cycles} cycles`, value: f.cycleRatio, color: REAL },
    { label: 'The real signals: length', detail: `${f.gw170817.seconds} s ÷ ${f.gw150914.seconds} s (rough)`, value: f.durationRatio, color: REAL },
  ]
  const left = 40
  const width = 420
  const max = Math.max(...bars.map((b) => b.value))
  const top = 66
  const step = 78
  return (
    <svg
      viewBox="0 0 640 330"
      role="img"
      aria-label={`A drawing with three bars on one scale, answering how many times longer or fuller the neutron-star signal is than the black-hole signal. This page's toy model: ${f.toyRunTimeRatio.toFixed(1)} times. The real signals: ${f.cycleRatio.toFixed(0)} times as many cycles and about ${f.durationRatio.toFixed(0)} times as long. The real bars are much longer than the toy bar, but all three go the same way.`}
      style={{ ...svgStyle, maxWidth: '640px' }}
    >
      <rect x={0} y={0} width={640} height={330} fill={BACK} rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        How many times longer was the neutron-star chirp?
      </text>
      <text x={16} y={44} fontSize="12" fill={MUTED_COLOR}>
        One scale for all three bars. Violet is this page&rsquo;s model; cyan is the real signals.
      </text>
      {bars.map((b, i) => {
        const y = top + i * step
        const w = (b.value / max) * width
        return (
          <g key={b.label}>
            <text x={left} y={y} fontSize="13" fontWeight="bold" fill={b.color} {...halo}>
              {b.label}
            </text>
            <rect x={left} y={y + 8} width={w} height={26} fill={b.color} rx={3} />
            <text x={left + w + 10} y={y + 27} fontSize="14" fontWeight="bold" fill={TEXT_COLOR} {...halo}>
              {b.value.toFixed(b.value < 100 ? 1 : 0)} times
            </text>
            <text x={left} y={y + 52} fontSize="12" fill={MUTED_COLOR}>
              {b.detail}
            </text>
          </g>
        )
      })}
      <line x1={left - 8} y1={top - 18} x2={left - 8} y2={top + 2 * step + 44} stroke={MUTED_COLOR} strokeWidth={1} />
      <text x={16} y={316} fontSize="12" fill={MUTED_COLOR}>
        Not to scale in time: each bar is a ratio, not a length of time.
      </text>
    </svg>
  )
}

export function DurationCaption() {
  const f = realSignalFacts()
  return (
    <div style={captionStyle}>
      <strong>How to read this drawing.</strong> Each bar answers one question: how many times longer, or fuller, is the neutron-star event&rsquo;s signal than the black-hole event&rsquo;s? The violet bar comes from this page&rsquo;s own rule. The two cyan bars come from the papers and LIGO Lab.
      <br />
      &bull; <strong>Violet, &ldquo;This page&rsquo;s toy model&rdquo;:</strong> the neutron-star run is {f.toyRunTimeRatio.toFixed(1)} times as long as the black-hole run, because its made-up mass is {f.toyMassRatio.toFixed(1)} times smaller ({REAL_EVENT_PRESETS[0].toyMass} ÷ {REAL_EVENT_PRESETS[1].toyMass}).
      <br />
      &bull; <strong>Cyan, &ldquo;cycles&rdquo;:</strong> a cycle is one full swing of the signal. GW150914&rsquo;s chirp held about {f.gw150914.cycles} cycles; GW170817&rsquo;s held about {f.gw170817.cycles.toLocaleString('en-US')} in the range the paper analysed. {f.gw170817.cycles.toLocaleString('en-US')} ÷ {f.gw150914.cycles} = {f.cycleRatio.toFixed(0)}.
      <br />
      &bull; <strong>Cyan, &ldquo;length&rdquo;:</strong> GW150914&rsquo;s signal lasted about {f.gw150914.seconds} seconds and GW170817&rsquo;s stayed in LIGO&rsquo;s sensitive band for about {f.gw170817.seconds} seconds. {f.gw170817.seconds} ÷ {f.gw150914.seconds} = {f.durationRatio.toFixed(0)}. This one is rough: GW170817 was counted from {f.gw170817.startHz} hertz and GW150914 from 35 hertz.
      <br />
      <strong>Look at:</strong> the violet bar next to the two cyan bars. <strong>What it means:</strong> all three say that the neutron-star signal is the longer one, and the real ones say it is far longer. <strong>Why it matters:</strong> this page&rsquo;s rule gets the direction right and the size wrong, which is what a stand-in is for.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> the {f.gw150914.seconds} seconds and {f.gw150914.cycles} cycles (the GW150914 paper) and the {f.gw170817.seconds} seconds and {f.gw170817.cycles.toLocaleString('en-US')} cycles (the GW170817 paper and LIGO Lab), by LIGO and Virgo. <em>Calculated here:</em> the three ratios. <em>Imagined for the question:</em> the two toy masses, {REAL_EVENT_PRESETS[0].toyMass} and {REAL_EVENT_PRESETS[1].toyMass}. It carries no guess mark.
    </div>
  )
}
