import type { CSSProperties } from 'react'
import { CLOCK_COMPARISON_FACTS, nanosecondsToLightFeet } from '../physics/twoClockExperiment'
import { LookForList } from './WideBinariesExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Relativity of Time and Motion, Experiment 2, added detail (Gravity 7 standard), interface part A: the introduction's hook, our own
// "A room is a reference frame" drawing and one credited photograph. Wording approved by the owner on 2026-12-06 ("all defaults"):
// docs/audit/relativity-of-time-and-motion/02-enrichment-draft-wording.md, sections 2 and 3.
//
// Two changes from that draft, made on seeing the photographs (2026-12-06) and reported to the owner:
//  - The Schriever photograph turned out to be two clock displays stacked in a rack, both showing the same digits. Shown before Part 1 it
//    would hint that two clocks agree before the learner has predicted (CLAUDE.md §12), so it moves to the field guide (part B). The
//    rack-of-clocks photograph, which shows no readings, takes its place in the introduction.
//  - "The world's two best-known time-keeping laboratories" (our own claim) became "two time-keeping laboratories in the United States".
//
// Photograph (downloaded 2026-12-06 and viewed): usno-rack.jpg, "Usno-mc.jpg" on Wikimedia Commons, credit "US Naval Observatory", public domain
// ("a work of a sailor or employee of the U.S. Navy"), 600 x 357 px, unchanged. It shows several tall racks holding white boxes, a large dark box in front.
// The Commons description names the equipment (a rack of cesium clocks, a hydrogen maser in the foreground); that is Commons' wording, not read on a
// Naval Observatory page (every USNO page returned 403 on 2026-12-06), so the caption attributes it.
// Nothing here answers the prediction, and nothing is white (white means the learner's guess; CLAUDE.md §12, §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const COMMONS_RACK = 'https://commons.wikimedia.org/wiki/File:Usno-mc.jpg'
const BLUE = '#60a5fa'

export function TwoClocksHook() {
  const f = CLOCK_COMPARISON_FACTS
  return (
    <div
      data-testid="two-clocks-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>A billionth of a second</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>A nanosecond is one billionth of a second.</strong> In that time, NIST says, light travels about one foot. Now think of two
        time-keeping laboratories in the United States: NIST and the US Naval Observatory. They have agreed to keep their clocks in step to
        within {f.nistUsnoWithinNs} of those nanoseconds, and they check this regularly. <strong>Why does anyone have to check whether two
        clocks agree?</strong>
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        That is the question of this chapter, asked of two very simple clocks. Put two clocks in two different places, and let them run. Will
        they agree? That is what you are about to find out, and it is a better question than it sounds.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: NIST&rsquo;s &ldquo;How Do We Know What Time It Is?&rdquo; page and its blog post on the nanosecond. As of December 2026.
      </p>
    </div>
  )
}

// ---- Our own drawing: a room seen from above, as a reference frame ----
const W = 640
const H = 290
// The 4 metres and the ten seconds are only an example for the picture and its caption; nothing is computed from them.
export const ROOM_EXAMPLE = { distanceMetres: 4, seconds: 10 } as const

function ZeroBadge({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={10} fill="none" stroke={BLUE} strokeWidth={1.5} />
      <text x={x} y={y + 4} fill={BLUE} fontSize="12" fontWeight="bold" textAnchor="middle">
        0
      </text>
    </g>
  )
}

function Person({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r={24} fill="none" stroke={MUTED_COLOR} strokeWidth={2} />
      <text x={x} y={y + 4} fill={TEXT_COLOR} fontSize="10" textAnchor="middle">
        {label}
      </text>
      <ZeroBadge x={x + 36} y={y - 20} />
    </g>
  )
}

