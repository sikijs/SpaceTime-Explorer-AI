import type { CSSProperties } from 'react'
import { REST_LENGTH, SPEED_OF_SOUND_MPH, speedOfSoundMetresPerSecond, timeTellsDistanceRows } from '../physics/lengthContractionExperiment'
import { SPEED_OF_LIGHT_M_PER_S } from '../physics/lightClockExperiment'
import { LookForList } from './WideBinariesExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Relativity of Time and Motion, Experiment 6, added detail (Gravity 7 standard), interface part A: the introduction's hook and our own
// "How time tells a distance" drawing. Wording approved by the owner on 2026-12-07 ("approved", all defaults): docs/audit/
// relativity-of-time-and-motion/06-enrichment-draft-wording.md, sections 2 and 3. There is no photograph in the introduction: none was found that
// fits without giving the answer away (the Brookhaven aerial was read and rejected).
//
// CLAUDE.md §12, the rule for this page: nothing here says the moving clock is shorter, gives 0.433 light-seconds, or says that the clock with its
// length unchanged gives a tick that does not fit. It is about rulers, how light measures a length and the metre.
//
// Sources read on 2026-12-07 through a summarising fetch tool, so quotations are extracts: NIST "Meter" (updated 28 May 2026; the metre defined from
// light in 1983), NASA Glenn "Speed of Sound Interactive" (updated 26 Feb 2026: "about 761 mph or 1100 feet/second" on a standard day at sea level;
// no metric value, so the 340 metres a second is our conversion and rounding). Our own words, not from a read page: "a stopwatch and the speed of
// light" (our reading of NIST's definition), the corridor row, the drawing and its sentences.
// Every number comes from the physics module (CLAUDE.md §9). Nothing is white (white is the learner's guess) and nothing is amber or pink.

const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const GREEN = '#34d399' // this experiment's own clock (as in Relativity 4 and 5)
const GREY = '#64748b'
const fmt = (n: number) => n.toLocaleString('en-US')

export function LengthHook() {
  return (
    <div
      data-testid="length-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>A ruler made of light</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>Your ruler is made of light.</strong> Since 1983 the metre has been <em>defined</em> as the distance light travels in 1/{fmt(SPEED_OF_LIGHT_M_PER_S)} of a second, NIST says. So when scientists
        measure a length, they can be doing it with a stopwatch and the speed of light. This chapter uses the same idea on a clock: we time a pulse of light, and the time tells us a length.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>But what if the thing you are measuring is moving?</strong> A ruler is always at rest on your desk. Here the thing measured, a clock half a light-second long, will be moving at half the speed of
        light. Will its length still be the same? You will guess.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: NIST&rsquo;s page on the definition of the metre (1983). As of December 2026.
      </p>
    </div>
  )
}

// ---- Our own drawing: three ways of finding a distance from a time. Every number comes from the physics module. ----
const W = 720
const H = 318
const BAR_X = 200
const SCALE = 36 // pixels for every second
const ROW_Y = [66, 146, 226]
const NAMES: Record<string, string[]> = {
  echo: ['An echo from a cliff'],
  corridor: ['A walk along a', 'corridor'],
  light: ['Light across our clock,', 'standing still'],
}

function equation(row: ReturnType<typeof timeTellsDistanceRows>[number]): string {
  const product = row.speed * row.time
  if (row.roundTrip) {
    return `${row.time} s × ${row.speed} ${row.speedUnit} = ${fmt(product)} ${row.distanceUnit} there and back; half of that: ${fmt(row.distance)} ${row.distanceUnit}`
  }
  return `${row.time} s × ${row.speed} ${row.speedUnit} = ${fmt(row.distance)} ${row.distanceUnit}`
}

export function TimeTellsDistanceDrawing() {
  const rows = timeTellsDistanceRows()
  const label = `Three ways of finding a distance from a time, distance = speed times time. ${rows.map((r) => equation(r)).join('. ')}. The third, in green, is the light clock this experiment uses.`
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg className="narrow-scroll" width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          How time tells a distance: distance = speed × time
        </text>
        {rows.map((r, i) => {
          const y = ROW_Y[i]
          const colour = r.id === 'light' ? GREEN : GREY
          const x2 = BAR_X + r.time * SCALE
          return (
            <g key={r.id}>
              {NAMES[r.id].map((line, k) => (
                <text key={k} x={14} y={y + 4 + k * 13} fill={colour === GREEN ? GREEN : TEXT_COLOR} fontSize="11" fontWeight="bold">
                  {line}
                </text>
              ))}
              <line x1={BAR_X} y1={y} x2={x2} y2={y} stroke={colour} strokeWidth={10} />
              <text x={x2 + 8} y={y + 4} fill={colour === GREEN ? GREEN : MUTED_COLOR} fontSize="11" fontWeight="bold">
                the time: {r.time} s
              </text>
              <text x={BAR_X} y={y + 26} fill={TEXT_COLOR} fontSize="11">
                {equation(r)}
              </text>
            </g>
          )
        })}
        <text x={14} y={H - 10} fill={MUTED_COLOR} fontSize="10">
          the three bars share one scale for time (the bar for light is short because half a second is short); the distances are not drawn
        </text>
      </svg>
      <TimeTellsDistanceCaption />
    </figure>
  )
}

function TimeTellsDistanceCaption() {
  const [echo, corridor, light] = timeTellsDistanceRows()
  return (
    <figcaption style={captionStyle}>
      <strong>How to read this drawing.</strong> It shows three ways of finding a distance from a time. In each row the bar is the time something takes, the line under it shows the speed and the sum, and the answer
      is the distance: <strong>distance = speed × time</strong>.
      <br />
      &bull; <strong>The grey rows</strong> are everyday: an echo and a walk. <strong>The green row</strong> is the clock this experiment uses. A <strong>light-second</strong> is the distance light goes in one second, about
      300,000 km.
      <br />
      &bull; <strong>The echo row</strong> counts a trip there and back, so its distance is half of speed × time.
      <br />
      <strong>A worked moment.</strong> The echo took {echo.time} seconds. Sound goes about {echo.speed} metres every second, there and back, so it went {echo.time} × {echo.speed} = {fmt(echo.speed * echo.time)} metres. The
      cliff is half of that: {fmt(echo.distance)} metres.
      <br />
      <strong>What to look for:</strong>
      <LookForList
        items={[
          {
            look: 'the three rows',
            means: `each has a time, a speed and a distance (${fmt(echo.distance)} metres, ${corridor.distance} metres and ${light.distance} light-seconds), and the speed is the one thing we know in advance.`,
            matters: 'this is how the page will find the length of a moving clock: by timing a pulse of light.',
          },
          {
            look: 'the green row',
            means: `light takes ${light.time} second to go from one mirror to the other, so the mirrors are ${light.distance} light-seconds apart.`,
            matters: 'that is why a light-second is called a length.',
          },
        ]}
      />
      <strong>Where the real picture comes from.</strong> The speed of sound is NASA Glenn&rsquo;s (about {SPEED_OF_SOUND_MPH} miles an hour on a standard day at sea level, which is about{' '}
      {speedOfSoundMetresPerSecond().toFixed(1)} metres every second), <em>converted to metres by us</em> and rounded to {echo.speed}. The corridor is our own example. The speed of light is exact (NIST). The sums are{' '}
      <em>calculated here</em>; nothing was measured by us. The light clock, {REST_LENGTH} light-seconds long, is <em>imagined</em>.
    </figcaption>
  )
}
