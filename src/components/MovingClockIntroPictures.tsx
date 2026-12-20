import type { CSSProperties } from 'react'
import { C_KM_PER_SECOND, speedLadder } from '../physics/movingClockExperiment'
import { LookForList } from './WideBinariesExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Relativity of Time and Motion, Experiment 3, added detail (Gravity 7 standard), interface part A: the introduction's hook, one credited
// picture and our own "How fast is fast?" ladder of speeds. Wording approved by the owner on 2026-12-06 ("all defaults"):
// docs/audit/relativity-of-time-and-motion/03-enrichment-draft-wording.md, sections 2 and 3.
//
// CLAUDE.md §12, the rule for this chapter: before Part 1 nothing here says or shows that a moving clock runs slow or that the two clocks
// disagree. Everything is about speed and scale only. Real clock tests come after the tutor (part B).
//
// Picture (downloaded 2026-12-06 and viewed): parker-solar-probe-concept.jpg, "Parker_Solar_Probe.jpg" on Wikimedia Commons, credit
// "NASA/Johns Hopkins APL/Steve Gribben", the Commons page says "in the public domain in the United States because it was solely created by
// NASA" and quotes NASA's policy "NASA material is not protected by copyright unless noted". An artist's concept, not a photograph: the
// spacecraft with its dark heat shield in front of the orange Sun. Resized copy, 1600 x 1107 px, no other change.
// Every number comes from the physics module (CLAUDE.md §9). Nothing is white (white is the learner's guess), amber or pink.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const COMMONS_PARKER = 'https://commons.wikimedia.org/wiki/File:Parker_Solar_Probe.jpg'
const GREEN = '#34d399' // the experiment's own Part 1 speed on the ladder (not amber, pink or white, which already mean something)

const fmt = (n: number) => n.toLocaleString('en-US')
// Three significant figures: 19161 becomes 19,200 and 558,830 becomes 559,000.
export function sig3(n: number): string {
  const digits = Math.floor(Math.log10(n)) + 1
  const pow = Math.pow(10, digits - 3)
  return fmt(Math.round(n / pow) * pow)
}
const million = (n: number) => `${Math.round(n / 1e6)} million`

export function MovingClockHook() {
  const parker = speedLadder().find((r) => r.id === 'parker')!
  const halfC = 0.5 * C_KM_PER_SECOND
  return (
    <div
      data-testid="moving-clock-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>Faster than anything we have built</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>{fmt(parker.milesPerHour)} miles an hour.</strong> That is how fast NASA&rsquo;s Parker Solar Probe was moving on 24 December
        2024, &ldquo;faster than any human-made object has ever moved&rdquo;, NASA says. In kilometres, about {Math.round(parker.kmPerSecond)} every
        second. Now look at the speed this experiment uses: half the speed of light, about {fmt(Math.round(halfC / 1000) * 1000)} kilometres every
        second. That is about {Math.round(parker.timesSlowerThanHalfC / 10) * 10} times faster than the fastest spacecraft ever built.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        It is far beyond anything we can build, so we will imagine it. Send an ordinary clock off at that speed, leave an identical one behind,
        and then read both. <strong>Will they still show the same time?</strong> In the last chapter, two clocks that stood still did.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: NASA&rsquo;s announcement of the Parker Solar Probe&rsquo;s record speed on 24 December 2024, and our own arithmetic from the speed of light. As of December 2026.
      </p>
    </div>
  )
}

