import { useState } from 'react'
import type { CSSProperties } from 'react'
import {
  EVENT_INPUT_LIMIT,
  GRID_FRAME,
  TRANSLATE_MAX_SPEED,
  blockGridLinesFor,
  clampEventCoordinate,
  translateEventFor,
} from '../physics/lorentzTransform'
import type { GridLine } from '../physics/lorentzTransform'
import { ExternalLink } from './Experiment8'
import { AXES_COLOR } from './Experiment8Pictures'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { LookForList } from './WideBinariesExperiment'

// Relativity of Time and Motion, Experiment 11, added detail (Gravity 7 standard), interface part 2: our own drawing "The block's own graph paper", the tool
// "Translate an event", the Lorentz photograph and the field guide, shown after the tutor's explanation. Wording approved by the owner on 2026-12-08 ("all
// defaults"): docs/audit/relativity-of-time-and-motion/11-enrichment-draft-wording.md, sections 3, 6, 8 and 10. Every number drawn or shown comes from the
// physics module (CLAUDE.md §9): blockGridLinesFor and translateEventFor. White is only the learner's guess (§14), so nothing here is white.
//
// Picture (downloaded 2026-12-08 and viewed): lorentz-1916.jpg, "Hendrik Antoon Lorentz.jpg" on Wikimedia Commons, 420 x 600 px, tags PD-US and PD-old-1923,
// dated 1916 by Commons "based on comparison with the dated painting" by Kamerlingh Onnes; the Commons description says Lorentz is in front of a blackboard
// with tensor formulas from Einstein's general relativity in Lorentz's handwriting. WHAT I SAW: an older man with a white beard and glasses, seated at a desk
// with his hands clasped, in front of a blackboard of handwritten formulas. The caption claims only that, and Commons' date, author note and description, as
// Commons' words. The author is "attributed to Museum Boerhaave" (the site says freely available for publication); the photographer is not named. Shown at its
// own size, not enlarged.
// Our own words, not from a read page: the "scissors" wording, the "cell has the same area" sentence (tested), the history summary's wording (from Giacomini's
// review, arXiv:2510.17838, the first 100,000 of 116,601 characters, read through a summarising tool, not linked), the "Translate an event" texts and numbers,
// and the pointers.

const BASE = import.meta.env.BASE_URL
const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const stopHeading: CSSProperties = { margin: '1.25rem 0 0.5rem', fontSize: '1rem' }

const BACK_COLOR = '#60a5fa' // blue: the back end, as in Part 1
const FRONT_COLOR = '#a78bfa' // purple: the front end, as in Part 1
const SAME_MOMENT_COLOR = '#34d399' // green: the block's own "same moment" line, as in Part 1
const ORIGIN_COLOR = '#e6a700' // amber: the flash released
const LAB_GRID = '#475569'
const INK = '#0b1020'
const halo = { stroke: INK, strokeWidth: 4, paintOrder: 'stroke' } as const

const f3 = (n: number) => n.toFixed(3)
const clean = (n: number) => {
  const r = parseFloat(n.toFixed(4))
  return String(Object.is(r, -0) ? 0 : r)
}

// ---- Our own drawing: "The block's own graph paper" ----
const W = 760
const H = 500
const OX = 380
const OY = 440
const SCALE = 300 // pixels for one light-second across and one second up (the same scale on both axes)
const px = (position: number) => OX + position * SCALE
const py = (time: number) => OY - time * SCALE

const segment = (line: GridLine) => ({
  x1: px(line.segment[0].position),
  y1: py(line.segment[0].time),
  x2: px(line.segment[1].position),
  y2: py(line.segment[1].time),
})
const atEdge = (value: number, edge: number) => Math.abs(value - edge) < 1e-6

