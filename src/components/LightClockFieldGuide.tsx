import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { GAP_LADDER, halfTripNumbers, lightClockAtGap, runLightClockExperiment, speedForTickFactor } from '../physics/lightClockExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { NistClockFigure, oneTickText, ticksPerSecondText } from './LightClockIntroPictures'

// Relativity of Time and Motion, Experiment 4, added detail, interface part B: "Going further" (links) and the field guide, shown after the
// tutor's explanation. Wording approved by the owner on 2026-12-07 ("all defaults"): docs/audit/relativity-of-time-and-motion/
// 04-enrichment-draft-wording.md, sections 4, 6 and 8. Sources read on 2026-12-07 through a summarising fetch tool, so quotations are extracts:
// NIST "Putting Einstein to the Test" (created 3 April 2025), NIST's 2010 news release, NIST "Optical Clocks: The Future of Time", Einstein Online
// "From light clocks to time dilation" (Pössel, 2021); NASA Space Place "Is Time Travel Possible?" and ESA "Clocks, gravity, and the limits of
// relativity" were read on 2026-12-06 for Relativity 3.
// Our own words, not from a read page: the "Build a light clock" tool and its sentences, the twice-as-long triangle and its sums, and the
// sentence that the real tests show *that* a moving clock counts less while the light clock shows *why*.
// Not read: the NIST 2010 paper itself; any official page that derives the light-clock triangle.
// Every number comes from the physics module (CLAUDE.md §9). Nothing here is white (white is the learner's guess, §14).

const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }

const L = {
  putting: <ExternalLink href="https://www.nist.gov/atomic-clocks/a-powerful-tool-for-science/putting-einstein-test">NIST: “Putting Einstein to the Test”</ExternalLink>,
  nist2010: <ExternalLink href="https://www.nist.gov/news-events/news/2010/09/nist-pair-aluminum-atomic-clocks-reveal-einsteins-relativity-personal-scale">NIST: “NIST Pair of Aluminum Atomic Clocks Reveal Einstein’s Relativity at a Personal Scale” (September 2010)</ExternalLink>,
  optical: <ExternalLink href="https://www.nist.gov/atomic-clocks/how-atomic-clocks-work/optical-clocks-future-time">NIST: “Optical Clocks: The Future of Time”</ExternalLink>,
  howWork: <ExternalLink href="https://www.nist.gov/atomic-clocks/how-do-atomic-clocks-work">NIST: “How do atomic clocks work?”</ExternalLink>,
  spacePlace: <ExternalLink href="https://spaceplace.nasa.gov/time-travel/en/">NASA Space Place: “Is Time Travel Possible?”</ExternalLink>,
  esa: <ExternalLink href="https://www.esa.int/Science_Exploration/Human_and_Robotic_Exploration/Research/Clocks_gravity_and_the_limits_of_relativity">ESA: “Clocks, gravity, and the limits of relativity”</ExternalLink>,
  einstein: <ExternalLink href="https://www.einstein-online.info/en/spotlight/light-clocks-time-dilation/">Einstein Online: “From light clocks to time dilation”</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4). Each opens in a new tab.