export function ParkerFigure() {
  const parker = speedLadder().find((r) => r.id === 'parker')!
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-moving-clock/parker-solar-probe-concept.jpg`}
        alt="An artist's picture of a spacecraft with a dark, flat heat shield on the front, seen from the side and slightly from behind, in front of the glowing orange Sun, with a long thin boom pointing back toward the lower left."
        width={1600}
        height={1107}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The fastest spacecraft ever built, as an artist imagines it.</strong>{' '}
        <em>
          Credit: NASA/Johns Hopkins APL/Steve Gribben, via <ExternalLink href={COMMONS_PARKER}>Wikimedia Commons</ExternalLink> (NASA material is not
          protected by copyright unless noted). A resized copy (1600 pixels wide), with no other change.
        </em>
        <br />
        An artist&rsquo;s picture of NASA&rsquo;s Parker Solar Probe approaching the Sun. <strong>It is a drawing, not a photograph.</strong> On 24 December
        2024 the real probe moved at {fmt(parker.milesPerHour)} miles an hour, which NASA says is faster than any human-made object has ever moved.
        <br />
        &bull; <strong>Why it is here:</strong> it is the fastest real thing on the ladder of speeds below.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Drawn</em> by an artist for NASA and the Johns Hopkins Applied Physics Laboratory. Nothing in it
        was measured or calculated by us.
      </figcaption>
    </figure>
  )
}

// ---- Our own drawing: a ladder of speeds on a "times ten" scale. Every number comes from the physics module. ----
const W = 640
const H = 292
const LEFT = 30
const RIGHT = 610
const LOG_MIN = -3
const LOG_MAX = 6
const AXIS_Y = 146
// A long name is split after its colon so that neighbouring labels do not run into each other.
const nameLines = (name: string): string[] =>
  name.includes(': ')
    ? [name.slice(0, name.indexOf(': ') + 1), name.slice(name.indexOf(': ') + 2)]
    : name.includes(' (')
      ? [name.slice(0, name.indexOf(' (')), name.slice(name.indexOf(' (') + 1)]
      : [name]
const x = (kmPerSecond: number) => LEFT + ((Math.log10(kmPerSecond) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (RIGHT - LEFT)

export function SpeedLadderDrawing() {
  const rungs = speedLadder()
  const halfC = 0.5 * C_KM_PER_SECOND
  const marks = [
    ...rungs.map((r) => ({
      id: r.id as string,
      name: r.label,
      v: r.kmPerSecond,
      speedText: `${r.kmPerSecond < 0.01 ? r.kmPerSecond.toFixed(4) : r.kmPerSecond < 1 ? r.kmPerSecond.toFixed(2) : r.kmPerSecond < 100 ? r.kmPerSecond.toFixed(1) : Math.round(r.kmPerSecond)} km/s`,
      ratioText: r.timesSlowerThanHalfC >= 1e6 ? `${million(r.timesSlowerThanHalfC)} times slower` : `${sig3(r.timesSlowerThanHalfC)} times slower`,
      real: true,
    })),
    {
      id: 'experiment',
      name: "This experiment's Part 1 speed: half the speed of light",
      v: halfC,
      speedText: `about ${fmt(Math.round(halfC / 1000) * 1000)} km/s`,
      ratioText: '',
      real: false,
    },
  ]
  const label = `A ladder of speeds on a times-ten scale from 0.001 to 1,000,000 kilometres a second. Grey marks, slowest first: ${marks
    .filter((m) => m.real)
    .map((m) => `${m.name}, ${m.speedText}, ${m.ratioText} than half the speed of light`)
    .join('; ')}. A green mark at the far right: ${marks[marks.length - 1].name}, ${marks[marks.length - 1].speedText}.`
  const ticks = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6]
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          How fast is fast? Speed in kilometres every second
        </text>
        <text x={14} y={H - 8} fill={MUTED_COLOR} fontSize="10">
          each tick is 10 times the one before (a &ldquo;times ten&rdquo; scale)
        </text>
        <line x1={LEFT} y1={AXIS_Y} x2={RIGHT} y2={AXIS_Y} stroke={MUTED_COLOR} strokeWidth={2} />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x(Math.pow(10, t))} y1={AXIS_Y - 4} x2={x(Math.pow(10, t))} y2={AXIS_Y + 4} stroke={MUTED_COLOR} />
            <text x={x(Math.pow(10, t))} y={AXIS_Y + 17} fill={MUTED_COLOR} fontSize="9" textAnchor="middle">
              {fmt(Math.pow(10, t))}
            </text>
          </g>
        ))}
        {marks.map((m, i) => {
          const above = i % 2 === 0
          const colour = m.real ? MUTED_COLOR : GREEN
          const px = x(m.v)
          const anchor = px < 120 ? 'start' : px > 520 ? 'end' : 'middle'
          const tx = anchor === 'start' ? Math.max(px - 4, 14) : anchor === 'end' ? Math.min(px + 4, W - 10) : px
          const baseY = above ? 44 : 188
          return (
            <g key={m.id}>
              <circle cx={px} cy={AXIS_Y} r={m.real ? 6 : 8} fill={colour} />
              <line x1={px} y1={AXIS_Y + (above ? -7 : 7)} x2={px} y2={above ? baseY + 40 : baseY - 12} stroke={colour} strokeWidth={1} strokeDasharray="3 3" />
              {nameLines(m.name).map((line, k) => (
                <text key={k} x={tx} y={baseY + k * 13} fill={colour} fontSize="11" fontWeight="bold" textAnchor={anchor}>
                  {line}
                </text>
              ))}
              <text x={tx} y={baseY + nameLines(m.name).length * 13 + 1} fill={TEXT_COLOR} fontSize="11" textAnchor={anchor}>
                {m.speedText}
              </text>
              {m.ratioText && (
                <text x={tx} y={baseY + nameLines(m.name).length * 13 + 14} fill={MUTED_COLOR} fontSize="10" textAnchor={anchor}>
                  {m.ratioText}
                </text>
              )}
            </g>
          )
        })}
      </svg>
      <figcaption style={captionStyle}>
        <strong>How to read this drawing.</strong> It shows five speeds on one line, from the slowest on the left to the fastest on the right.
        <br />
        &bull; <strong>Each step to the right is ten times bigger than the one before.</strong> That is how one line can hold both a slow walk and half the speed
        of light.
        <br />
        &bull; <strong>Grey marks</strong> are real things: brisk walking, a large airliner, the space station and the Parker Solar Probe&rsquo;s record pass.
        <br />
        &bull; <strong>The green mark</strong> is the speed this experiment uses in Part 1: half the speed of light.
        <br />
        &bull; <strong>Under each grey mark</strong> is how many times slower it is than half the speed of light. A kilometre every second is about 3,600
        kilometres an hour.
        <br />
        <strong>A worked moment.</strong> The space station moves at about {rungs[2].kmPerSecond.toFixed(1)} km/s. Half the speed of light is about{' '}
        {fmt(Math.round(halfC / 1000) * 1000)} km/s. Dividing, {fmt(Math.round(halfC / 1000) * 1000)} &divide; {rungs[2].kmPerSecond.toFixed(1)} &asymp;{' '}
        {sig3(rungs[2].timesSlowerThanHalfC)}, so the space station is about {sig3(rungs[2].timesSlowerThanHalfC)} times slower.
        <br />
        <strong>What to look for:</strong>
        <LookForList
          items={[
            {
              look: 'the gap between the Parker Solar Probe mark and the green mark',
              means: `half the speed of light is about ${Math.round(rungs[3].timesSlowerThanHalfC / 10) * 10} times faster than the fastest thing we have ever built.`,
              matters: 'no real clock can be sent that fast, so this experiment has to imagine it.',
            },
            {
              look: 'the walking and airliner marks, far to the left',
              means: 'everyday speeds are tiny beside the speed of light.',
              matters: 'so ordinary experience tells us very little about what happens at speeds like the green one.',
            },
          ]}
        />
        <strong>Where the real picture comes from.</strong> The speeds of the Parker Solar Probe (NASA), the space station (NASA) and large airliners (NASA
        Glenn) are NASA&rsquo;s own figures in miles an hour, <em>converted to kilometres by us</em>. The walking speed is the CDC&rsquo;s threshold for brisk
        walking, 2.5 miles an hour, <strong>not a typical walking speed</strong>. The green mark is this experiment&rsquo;s setting. The ladder and the
        ratios are <em>calculated here</em>; nothing was measured by us or imagined.
      </figcaption>
    </figure>
  )
}