export function GraphPaperDrawing() {
  const grid = blockGridLinesFor()
  const { events, eventsBlockTime, eventsBlockTimeLine } = grid
  const v = grid.velocity
  const frame = GRID_FRAME
  const back = events.lab.back
  const front = events.lab.front
  const labGap = front.time - back.time
  const zero = (line: GridLine) => Math.abs(line.value) < 1e-9
  // Is the events' block time exactly one of the orange lines? (At 0.5c it is: 0.250 s.) The caption says so only when it is.
  const onOrangeLine = grid.block.timeLines.find((line) => Math.abs(line.value - eventsBlockTime) < 1e-9)
  const label = `A spacetime diagram at ${v}c, position across from ${frame.positionMin} to ${frame.positionMax} light-seconds and time up from ${frame.timeMin} to ${frame.timeMax} second, with two sets of graph paper. The lab's grey grid has upright and level lines every ${grid.spacing}. The block's orange grid has lines leaning right and lines leaning up, also every ${grid.spacing} in the block's own units. Two dots mark the flash reaching the back end, at lab time ${f3(back.time)} seconds, and the front end, at lab time ${f3(front.time)} seconds. A green line through both dots is one line of the orange grid: block time ${f3(eventsBlockTime)} seconds.`
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg className="narrow-scroll" width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          The block&rsquo;s own graph paper, at {v}c (position across, time up, equal scales)
        </text>
        <text x={14} y={38} fill={MUTED_COLOR} fontSize="11">
          Grey: the lab&rsquo;s graph paper. Orange: the block&rsquo;s. Every line is a step of {grid.spacing} in that frame&rsquo;s own numbers.
        </text>
        <rect x={px(frame.positionMin)} y={py(frame.timeMax)} width={(frame.positionMax - frame.positionMin) * SCALE} height={(frame.timeMax - frame.timeMin) * SCALE} fill="none" stroke={MUTED_COLOR} strokeWidth={1} />

        {/* the lab's graph paper */}
        {grid.lab.positionLines.map((line) => (
          <line key={`lp${line.value}`} {...segment(line)} stroke={LAB_GRID} strokeWidth={zero(line) ? 2 : 1} />
        ))}
        {grid.lab.timeLines.map((line) => (
          <line key={`lt${line.value}`} {...segment(line)} stroke={LAB_GRID} strokeWidth={zero(line) ? 2 : 1} />
        ))}
        {[-1, -0.5, 0, 0.5, 1].map((x) => (
          <text key={`lx${x}`} x={px(x)} y={py(frame.timeMin) + 16} fill={MUTED_COLOR} fontSize="10" textAnchor="middle">
            {x}
          </text>
        ))}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <text key={`ly${t}`} x={px(frame.positionMin) - 6} y={py(t) + 4} fill={MUTED_COLOR} fontSize="10" textAnchor="end">
            {t}
          </text>
        ))}
        <text x={px(frame.positionMax)} y={py(frame.timeMin) + 34} fill={MUTED_COLOR} fontSize="11" textAnchor="end">
          lab position (light-seconds) &rarr;
        </text>
        <text x={px(frame.positionMin) - 40} y={py((frame.timeMin + frame.timeMax) / 2)} fill={MUTED_COLOR} fontSize="11" textAnchor="middle" transform={`rotate(-90 ${px(frame.positionMin) - 40} ${py((frame.timeMin + frame.timeMax) / 2)})`}>
          lab time (seconds) &rarr;
        </text>

        {/* the block's graph paper */}
        {grid.block.positionLines.map((line) => (
          <line key={`bp${line.value}`} {...segment(line)} stroke={AXES_COLOR} strokeWidth={zero(line) ? 2.5 : 1} strokeOpacity={zero(line) ? 1 : 0.6} />
        ))}
        {grid.block.timeLines.map((line) => (
          <line key={`bt${line.value}`} {...segment(line)} stroke={AXES_COLOR} strokeWidth={zero(line) ? 2.5 : 1} strokeOpacity={zero(line) ? 1 : 0.6} strokeDasharray={zero(line) ? '9 6' : undefined} />
        ))}
        {grid.block.positionLines
          .filter((line) => atEdge(line.segment[1].time, frame.timeMax))
          .map((line) => (
            <text key={`bpl${line.value}`} x={px(line.segment[1].position)} y={py(frame.timeMax) - 6} fill={AXES_COLOR} fontSize="10" textAnchor="middle" {...halo}>
              {clean(line.value)}
            </text>
          ))}
        {grid.block.timeLines
          .filter((line) => atEdge(line.segment[1].position, frame.positionMax))
          .map((line) => (
            <text key={`btl${line.value}`} x={px(frame.positionMax) + 6} y={py(line.segment[1].time) + 4} fill={AXES_COLOR} fontSize="10" textAnchor="start" {...halo}>
              {clean(line.value)} s
            </text>
          ))}
        <text x={px(frame.positionMax) + 6} y={py(frame.timeMax) - 6} fill={AXES_COLOR} fontSize="11" fontWeight="bold" textAnchor="start" {...halo}>
          block time
        </text>
        <text x={px(frame.positionMin)} y={py(frame.timeMax) - 24} fill={AXES_COLOR} fontSize="11" fontWeight="bold" textAnchor="start" {...halo}>
          block position (light-seconds, along the block&rsquo;s own time axis lines)
        </text>

        {/* the two events and the block's line through both */}
        {eventsBlockTimeLine && (
          <line {...segment(eventsBlockTimeLine)} stroke={SAME_MOMENT_COLOR} strokeWidth={3} />
        )}
        {eventsBlockTimeLine && (
          <text x={px(eventsBlockTimeLine.segment[1].position) - 8} y={py(eventsBlockTimeLine.segment[1].time) - 10} fill={SAME_MOMENT_COLOR} fontSize="11" fontWeight="bold" textAnchor="end" {...halo}>
            one block time for both: {f3(eventsBlockTime)} s
          </text>
        )}
        <circle cx={px(0)} cy={py(0)} r={5} fill={ORIGIN_COLOR} stroke={INK} strokeWidth={1} />
        <text x={px(0) + 10} y={py(0) - 8} fill={ORIGIN_COLOR} fontSize="11" fontWeight="bold" {...halo}>
          flash released
        </text>
        <line x1={px(frame.positionMin)} y1={py(back.time)} x2={px(back.position)} y2={py(back.time)} stroke={BACK_COLOR} strokeWidth={1} strokeDasharray="3 4" />
        <line x1={px(frame.positionMin)} y1={py(front.time)} x2={px(front.position)} y2={py(front.time)} stroke={FRONT_COLOR} strokeWidth={1} strokeDasharray="3 4" />
        <text x={px(frame.positionMin) + 6} y={py(back.time) + 14} fill={BACK_COLOR} fontSize="11" fontWeight="bold" {...halo}>
          lab time {f3(back.time)} s
        </text>
        <text x={px(frame.positionMin) + 6} y={py(front.time) - 6} fill={FRONT_COLOR} fontSize="11" fontWeight="bold" {...halo}>
          lab time {f3(front.time)} s
        </text>
        <circle cx={px(back.position)} cy={py(back.time)} r={6} fill={BACK_COLOR} stroke={INK} strokeWidth={1.5} />
        <circle cx={px(front.position)} cy={py(front.time)} r={6} fill={FRONT_COLOR} stroke={INK} strokeWidth={1.5} />
        <text x={px(back.position) - 10} y={py(back.time) + 22} fill={BACK_COLOR} fontSize="11" fontWeight="bold" textAnchor="end" {...halo}>
          flash reaches the back end
        </text>
        <text x={px(front.position) + 10} y={py(front.time) + 4} fill={FRONT_COLOR} fontSize="11" fontWeight="bold" {...halo}>
          flash reaches the front end
        </text>
      </svg>
      <figcaption style={captionStyle}>
        <p style={{ margin: '0 0 0.5rem' }}>
          <strong>How to read this drawing.</strong> It is the Part 1 picture with graph paper added, for a block moving at {v}c. <strong>Position</strong> runs across, in
          light-seconds, and <strong>time</strong> runs up, in seconds, on one scale. The <strong>grey grid</strong> is the lab&rsquo;s graph paper: its lines go straight up
          and straight across, a step of {grid.spacing} apart. The <strong>orange grid</strong> is the block&rsquo;s own graph paper. Its <strong>lines that lean up</strong> are
          moments of the block&rsquo;s own clocks (everything on one of them happens at the same time by the block&rsquo;s clocks), and each is labelled on the right with its block
          time in seconds. Its <strong>lines that lean right</strong> are places in the block&rsquo;s own space (everything on one of them is at the same spot on the block), and each
          is labelled along the top with its block position. The heavy dashed orange line is the block&rsquo;s space axis and the heavy solid one is its time axis, as in the sketch.
          The <strong>amber dot</strong> is the flash being released. The <strong>blue dot</strong> and the <strong>purple dot</strong> are the flash reaching the back end and the
          front end, as in Part 1. The <strong>green line</strong> is one of the orange lines: the one the two dots are on.
        </p>
        <p style={{ margin: '0 0 0.5rem' }}>
          <strong>A worked moment.</strong> By the grey grid the blue dot is at lab time {f3(back.time)} s and the purple dot at {f3(front.time)} s, {f3(labGap)} s apart. Both
          dots are on the green line, which is a line of one block time, {f3(eventsBlockTime)} s
          {onOrangeLine ? <>: it lies exactly on the orange line labelled {clean(onOrangeLine.value)} s</> : null}. So the block&rsquo;s own clocks give both
          events the same time. (This is the number in your results, taken from the same calculation.)
        </p>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>What to look for.</strong>
        </p>
        <LookForList
          items={[
            {
              look: 'the blue dot, the purple dot and the green line between them.',
              means: `the two events have one block time, ${f3(eventsBlockTime)} s, though the lab gave them two, ${f3(back.time)} s and ${f3(front.time)} s.`,
              matters: 'this is the result of the page drawn on graph paper, so you can see it as well as read it.',
            },
            {
              look: 'how the orange lines lean, compared with the grey ones.',
              means: 'the lines that lean right and the lines that lean up both lean toward the same diagonal, the path of light; they do not turn together like one sheet.',
              matters: 'this is what a moving frame does to a diagram, and the Lorentz transformation is the rule that does it.',
            },
            {
              look: 'one orange cell next to one grey cell.',
              means: 'a cell of the orange paper has the same area as a cell of the grey paper, but a different shape.',
              matters: 'the orange paper is not bigger or smaller than the grey, only laid out differently on the lab’s page, and both describe the same events.',
            },
          ]}
        />
        <p style={{ margin: '0.5rem 0 0' }}>
          <strong>Where the real picture comes from.</strong> <strong>Calculated here</strong>, from the physics module: each grid line comes from the Lorentz transformation, and the two events
          from the same calculation as Part 1. <strong>Imagined for the question:</strong> the block, and the choice of a {grid.spacing} step. <strong>Measured:</strong> nothing.
        </p>
      </figcaption>
    </figure>
  )
}

