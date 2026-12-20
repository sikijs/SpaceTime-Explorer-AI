import type { CSSProperties } from 'react'
import { GAP_LADDER, MIRROR_SEPARATION, lightClockAtGap, mirrorGapForTickRate } from '../physics/lightClockExperiment'
import { LookForList } from './WideBinariesExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Relativity of Time and Motion, Experiment 4, added detail (Gravity 7 standard), interface part A: the introduction's hook, our own
// "From a giant clock to a small one" drawing and one credited photograph of a real clock that ticks on light. Wording approved by the owner on
// 2026-12-07 ("all defaults"): docs/audit/relativity-of-time-and-motion/04-enrichment-draft-wording.md, sections 2 and 3.
//
// CLAUDE.md §12, the rule for this page: nothing here prints the moving clock's tick at 0.5c, the 0.866 factor or any worked 0.5c case. It is all
// about the rest clock, the size of a light clock and what real clocks tick on.
//
// Picture (downloaded 2026-12-07 and viewed): nist-ytterbium-lattice-clock.jpg, the NIST image page "Ytterbium Lattice Atomic Clock", credit
// "Burrus/NIST", created 22 August 2013, reference 13PML032. The image page states no licence; NIST's "Copyrights & Disclaimers" page (updated 2 June
// 2026) says "With the exception of material marked as copyrighted, information presented on NIST sites are considered public information and may be
// distributed or copied" and asks for "appropriate byline/photo/image credits". Resized from 2700 x 1793 to 1600 x 1062 px, no other change.
// Sources read on 2026-12-07 through a summarising fetch tool, so quotations are extracts: Einstein Online (Pössel, 2021), NIST "How do atomic
// clocks work?", NIST "Optical Clocks: The Future of Time", NIST's 2010 news release, NASA Glenn (Moon at 1.3 light-seconds, read 2026-12-06).
// Every number comes from the physics module (CLAUDE.md §9). Nothing is white (white is the learner's guess), amber or pink.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const GREEN = '#34d399' // this experiment's own clock on the drawing (not amber, pink or white, which already mean something)
const NIST_IMAGE_PAGE = 'https://www.nist.gov/image/ytterbiumlatticeatomicclockjpg'
const NIST_COPYRIGHT = 'https://www.nist.gov/copyrights-disclaimers'

// NASA Glenn: "The moon is about 1.3 light-seconds away". Used only for "more than a third of the way to the Moon" (our division).
export const MOON_LIGHT_SECONDS = 1.3
export const FRACTION_OF_WAY_TO_MOON = MIRROR_SEPARATION / MOON_LIGHT_SECONDS

const fmt = (n: number) => n.toLocaleString('en-US')

// "about 150 ticks a second", "about 150 million ticks a second", "about a billion ticks a second".
export function ticksPerSecondText(rate: number): string {
  if (rate < 1.5) return `${Math.round(rate)} tick a second`
  if (rate < 1e6) return `about ${Math.round(rate / 10) * 10} ticks a second`
  if (rate < 9.5e8) return `about ${Math.round(rate / 1e7) * 10} million ticks a second`
  return 'about a billion ticks a second'
}

// How long one tick lasts, in plain words.
export function oneTickText(seconds: number): string {
  if (seconds >= 0.995) {
    const n = parseFloat(seconds.toFixed(3))
    return `${n} ${n === 1 ? 'second' : 'seconds'}`
  }
  if (seconds >= 1e-3) return `${(seconds * 1e3).toFixed(1)} thousandths of a second`
  if (seconds >= 1e-6) return `${(seconds * 1e6).toFixed(1)} millionths of a second`
  return `${(seconds * 1e9).toFixed(1)} billionths of a second`
}

export function LightClockHook() {
  const km = Math.round((MIRROR_SEPARATION * 299_792.458) / 1000) * 1000
  const small = lightClockAtGap(GAP_LADDER[3].gapMetres, 0)
  const billion = small.ticksPerSecondAtRest > 9.5e8 ? 'about a billion' : fmt(Math.round(small.ticksPerSecondAtRest))
  return (
    <div
      data-testid="light-clock-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>A clock made of light and two mirrors</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>A clock you could watch tick.</strong> Imagine a clock whose tick is a flash of light bouncing between two mirrors. Put the mirrors{' '}
        {fmt(km)} kilometres apart, {FRACTION_OF_WAY_TO_MOON > 1 / 3 ? 'more than a third of the way to the Moon' : 'a long way out into space'}, and the flash
        needs exactly one second to go up and back: <em>tick</em>. Move the mirrors to just 15 centimetres apart and the same clock ticks {billion} times
        every second.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        Either way it is only two mirrors and a flash of light. A clock is only a steady beat and something that counts it. In the last chapter a clock that
        moved counted less time than the clocks in the lab. <strong>So what could such a machine possibly do to count less time just because it moves?</strong>{' '}
        We open one up to find out.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: our own arithmetic from the speed of light, 299,792.458 kilometres a second. As of December 2026.
      </p>
    </div>
  )
}