export function LightClockGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.putting, what: 'NIST on how clocks on aeroplanes, satellites and skyscrapers have been compared with clocks on the ground, and what each test found.' },
    { link: L.nist2010, what: 'the 2010 test with two atomic clocks, one of them moving (this page also says how fast a clock’s ticks are counted).' },
    { link: L.einstein, what: 'the light clock again, with the authors’ own animations (not copied here, so they are only a click away).' },
    { link: L.spacePlace, what: 'a simpler read on the same ideas.' },
    { link: L.esa, what: 'ESA’s page on clocks and the limits of relativity. It is advanced.' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Pages from official sources, read on 7 December 2026 (the last two on 6 December). Each opens in a new tab. Some of these pages say what the
        experiment shows, which is why they come only now. The real tests are described in &ldquo;A moving clock&rdquo;, in
        &ldquo;How long does a muon live?&rdquo; (Evidence and Imagination) and in &ldquo;Real Clocks in Orbit&rdquo; (Gravity and Curved Spacetime), so they are not repeated here.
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

const TWICE = speedForTickFactor(2)
const SPEED_CHOICES = [0, 0.5, TWICE, 0.99]

// Stop 1's interactive element: the learner picks the size of an ideal light clock and a speed, and sees that the size sets the ticking
// rate while only the speed sets how much longer a moving tick lasts. The learner's own choices; nothing here is a measurement.
export function BuildALightClock() {
  const [gapIndex, setGapIndex] = useState(3)
  const [speedText, setSpeedText] = useState('0.5')
  const gap = GAP_LADDER[gapIndex]
  const v = speedText.trim() === '' ? NaN : Number(speedText)
  const valid = Number.isFinite(v) && v >= 0 && v < 1
  const c = valid ? lightClockAtGap(gap.gapMetres, v) : null
  const toggle = (active: boolean): CSSProperties => ({ marginRight: '0.5rem', marginBottom: '0.4rem', padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: active ? 'bold' : 'normal', outline: active ? '2px solid #be185d' : 'none' })
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <p style={{ ...small, marginTop: 0 }}>
        <strong>Choose the gap between the mirrors.</strong>{' '}
        {GAP_LADDER.map((r, i) => (
          <button key={r.label} type="button" aria-pressed={gapIndex === i} className="toggle-button" style={toggle(gapIndex === i)} onClick={() => setGapIndex(i)}>
            {r.isThisExperiment ? 'Half a light-second' : r.label}
          </button>
        ))}
      </p>
      <p style={small}>
        <strong>Choose a speed</strong> (a fraction of the speed of light).{' '}
        {SPEED_CHOICES.map((s) => (
          <button key={s} type="button" aria-pressed={valid && v === s} className="toggle-button" style={toggle(valid && v === s)} onClick={() => setSpeedText(s === TWICE ? TWICE.toFixed(3) : String(s))}>
            {s === 0 ? '0 (standing still)' : `${s === TWICE ? TWICE.toFixed(3) : s}c`}
          </button>
        ))}{' '}
        <label>
          or type one (0 up to, not including, 1):{' '}
          <input type="number" step="any" min={0} max={0.999999} value={speedText} onChange={(e) => setSpeedText(e.target.value)} aria-label="Speed as a fraction of the speed of light" style={{ width: '6rem' }} />
        </label>
      </p>
      {c ? (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>
          Standing still, this clock ticks <strong>{ticksPerSecondText(c.ticksPerSecondAtRest)}</strong>: one tick is {oneTickText(c.restTickSeconds)}. Moving sideways at {v}c, the lab sees one tick last{' '}
          <strong>{oneTickText(c.movingTickSeconds)}</strong>, which is <strong>{c.timesLonger.toFixed(3)} times</strong> as long. Choose another gap and watch the ticking rate change but not the number of times longer.
        </p>
      ) : (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>Type a speed from 0 up to (but not including) 1, for example 0.5.</p>
      )}
      <p style={{ ...small, marginBottom: 0 }}>
        These are your own numbers. They are for ideal clocks, with a flash going straight up and down between perfect mirrors, and are not a measurement of any real clock.
      </p>
    </div>
  )
}