// ---- "Translate an event" ----
const SPEED_PRESETS = [0, 0.1, 0.3, 0.5, 0.8]
type SpeedChoice = number | 'other'

export function TranslateAnEvent() {
  const [speed, setSpeed] = useState<SpeedChoice>('other')
  const [typedSpeed, setTypedSpeed] = useState('0.6')
  const [typedPosition, setTypedPosition] = useState('0.2')
  const [typedTime, setTypedTime] = useState('0.5')

  const speedValue = speed === 'other' ? (typedSpeed.trim() === '' ? NaN : Number(typedSpeed)) : speed
  const positionValue = typedPosition.trim() === '' ? NaN : Number(typedPosition)
  const timeValue = typedTime.trim() === '' ? NaN : Number(typedTime)
  const speedOk = Number.isFinite(speedValue) && speedValue >= 0 && speedValue <= TRANSLATE_MAX_SPEED
  const numbersOk = Number.isFinite(positionValue) && Number.isFinite(timeValue)
  const position = clampEventCoordinate(positionValue)
  const time = clampEventCoordinate(timeValue)
  const held = numbersOk && (position !== positionValue || time !== timeValue)
  const r = speedOk && numbersOk ? translateEventFor({ position, time }, speedValue) : null

  const button = (active: boolean): CSSProperties => ({ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem', opacity: active ? 1 : 0.85 })
  const input: CSSProperties = { width: '5.5rem', padding: '0.35rem 0.5rem', fontSize: '0.875rem', marginLeft: '0.5rem', marginRight: '1rem' }

  return (
    <div style={{ margin: '0.75rem 0 1rem', padding: '0.75rem 1rem', border: '1px solid var(--border, #ccc)', borderRadius: '8px' }}>
      <p style={{ ...paragraph, fontWeight: 'bold' }}>Translate an event (your own numbers)</p>
      <p style={small}>
        An event is one thing happening at one place and one moment. Choose a speed for the block, then type where and when an event happens on the <strong>lab&rsquo;s</strong> clocks and rulers.
        The tool gives the place and time on the <strong>block&rsquo;s own</strong> clocks and rulers. A negative time is before the flash was released.
      </p>
      <p style={{ ...small, marginBottom: '0.25rem' }}>
        <strong>Speed of the block</strong> (a fraction of c):
      </p>
      <div>
        {SPEED_PRESETS.map((s) => (
          <button key={s} type="button" className={`toggle-button${speed === s ? ' is-selected' : ''}`} aria-pressed={speed === s} style={button(speed === s)} onClick={() => setSpeed(s)}>
            {s}c
          </button>
        ))}
        <button type="button" className={`toggle-button${speed === 'other' ? ' is-selected' : ''}`} aria-pressed={speed === 'other'} style={button(speed === 'other')} onClick={() => setSpeed('other')}>
          Other
        </button>
        {speed === 'other' && (
          <label style={{ fontSize: '0.875rem' }}>
            speed (0 to {TRANSLATE_MAX_SPEED}):
            <input type="text" inputMode="decimal" value={typedSpeed} onChange={(e) => setTypedSpeed(e.target.value)} style={input} aria-label="Speed as a fraction of c" />
          </label>
        )}
      </div>
      <div style={{ marginTop: '0.25rem' }}>
        <label style={{ fontSize: '0.875rem' }}>
          lab position (light-seconds):
          <input type="text" inputMode="decimal" value={typedPosition} onChange={(e) => setTypedPosition(e.target.value)} style={input} aria-label="Lab position in light-seconds" />
        </label>
        <label style={{ fontSize: '0.875rem' }}>
          lab time (seconds):
          <input type="text" inputMode="decimal" value={typedTime} onChange={(e) => setTypedTime(e.target.value)} style={input} aria-label="Lab time in seconds" />
        </label>
      </div>
      {r ? (
        <div style={{ marginTop: '0.75rem', fontSize: '0.875rem', lineHeight: 1.6 }}>
          <p style={paragraph}>
            <strong>In the lab&rsquo;s numbers:</strong> position {clean(r.lab.position)} light-seconds, time {clean(r.lab.time)} s.
          </p>
          <p style={paragraph}>
            <strong>In the block&rsquo;s own numbers</strong> (block at {clean(r.velocity)}c): position <strong>{clean(r.block.position)}</strong> light-seconds, time <strong>{clean(r.block.time)}</strong> s.
          </p>
          <p style={paragraph}>
            <strong>The steps.</strong> 1 &divide; (time dilation factor) = 1 &divide; {clean(r.worked.factor)} = {clean(r.worked.inverseFactor)}. Block time: {clean(r.worked.inverseFactor)} &times; ({clean(r.lab.time)} &minus; {clean(r.velocity)} &times;{' '}
            {clean(r.lab.position)}) = {clean(r.block.time)} s. Block position: {clean(r.worked.inverseFactor)} &times; ({clean(r.lab.position)} &minus; {clean(r.velocity)} &times; {clean(r.lab.time)}) = {clean(r.block.position)} light-seconds.
          </p>
          <p style={paragraph}>
            <strong>The number both frames agree on</strong> is the time squared minus the position squared. In the lab: {clean(r.lab.time)}&sup2; &minus; {clean(r.lab.position)}&sup2; = <strong>{clean(r.labInvariant)}</strong>. In the block:{' '}
            {clean(r.block.time)}&sup2; &minus; {clean(r.block.position)}&sup2; = <strong>{clean(r.blockInvariant)}</strong>.
          </p>
          {held && <p style={small}>A number you typed was outside &minus;{EVENT_INPUT_LIMIT} to {EVENT_INPUT_LIMIT}, so it was held at the edge.</p>}
        </div>
      ) : (
        <p style={{ ...small, marginTop: '0.75rem' }}>
          {!speedOk ? `Type a speed from 0 to ${TRANSLATE_MAX_SPEED}.` : 'Type a number for the position and one for the time.'}
        </p>
      )}
      <p style={small}>
        These are your own numbers. They are one event written two ways, and the number both frames agree on is the same in both. They do not say that anything is really at those places on a real block. Like the experiment, this
        keeps to flat space, a steady speed and movement along one line.
      </p>
    </div>
  )
}

// ---- The photograph ----
export function LorentzPhoto() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-block-axes/lorentz-1916.jpg`}
        alt="A black and white portrait of an older man with a white beard and glasses, seated at a desk with his hands clasped, in front of a blackboard covered in handwritten formulas."
        width={420}
        height={600}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 420px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>Hendrik Lorentz in front of a blackboard of handwritten formulas.</strong>{' '}
        <em>
          Photograph attributed to Museum Boerhaave (the photographer is not named), dated 1916 by Wikimedia Commons, public domain (tags PD-US and PD-old-1923), via{' '}
          <ExternalLink href="https://commons.wikimedia.org/wiki/File:Hendrik_Antoon_Lorentz.jpg">Wikimedia Commons</ExternalLink>. Commons describes the formulas as tensors from Einstein&rsquo;s general theory of
          relativity in Lorentz&rsquo;s own handwriting. Shown at its own size (420 pixels wide), with no change by us.
        </em>
      </figcaption>
      <p style={{ ...small, marginTop: '0.25rem' }}>
        <strong>Where the real picture comes from.</strong> A <strong>photograph</strong>. It shows nothing that this page calculates. The date is Commons&rsquo;, who dated it by comparison with a painting.
      </p>
    </figure>
  )
}

// ---- The field guide ----
export function BlockAxesFieldGuide() {
  return (
    <div style={{ margin: '1.5rem 0 0', fontSize: '0.9375rem', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>The block&rsquo;s own axes, up close: a field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops: the block&rsquo;s own graph paper as a picture, a tool that translates any event, where the rule came from, and where this goes next. Like the experiment, they keep to flat space, a steady
        speed and movement along one line.
      </p>

      <h4 style={stopHeading}>Stop 1. The block&rsquo;s own graph paper</h4>
      <p style={paragraph}>
        The orange axes in Part 1 were two plain lines. Here is the whole sheet of graph paper they belong to, next to the lab&rsquo;s.
      </p>
      <GraphPaperDrawing />

      <h4 style={stopHeading}>Stop 2. Translate any event</h4>
      <p style={paragraph}>
        The rule you used on the two flash events works on any event. Try it with your own. The number to watch is the last one: it stays the same when the clocks and rulers change.
      </p>
      <TranslateAnEvent />

      <h4 style={stopHeading}>Stop 3. Where the rule came from</h4>
      <LorentzPhoto />
      <p style={paragraph}>
        The rule has a name and a short history, told in point 7 above. Einstein&rsquo;s own derivation is section 3 of his 1905 paper, and Minkowski&rsquo;s 1908 lecture, quoted at the top of this page, is where space and
        time were first drawn together on one diagram. Both are in the &ldquo;Going further&rdquo; list. Historians give the credit in different ways; what is on this page is a short summary, not a verdict.
      </p>
      <p style={small}>
        <strong>Source note for the history.</strong> The names and dates in point 7 (Lorentz 1895 and 1904, Poincar&eacute; as the one who named it, Einstein 1905) are our summary of Giacomini&rsquo;s review &ldquo;Lorentz, Poincar&eacute;,
        Einstein, and the Genesis of the Theory of Special Relativity&rdquo; (arXiv:2510.17838), of which the first 100,000 of 116,601 characters were read through a summarising tool. It is a paper, not a plain official
        page, and it is not linked here.
      </p>

      <h4 style={stopHeading}>Stop 4. Where this goes next</h4>
      <p style={paragraph}>
        This chapter, <strong>Relativity of Time and Motion</strong>, is complete. It showed that clocks, lengths and &ldquo;at the same time&rdquo; depend on who is measuring, drew that on a diagram, and ended with
        the rule that turns one frame&rsquo;s numbers into another&rsquo;s. It kept to flat space, a steady speed and one line of movement, with no gravity.
      </p>
      <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.25rem' }}>
        <li>
          The twin who goes away and comes back is in <strong>&ldquo;The Twin Paradox&rdquo;</strong>, just before this page.
        </li>
        <li>
          The number every frame agrees on, which the tool above showed, is the subject of <strong>&ldquo;The Interval&rdquo;</strong> in the <strong>Spacetime Geometry</strong> chapter.
        </li>
        <li>
          Next comes <strong>Gravity and Curved Spacetime</strong>, which starts from a sealed cabin and a dropped ball.
        </li>
      </ul>
      <p style={small}>
        <strong>Source note.</strong> These are our own words, not from a page that was read: the pencil and lamp picture at the top of the page; the &ldquo;scissors&rdquo; wording; the sentence that an orange cell has the same area
        as a grey one (tested in the physics module); the history in point 7 (our summary, see Stop 3); the steps and numbers in &ldquo;Translate an event&rdquo;; and the pointers in Stop 4. The quotation of Minkowski, the title
        of section 3 of Einstein&rsquo;s paper and the ion-ring results come from the pages listed under &ldquo;Going further&rdquo;, read through summarising tools except Minkowski&rsquo;s sentence, which was checked against
        the page.
      </p>
    </div>
  )
}
