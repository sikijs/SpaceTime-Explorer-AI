import type { CSSProperties } from 'react'
import { CESIUM_HZ, QUARTZ_HZ, ticksFromVibrations, vibrationsCounted } from '../physics/clockExperiment'
import { LookForList } from './WideBinariesExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Relativity of Time and Motion, Experiment 1, added detail (Gravity 7 standard), interface part A: the introduction's hook, three
// credited pictures and the "From shakes to ticks" drawing. Wording approved by the owner on 2026-12-06:
// docs/audit/relativity-of-time-and-motion/01-enrichment-draft-wording.md (sections 2 and 3).
//
// Pictures, downloaded 2026-12-06 and viewed:
//  - quartz-crystal-tuning-fork.jpg: two photographs of a quartz tuning-fork crystal out of its case, on a metal base with a pin. Wikimedia
//    Commons, "Chribbe76", the page states "I, the copyright holder of this work, release this work into the public domain". 640 x 759 px, unchanged.
//  - huygens-clock.png: Huygens's pendulum clock drawing (Horologium Oscillatorium, 1673), a pendulum with a round bob on the right, gears and
//    lettered parts. Wikimedia Commons, public domain. 818 x 1417 px, unchanged.
//  - nist-f2.jpg: two physicists in protective glasses beside the NIST-F2 apparatus (NIST reference 14PML013, 3 April 2014). Credit "NIST". The
//    image page states no licence of its own; NIST's copyright page says its content "may be distributed or copied" and asks for credit. 1200 x 857 px, unchanged.
// Nothing here gives the answer to the prediction, and nothing is white (white means the learner's guess; CLAUDE.md §12, §14).
// Every number in the drawing comes from the physics module (CLAUDE.md §9).

const BASE = import.meta.env.BASE_URL
const EVENT_COLOR = '#f59e0b' // amber: the real result, here the tick
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const imageStyle: CSSProperties = { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }
const figureStyle: CSSProperties = { margin: '1rem 0', padding: 0 }

const COMMONS_CRYSTAL = 'https://commons.wikimedia.org/wiki/File:Inside_QuartzCrystal-Tuningfork.jpg'
const COMMONS_HUYGENS = 'https://commons.wikimedia.org/wiki/File:Huygens_clock.png'
const NIST_F2_PAGE = 'https://www.nist.gov/image/f2atomicclockjpg'
const NIST_COPYRIGHTS = 'https://www.nist.gov/oism/copyrights'

export function ClockHook() {
  // Styled like the Cosmology 1 opening hook (HubblesLawExperiment.tsx): a boxed callout with a title and a source line.
  const p = { margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 } as const
  return (
    <div
      data-testid="clock-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>A shaking crystal and a counted atom</p>
      <p style={p}>
        <strong>Look at your wrist.</strong> Inside a quartz watch is a sliver of crystal shaking {QUARTZ_HZ.toLocaleString('en-US')} times
        every second, and a tiny circuit counts every shake. Now picture a laboratory where a machine counts the shakes of cesium atoms. It
        counts {CESIUM_HZ.toLocaleString('en-US')} of them and says: <em>that was one second</em>.
      </p>
      <p style={p}>
        Two very different machines, doing one simple thing: <strong>counting</strong>. In this first chapter you will find out what that
        counting really gives us, and why it is the secret behind every clock ever made.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: NIST&rsquo;s &ldquo;Timekeeping and clocks FAQs&rdquo; and &ldquo;SI Units &ndash; Time&rdquo; pages. As of December 2026.
      </p>
    </div>
  )
}

export function HuygensFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/relativity-clock/huygens-clock.png`}
        alt="An old engraving of a pendulum clock's inner workings seen from the side: a long rod with a round weight on the right end, a toothed wheel and several gears, and parts marked with letters."
        width={818}
        height={1417}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 300px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A pendulum clock, drawn by its maker.</strong>{' '}
        <em>
          Credit: Christiaan Huygens, <em>Horologium Oscillatorium</em> (1673), via{' '}
          <ExternalLink href={COMMONS_HUYGENS}>Wikimedia Commons</ExternalLink> (public domain). The image is unchanged.
        </em>
        <br />
        This is how Christiaan Huygens drew the inside of one of his pendulum clocks. <strong>The long rod with the round weight</strong> on
        the right is the pendulum. It swings back and forth, and each swing is one repeat. <strong>The toothed wheels</strong> are the
        counter: they let the hands move on a little with every swing.
        <br />
        &bull; <strong>Why it is here:</strong> a pendulum is the oldest regular repeat on this page. NIST dates Huygens&rsquo;s first pendulum
        timepiece to 1657.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn</em> by Huygens for his book. It is not a photograph, and nothing here was
        measured or calculated by us.
      </figcaption>
    </figure>
  )
}

export function QuartzCrystalFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/relativity-clock/quartz-crystal-tuning-fork.jpg`}
        alt="Two close-up photographs of the same tiny quartz crystal shaped like a two-pronged tuning fork, held on a small metal base with a thin pin, against a blurred background."
        width={640}
        height={759}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 300px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The crystal inside a quartz watch.</strong>{' '}
        <em>
          Credit: Chribbe76, via <ExternalLink href={COMMONS_CRYSTAL}>Wikimedia Commons</ExternalLink> (public domain). The image is unchanged.
        </em>
        <br />A quartz crystal taken out of its case. It is cut in the shape of a tiny tuning fork, and two photographs of it are shown
        here. Electricity makes the two prongs shake. Most watch crystals shake {QUARTZ_HZ.toLocaleString('en-US')} times a second.
        <br />
        &bull; <strong>Why it is here:</strong> this is the thing that repeats inside a quartz watch. A tiny circuit counts its shakes.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Photographed</em> by a Wikimedia contributor. The {QUARTZ_HZ.toLocaleString('en-US')} shakes a
        second is the figure NIST gives for watch crystals; nothing here was measured or calculated by us.
      </figcaption>
    </figure>
  )
}