// Stop 3: the triangle for a tick exactly twice as long, from the module.
const TW = { width: 520, height: 240 }
function TwiceTriangle() {
  const e = runLightClockExperiment(TWICE)
  const n = halfTripNumbers(e)
  const S = 170 // pixels per light-second
  const a = { x: 70, y: 190 }
  const b = { x: a.x + n.sidewaysHalf * S, y: a.y }
  const c = { x: b.x, y: a.y - n.rise * S }
  return (
    <svg className="narrow-scroll" width={TW.width} height={TW.height} viewBox={`0 0 ${TW.width} ${TW.height}`} style={svgStyle} role="img"
      aria-label={`A right triangle for the trip up of a light clock whose tick lasts twice as long: the clock slides sideways ${n.sidewaysHalf.toFixed(3)} light-seconds, the flash rises ${n.rise}, and the slanted path is ${n.diagonal.toFixed(3)}.`}>
      <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">The trip up when one tick lasts exactly 2 seconds (light-seconds)</text>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#f59e0b" strokeWidth={5} />
      <text x={(a.x + b.x) / 2} y={a.y + 22} fill="#f59e0b" fontSize="12" fontWeight="bold" textAnchor="middle">The clock slides sideways: {n.sidewaysHalf.toFixed(3)}</text>
      <line x1={b.x} y1={b.y} x2={c.x} y2={c.y} stroke="#3b82f6" strokeWidth={5} />
      <text x={b.x + 10} y={(b.y + c.y) / 2 + 4} fill="#3b82f6" fontSize="12" fontWeight="bold">The flash rises: {n.rise}</text>
      <line x1={a.x} y1={a.y} x2={c.x} y2={c.y} stroke="#e6a700" strokeWidth={5} />
      <text x={(a.x + c.x) / 2 - 8} y={(a.y + c.y) / 2 - 8} fill="#e6a700" fontSize="12" fontWeight="bold" textAnchor="end">The slant: {n.diagonal.toFixed(3)}</text>
      <circle cx={a.x} cy={a.y} r={5} fill={TEXT_COLOR} />
      <circle cx={c.x} cy={c.y} r={5} fill={TEXT_COLOR} />
      <text x={14} y={TW.height - 8} fill={MUTED_COLOR} fontSize="11">
        {n.rise} × {n.rise} + {n.sidewaysHalf.toFixed(3)} × {n.sidewaysHalf.toFixed(3)} = {(n.rise * n.rise + n.sidewaysHalf * n.sidewaysHalf).toFixed(3)} = {n.diagonal.toFixed(0)} × {n.diagonal.toFixed(0)}
      </text>
    </svg>
  )
}