export function RoomFrameDrawing() {
  const label = `A room seen from above. Inside it, Clock A on the left wall and Clock B on the right wall, with a double-headed line between them labelled "distance stays the same, ${ROOM_EXAMPLE.distanceMetres} metres". Two people sit still in the room. Next to each clock, each person and the line there is a small circled zero, meaning it is not moving compared with the others.`
  return (
    <figure style={{ margin: '1rem 0 0.75rem', padding: 0 }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={20} y={22} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          A room seen from above
        </text>
        {/* the room: the reference frame */}
        <rect x={16} y={34} width={608} height={216} rx={10} fill="none" stroke={BLUE} strokeWidth={2} strokeDasharray="6 4" />
        <text x={28} y={52} fill={BLUE} fontSize="11">
          one reference frame: nothing here moves compared with anything else here
        </text>
        {/* Clock A */}
        <rect x={40} y={116} width={92} height={58} rx={6} fill="none" stroke={MUTED_COLOR} strokeWidth={2} />
        <text x={86} y={142} fill={TEXT_COLOR} fontSize="13" fontWeight="bold" textAnchor="middle">
          Clock A
        </text>
        <text x={86} y={160} fill={MUTED_COLOR} fontSize="10" textAnchor="middle">
          fixed to the wall
        </text>
        <ZeroBadge x={146} y={108} />
        {/* Clock B */}
        <rect x={508} y={116} width={92} height={58} rx={6} fill="none" stroke={MUTED_COLOR} strokeWidth={2} />
        <text x={554} y={142} fill={TEXT_COLOR} fontSize="13" fontWeight="bold" textAnchor="middle">
          Clock B
        </text>
        <text x={554} y={160} fill={MUTED_COLOR} fontSize="10" textAnchor="middle">
          fixed to the wall
        </text>
        <ZeroBadge x={494} y={108} />
        {/* the distance between them */}
        <line x1={140} y1={145} x2={500} y2={145} stroke={BLUE} strokeWidth={2} markerStart="url(#room-arrow-l)" markerEnd="url(#room-arrow-r)" />
        <text x={320} y={136} fill={TEXT_COLOR} fontSize="11" textAnchor="middle">
          distance stays the same: {ROOM_EXAMPLE.distanceMetres} m (an example)
        </text>
        <ZeroBadge x={320} y={163} />
        {/* two people sitting still */}
        <Person x={230} y={86} label="person" />
        <Person x={400} y={214} label="person" />
        <text x={28} y={240} fill={MUTED_COLOR} fontSize="10">
          a circled 0 means: not moving compared with the others
        </text>
        <defs>
          <marker id="room-arrow-r" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 0 0 L 8 4 L 0 8 z" fill={BLUE} />
          </marker>
          <marker id="room-arrow-l" markerWidth="8" markerHeight="8" refX="2" refY="4" orient="auto-start-reverse">
            <path d="M 0 0 L 8 4 L 0 8 z" fill={BLUE} />
          </marker>
        </defs>
      </svg>
      <figcaption style={captionStyle}>
        <strong>How to read this drawing.</strong> It is a map of a room, seen from above, the way a floor plan is drawn.
        <br />
        &bull; <strong>The dashed blue line</strong> is the edge of the group we are talking about: everything inside it is one{' '}
        <em>reference frame</em>.
        <br />
        &bull; <strong>The two boxes, Clock A and Clock B,</strong> are clocks fixed to the wall at different places.
        <br />
        &bull; <strong>The two circles marked &ldquo;person&rdquo;</strong> are people sitting still in the room.
        <br />
        &bull; <strong>The double-headed line</strong> joins the two clocks. Its label says the distance between them stays the same.
        <br />
        &bull; <strong>A small circled 0</strong> next to something means it is not moving compared with the others.
        <br />
        <strong>A worked moment.</strong> Clock A is {ROOM_EXAMPLE.distanceMetres} metres from Clock B. {ROOM_EXAMPLE.seconds} seconds later it is still{' '}
        {ROOM_EXAMPLE.distanceMetres} metres away, because neither clock moved. A group like this, where nothing moves compared with the
        others, is one reference frame.
        <br />
        <strong>What to look for:</strong>
        <LookForList
          items={[
            {
              look: 'the double-headed line between Clock A and Clock B',
              means: `its length does not change: the clocks stay ${ROOM_EXAMPLE.distanceMetres} metres apart.`,
              matters: 'that is the test for belonging to one reference frame. Nothing in the group moves compared with anything else in it.',
            },
            {
              look: 'the small circled 0 next to each clock, each person and the line',
              means: 'none of them is moving compared with the others.',
              matters: 'this is the situation of the two clocks in the experiment, and the reason the page calls them clocks at rest.',
            },
          ]}
        />
        <strong>Where the real picture comes from.</strong> Our own drawing. Nothing in it was measured or imagined; the {ROOM_EXAMPLE.distanceMetres} metres
        is only an example, and so is the room. The idea of a reference frame is explained in our own words, because no plain official page
        was found that defines it.
      </figcaption>
    </figure>
  )
}

export function UsnoRackFigure() {
  const f = CLOCK_COMPARISON_FACTS
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-two-clocks/usno-rack.jpg`}
        alt="A dim hall with several tall metal racks standing side by side, each holding rows of flat white boxes. A large dark box stands in the foreground."
        width={600}
        height={357}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 480px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A hall where national time is kept.</strong>{' '}
        <em>
          Credit: US Naval Observatory, via <ExternalLink href={COMMONS_RACK}>Wikimedia Commons</ExternalLink> (public domain, a work of a US Navy
          employee). The image is unchanged.
        </em>
        <br />
        Tall racks of clocks side by side at the US Naval Observatory in Washington, D.C. Wikimedia Commons describes the white boxes as
        cesium clocks and the dark box in front as a hydrogen maser, which is a different kind of atomic clock. A group of clocks used together
        like this is called an <em>ensemble</em>.
        <br />
        &bull; <strong>Why it is here:</strong> time is kept by groups of clocks, not by a single one. NIST keeps its own time with an ensemble of{' '}
        {f.ensembleClocksMin} to {f.ensembleClocksMax} clocks, and about {f.clocksInUtc} atomic clocks in about {f.laboratoriesBipm} laboratories feed the world&rsquo;s
        shared time (BIPM). Light travels about {nanosecondsToLightFeet(1)} foot in a nanosecond, so even a few nanoseconds are a tiny difference.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Photographed</em> by the US Naval Observatory. The names of the equipment are Wikimedia
        Commons&rsquo; description; we could not read a Naval Observatory page to check them (its pages did not load for us). Nothing in the picture was
        calculated or imagined by us.
      </figcaption>
    </figure>
  )
}