// ---- Our own drawing: four light clocks of different sizes on a "times ten" scale. Every number comes from the physics module. ----
const W = 640
const H = 280
const LEFT = 30
const RIGHT = 610
const LOG_MIN = -1
const LOG_MAX = 9
const AXIS_Y = 140
const x = (metres: number) => LEFT + ((Math.log10(metres) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (RIGHT - LEFT)
const nameLines = (name: string): string[] =>
  name.includes(': ') ? [name.slice(0, name.indexOf(': ') + 1), name.slice(name.indexOf(': ') + 2)] : [name]
const AXIS_LABELS: Record<number, string> = { [-1]: '0.1 m', 0: '1 m', 1: '10 m', 2: '100 m', 3: '1 km', 4: '10 km', 5: '100 km', 6: '1,000 km', 7: '10,000 km', 8: '100,000 km', 9: '1 million km' }

export function GapLadderDrawing() {
  const marks = GAP_LADDER.map((r) => {
    const c = lightClockAtGap(r.gapMetres, 0)
    return { ...r, rate: ticksPerSecondText(c.ticksPerSecondAtRest), tick: oneTickText(c.restTickSeconds) }
  })
  const label = `Four light clocks on a times-ten scale of the gap between their mirrors, from 0.1 metre to 1 million kilometres. ${marks
    .map((m) => `${m.label}: ${m.rate}, one tick is ${m.tick}`)
    .join('; ')}. The first, in green, is this experiment's clock; the others are grey.`
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg className="narrow-scroll" width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          From a giant clock to a small one: the gap between the mirrors
        </text>
        <text x={14} y={H - 8} fill={MUTED_COLOR} fontSize="10">
          each tick of the line is 10 times the one before (a &ldquo;times ten&rdquo; scale); each mark is one light clock
        </text>
        <line x1={LEFT} y1={AXIS_Y} x2={RIGHT} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
        {Object.keys(AXIS_LABELS).map((k) => {
          const t = Number(k)
          return (
            <g key={t}>
              <line x1={x(Math.pow(10, t))} y1={AXIS_Y - 4} x2={x(Math.pow(10, t))} y2={AXIS_Y + 4} stroke={MUTED_COLOR} />
              {t % 2 === 0 && (
                <text x={x(Math.pow(10, t))} y={AXIS_Y + 17} fill={MUTED_COLOR} fontSize="9" textAnchor="middle">
                  {AXIS_LABELS[t]}
                </text>
              )}
            </g>
          )
        })}
        {marks.map((m, i) => {
          const above = i % 2 === 0
          const colour = m.isThisExperiment ? GREEN : MUTED_COLOR
          const px = x(m.gapMetres)
          const anchor = px < 140 ? 'start' : px > 500 ? 'end' : 'middle'
          const tx = anchor === 'start' ? Math.max(px - 4, 14) : anchor === 'end' ? Math.min(px + 4, W - 10) : px
          const baseY = above ? 44 : 196
          const lines = nameLines(m.label)
          return (
            <g key={m.label}>
              <circle cx={px} cy={AXIS_Y} r={m.isThisExperiment ? 8 : 6} fill={colour} />
              <line x1={px} y1={AXIS_Y + (above ? -7 : 7)} x2={px} y2={above ? baseY + 42 : baseY - 12} stroke={colour} strokeWidth={1} strokeDasharray="3 3" />
              {lines.map((line, k) => (
                <text key={k} x={tx} y={baseY + k * 13} fill={colour} fontSize="11" fontWeight="bold" textAnchor={anchor}>
                  {line}
                </text>
              ))}
              <text x={tx} y={baseY + lines.length * 13 + 1} fill={TEXT_COLOR} fontSize="11" textAnchor={anchor}>
                {m.rate}
              </text>
              <text x={tx} y={baseY + lines.length * 13 + 14} fill={MUTED_COLOR} fontSize="10" textAnchor={anchor}>
                one tick: {m.tick}
              </text>
            </g>
          )
        })}
      </svg>
      <GapLadderCaption />
    </figure>
  )
}

function GapLadderCaption() {
  const small = lightClockAtGap(GAP_LADDER[3].gapMetres, 0)
  const giant = lightClockAtGap(GAP_LADDER[0].gapMetres, 0)
  const roundTrip = 2 * GAP_LADDER[3].gapMetres
  return (
    <figcaption style={captionStyle}>
      <strong>How to read this drawing.</strong> It shows four light clocks of different sizes. Each is two mirrors with a flash of light going up and back down between
      them.
      <br />
      &bull; <strong>Where a mark sits</strong> on the line is the <strong>gap between that clock&rsquo;s mirrors</strong>. The line is a &ldquo;times ten&rdquo; scale: each step to the right is ten
      times bigger than the one before, so one line can hold a clock 15 centimetres across and one 150,000 kilometres across.
      <br />
      &bull; <strong>The green mark</strong> is the clock this experiment uses. <strong>The grey marks</strong> are smaller clocks.
      <br />
      &bull; <strong>Under each name</strong> is how many times a second that clock ticks, and how long one tick lasts. A tick is one trip up and back. A &ldquo;billionth of a second&rdquo; is called a
      nanosecond.
      <br />
      <strong>A worked moment.</strong> The 15 centimetre clock: the flash goes up 15 centimetres and down 15 centimetres, {roundTrip.toFixed(1)} metres in all. Light goes {fmt(299_792_458)} metres
      every second. So one tick takes {roundTrip.toFixed(1)} &divide; {fmt(299_792_458)} &asymp; 0.000000001 second, a billionth of a second, and in one second there are about a billion such ticks.
      <br />
      <strong>What to look for:</strong>
      <LookForList
        items={[
          {
            look: 'the green mark and the 15 centimetre mark',
            means: `the green clock ticks ${giant.ticksPerSecondAtRest.toFixed(0)} time a second; the small one ticks about a billion times a second, a billion times faster.`,
            matters: 'the size of the clock only sets how fast it ticks. This experiment uses the giant one because one tick is slow enough to follow.',
          },
          {
            look: 'the tick rates as the marks move left',
            means: `every time the gap is cut to a thousandth, the ticking gets a thousand times faster: about ${Math.round(lightClockAtGap(1_000_000, 0).ticksPerSecondAtRest / 10) * 10} a second at 1,000 km, then about ${Math.round(lightClockAtGap(1, 0).ticksPerSecondAtRest / 1e7) * 10} million at 1 metre.`,
            matters: `a tick is a distance divided by a speed, so a shorter distance means a shorter tick (about ${(small.restTickSeconds * 1e9).toFixed(1)} billionths of a second at 15 cm).`,
          },
        ]}
      />
      <strong>Where the real picture comes from.</strong> The 150,000 km and 15 centimetre figures are Einstein Online&rsquo;s examples
      (<ExternalLink href="https://www.einstein-online.info/en/spotlight/light-clocks-time-dilation/">Markus Pössel, 2021</ExternalLink>). The 1,000 km and 1 metre clocks and every tick rate are{' '}
      <em>calculated here</em> from the speed of light. Clocks this exact do not exist: they are <em>imagined</em> ideal clocks. Nothing here was measured.
    </figcaption>
  )
}

// The new "Is there a real clock like this?" paragraph, with the NIST photograph.
export function RealClockSection() {
  const optical = 1e15 // "over a million billion times per second", NIST's 2010 release
  const gapMm = mirrorGapForTickRate(optical) * 1000
  return (
    <>
      <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
        <strong>Is there a real clock like this?</strong> Real clocks do not bounce light between mirrors 150,000 km apart. But the best clocks in the world do count light. NIST says a
        clock is &ldquo;a marriage of two components: a mechanism that oscillates, or ticks with a steady beat, and a device that counts those beats&rdquo;, and in an atomic clock,
        &ldquo;what ticks &hellip; are the light waves used to energize atoms&rdquo;. A NIST clock built in 2010 counted a vibration of &ldquo;over a million billion times per second&rdquo;. At that
        rate one tick lasts about a millionth of a billionth of a second. A mirror light clock with that tick would need mirrors only about {gapMm.toFixed(5)} millimetres apart (our own sum: light
        goes about 0.3 millionths of a metre in that time, and the flash must go up and down, so each trip is half of that). It is not the same machine, but it is the same idea: a steady beat
        and something to count it.
      </p>
      <NistClockFigure />
    </>
  )
}

export function NistClockFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-light-clock/nist-ytterbium-lattice-clock.jpg`}
        alt="A crowded laboratory bench holding a real atomic clock: metal vacuum chambers with gold-coloured flanges, blue mounts, mirrors and lenses on posts, bundles of red, black and white cables, and a thin yellow optical fibre running across the lower middle."
        width={1600}
        height={1062}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A real clock whose ticks are the swings of light.</strong>{' '}
        <em>
          Credit: Burrus/NIST, 22 August 2013, from <ExternalLink href={NIST_IMAGE_PAGE}>NIST&rsquo;s image page</ExternalLink>. NIST says information on its sites is public information
          unless marked as copyrighted and asks for a credit (<ExternalLink href={NIST_COPYRIGHT}>NIST: Copyrights &amp; Disclaimers</ExternalLink>). A resized copy (1600 pixels wide), with no other change.
        </em>
        <br />
        This is NIST&rsquo;s ytterbium lattice atomic clock. NIST describes it this way: ytterbium atoms are generated in an oven and sent to a vacuum chamber in the centre of the photo to be
        manipulated and probed by lasers, and laser light is transported to the clock by five fibres (such as the yellow fibre in the lower centre).
        <br />
        &bull; <strong>Why it is here:</strong> it is a real clock that counts light. It is <strong>not</strong> a mirror light clock.
        <br />
        <strong>Where the real picture comes from.</strong> A <em>photograph</em> taken by NIST. The sum about 0.00015 millimetres above is our own; nothing in the photograph was calculated or imagined.
      </figcaption>
    </figure>
  )
}