export function LightClockFieldGuide() {
  const e = runLightClockExperiment(TWICE)
  const n = halfTripNumbers(e)
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>Build a light clock: a field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops on how the size of a light clock changes its ticking but not how much a moving tick stretches, on real clocks that tick on light, and on where the idea
        has been tested. Like the experiment, these stops keep to a steady speed in a straight line, with no gravity.
      </p>

      <Section n={1} title="Build a light clock">
        <p style={paragraph}>
          Pick the gap between the mirrors and a speed. The gap decides how fast the clock ticks. The speed alone decides how many times longer a moving tick is.
        </p>
        <BuildALightClock />
        <Deeper items={[L.einstein, L.howWork]} />
      </Section>

      <Section n={2} title="Real clocks that tick on light">
        <p style={paragraph}>
          NIST says that in an atomic clock &ldquo;what ticks … are the light waves used to energize atoms&rdquo;, and that its 2010 aluminium-ion clock vibrated &ldquo;over a million billion times per
          second&rdquo;. The best optical clocks use frequencies of light &ldquo;that are visible to the human eye&rdquo;. A clock that counts an atom is <strong>not</strong> a mirror light clock; what they share is a steady
          beat and something that counts it.
        </p>
        <NistClockFigure />
        <Deeper items={[L.optical, L.nist2010]} />
      </Section>

      <Section n={3} title="A tick exactly twice as long">
        <p style={paragraph}>
          A moving tick lasts exactly twice as long as a tick at rest when the clock moves at about {TWICE.toFixed(3)}c. The flash spends 1 second going up the slant, so the slant is 1
          light-second long. The mirror gap is {n.rise}, so the sideways part is √(1 × 1 − {n.rise} × {n.rise}) = √{(1 - n.rise * n.rise).toFixed(2)} ≈ {n.sidewaysHalf.toFixed(3)} light-seconds in that second.
          Try {TWICE.toFixed(3)} as your own speed in Part 2, or in the tool above.
        </p>
        <TwiceTriangle />
        <div style={{ ...small, lineHeight: 1.6 }}>
          <strong>How to read this drawing.</strong> It shows only the <em>trip up</em>, half of one tick, for the imagined giant clock moving at {TWICE.toFixed(3)}c, seen from the lab. All lengths are in
          light-seconds (one light-second is about 300,000 km).
          <br />
          &bull; <strong>The amber side along the bottom</strong> is how far the clock slides sideways while the flash goes up ({n.sidewaysHalf.toFixed(3)}). <strong>The blue side</strong> is how far the flash rises, the mirror gap ({n.rise}).{' '}
          <strong>The yellow slanted side</strong> is the path the flash takes in the lab ({n.diagonal.toFixed(3)}). <strong>The two dots</strong> are where the flash leaves the bottom mirror and where the top mirror has got to when it arrives.
          <br />
          &bull; <strong>The line of sums at the bottom</strong> checks that the three sides fit the right-triangle rule from the experiment.
          <br />
          <strong>A worked moment.</strong> The trip up takes half the tick, {(e.movingTickDuration / 2).toFixed(0)} second, and light goes 1 light-second every second, so the slant is {n.diagonal.toFixed(0)} light-second. The whole tick is the trip up and
          the trip back down, {e.movingTickDuration.toFixed(0)} seconds, twice a rest tick of {e.restTickDuration.toFixed(0)} second.
          <br />
          <strong>What to look for:</strong>
          <LookForList
            items={[
              {
                look: 'the yellow slant beside the blue side',
                means: `the slant is ${n.diagonal.toFixed(0)} light-second long and the flash only rises ${n.rise}: the lab sees the flash go twice as far as it rises.`,
                matters: 'a path twice as long at the same speed of light takes twice as long, which is why this tick lasts 2 seconds.',
              },
              {
                look: 'the amber side',
                means: `the clock slides ${n.sidewaysHalf.toFixed(3)} light-seconds in the 1 second the flash takes to go up, so it moves at ${TWICE.toFixed(3)}c.`,
                matters: 'this is the speed at which a tick lasts exactly twice as long as a tick at rest.',
              },
            ]}
          />
        </div>
        <p style={small}>
          <strong>Where the real picture comes from.</strong> <em>Calculated here</em> for the imagined giant clock. Einstein Online gives the same example as &ldquo;about 86.7 percent&rdquo; of the speed of light; the
          exact value is 0.8660…, so our figure and theirs differ in the last digit. Nothing here was measured.
        </p>
        <Deeper items={[L.einstein]} />
      </Section>

      <Section n={4} title="Where this has been tested">
        <p style={paragraph}>
          NIST says that clocks on aeroplanes, satellites and skyscrapers have been compared with clocks on the ground, and that each test confirmed Einstein&rsquo;s predictions that moving clocks tick more
          slowly than stationary ones. Those tests show <em>that</em> a moving clock counts less; the light clock shows <em>why</em>. They are described in &ldquo;A moving clock&rdquo;, in &ldquo;How long does a muon
          live?&rdquo; (Evidence and Imagination) and in &ldquo;Real Clocks in Orbit&rdquo; (Gravity and Curved Spacetime).
        </p>
        <Deeper items={[L.putting, L.spacePlace]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 7 December 2026 through a tool that summarises each page, so the wording is close to the pages’ own, not guaranteed word for word.
        The “Build a light clock” tool, the twice-as-long triangle and its sums, and the sentence about <em>that</em> and <em>why</em> are our own words and do not come from a page. The NIST 2010 paper itself
        was not read, and no official page that works through the light-clock triangle was found.
      </p>
    </div>
  )
}