export function NistF2Figure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/relativity-clock/nist-f2.jpg`}
        alt="Two physicists in tinted protective glasses lean in toward a tall metal apparatus covered in tubes, cables and optical parts. One points at part of it."
        width={1200}
        height={857}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>An atomic clock, up close.</strong>{' '}
        <em>
          Credit: NIST, via <ExternalLink href={NIST_F2_PAGE}>NIST</ExternalLink> (photo dated 3 April 2014). NIST states that its content{' '}
          <ExternalLink href={NIST_COPYRIGHTS}>may be distributed or copied</ExternalLink> and asks for credit. The image is unchanged.
        </em>
        <br />
        Two NIST physicists beside NIST-F2, a cesium &ldquo;fountain&rdquo; clock. It counts the vibrations of cesium atoms. The tall tube
        and the tangle of cables, lasers and optical parts are what it takes to count them well.
        <br />
        &bull; <strong>Why it is here:</strong> this is the kind of machine that counts the 9,192,631,770 vibrations that define one second.
        NIST says NIST-F2 would neither gain nor lose one second in about 300 million years. It is no longer in service.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Photographed</em> by NIST. Nothing here was calculated or imagined by us.
      </figcaption>
    </figure>
  )
}

// ---- Our own drawing: from shakes to ticks. Every number comes from the physics module. ----
const W = 640
const H = 262
const BOX = { y: [58, 164], h: 68, left: [16, 190], middle: [228, 170], right: [432, 196] } as const
const fmt = (n: number) => n.toLocaleString('en-US')

function Row({ y, title, shakes, shakesLabel, perTick, sumLine }: { y: number; title: string; shakes: number; shakesLabel: string; perTick: number; sumLine: string }) {
  const [lx, lw] = BOX.left
  const [mx, mw] = BOX.middle
  const [rx, rw] = BOX.right
  const mid = y + BOX.h / 2
  return (
    <g>
      <text x={lx} y={y - 8} fill={TEXT_COLOR} fontSize="12" fontWeight="bold">
        {title}
      </text>
      {/* the repeat: a wavy line for the shakes, with its count underneath */}
      <rect x={lx} y={y} width={lw} height={BOX.h} rx={8} fill="none" stroke={MUTED_COLOR} strokeWidth={1.5} />
      <path d={`M ${lx + 18} ${y + 22} q 9 -18 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0 t 18 0`} fill="none" stroke={MUTED_COLOR} strokeWidth={2} />
      <text x={lx + 12} y={y + 43} fill={TEXT_COLOR} fontSize="11">
        {fmt(shakes)} {shakesLabel}
      </text>
      <text x={lx + 12} y={y + 58} fill={TEXT_COLOR} fontSize="11">
        in 1 second
      </text>
      <line x1={lx + lw + 4} y1={mid} x2={mx - 4} y2={mid} stroke={MUTED_COLOR} strokeWidth={2} markerEnd="url(#clk-arrow)" />
      {/* the counter */}
      <rect x={mx} y={y} width={mw} height={BOX.h} rx={8} fill="none" stroke={MUTED_COLOR} strokeWidth={1.5} />
      <text x={mx + 10} y={y + 20} fill={TEXT_COLOR} fontSize="11" fontWeight="bold">
        counter
      </text>
      <text x={mx + 10} y={y + 37} fill={TEXT_COLOR} fontSize="10">
        one tick for every
      </text>
      <text x={mx + 10} y={y + 51} fill={TEXT_COLOR} fontSize="10">
        {fmt(perTick)} {shakesLabel}
      </text>
      <line x1={mx + mw + 4} y1={mid} x2={rx - 4} y2={mid} stroke={MUTED_COLOR} strokeWidth={2} markerEnd="url(#clk-arrow)" />
      {/* the tick */}
      <rect x={rx} y={y} width={rw} height={BOX.h} rx={8} fill="none" stroke={EVENT_COLOR} strokeWidth={2.5} />
      <text x={rx + 12} y={y + 22} fill={EVENT_COLOR} fontSize="13" fontWeight="bold">
        1 tick = 1 second
      </text>
      <text x={rx + 12} y={y + 42} fill={TEXT_COLOR} fontSize="10">
        {sumLine}
      </text>
    </g>
  )
}

export function ShakesToTicksDrawing() {
  const quartz = vibrationsCounted(QUARTZ_HZ, 1)
  const cesium = vibrationsCounted(CESIUM_HZ, 1)
  const quartzTicks = ticksFromVibrations(quartz, QUARTZ_HZ)
  const cesiumTicks = ticksFromVibrations(cesium, CESIUM_HZ)
  const label = `From shakes to ticks. Top row, a quartz watch: a crystal shakes ${fmt(quartz)} times in one second, a counter lets one tick through for every ${fmt(QUARTZ_HZ)} shakes, and that is one tick, one second. Bottom row, a cesium atomic clock: cesium atoms make ${fmt(cesium)} vibrations in one second, a counter lets one tick through for every ${fmt(CESIUM_HZ)} vibrations, and that is one tick, one second.`
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <defs>
          <marker id="clk-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 z" fill={MUTED_COLOR} />
          </marker>
        </defs>
        <text x={20} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          From shakes to ticks
        </text>
        <Row y={BOX.y[0]} title="A quartz watch" shakes={quartz} shakesLabel="shakes" perTick={QUARTZ_HZ} sumLine={`${fmt(quartz)} ÷ ${fmt(QUARTZ_HZ)} = ${quartzTicks}`} />
        <Row y={BOX.y[1]} title="A cesium atomic clock" shakes={cesium} shakesLabel="vibrations" perTick={CESIUM_HZ} sumLine={`${fmt(cesium)} ÷ ${fmt(CESIUM_HZ)} = ${cesiumTicks}`} />
      </svg>
      <figcaption style={{ ...captionStyle, fontSize: '0.8125rem' }}>
        <strong>How to read this drawing.</strong> It shows what a clock does, step by step, in two kinds of clock. Read each row from left to
        right.
        <br />
        &bull; <strong>Left box, with the wavy line:</strong> the thing that repeats. In a watch it is a crystal; in an atomic clock it is
        cesium atoms. Each shake or vibration is one <em>repeat</em>. The number is how many it makes in one second.
        <br />
        &bull; <strong>Middle box, the counter:</strong> it does not know the time. It only counts the repeats, and lets one tick through for
        every set number of them.
        <br />
        &bull; <strong>Right box, in amber:</strong> one <em>tick</em>, which is one second on the clock. Amber means a real result, as on the
        strip further down the page. The line under it is the sum: how many repeats, divided by how many make a tick.
        <br />
        &bull; <strong>Hertz (Hz)</strong> means &ldquo;per second&rdquo;. {fmt(QUARTZ_HZ)} Hz is {fmt(QUARTZ_HZ)} shakes every second.
        <br />
        <strong>A worked moment.</strong> In the top row the crystal shakes {fmt(QUARTZ_HZ)} times. The counter lets one tick through for
        every {fmt(QUARTZ_HZ)} shakes, so {fmt(QUARTZ_HZ)} &divide; {fmt(QUARTZ_HZ)} = {quartzTicks} tick. In the bottom row the cesium
        atoms make {fmt(CESIUM_HZ)} vibrations, and {fmt(CESIUM_HZ)} &divide; {fmt(CESIUM_HZ)} = {cesiumTicks} tick.
        <br />
        <strong>What to look for:</strong>
        <LookForList
          items={[
            {
              look: 'the two rows, from the left box to the amber box',
              means: `the watch counts ${fmt(QUARTZ_HZ)} shakes and the atomic clock counts ${fmt(CESIUM_HZ)} vibrations, yet each row ends in the same thing: one tick, one second.`,
              matters: 'a clock is not defined by what it counts, but by the fact that it counts something that repeats regularly.',
            },
            {
              look: 'the number inside the middle box in each row',
              means: `it is how many repeats make one tick: ${fmt(QUARTZ_HZ)} for the watch, ${fmt(CESIUM_HZ)} for the atomic clock.`,
              matters: 'that number is a choice made so that one tick equals one second. It is a rule for the counter, and not a feature of nature.',
            },
          ]}
        />
        <strong>Where the real picture comes from.</strong> The {fmt(QUARTZ_HZ)} comes from NIST&rsquo;s page on watch crystals. The{' '}
        {fmt(CESIUM_HZ)} is the official definition of the second (NIST). The boxes, arrows and wavy lines are our own drawing; the sums are{' '}
        <em>calculated here</em>. Nothing in it was measured by us or imagined.
      </figcaption>
    </figure>
  )
}
