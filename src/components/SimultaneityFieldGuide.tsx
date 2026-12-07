import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  lightDistanceMetres,
  runSimultaneityExperiment,
  simultaneityForBlock,
  SPEED_OF_LIGHT_METRES_PER_SECOND,
  wallSnapshots,
} from '../physics/relativityOfSimultaneityExperiment'
import { REST_LENGTH } from '../physics/lengthContractionExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'
import { LookForList } from './WideBinariesExperiment'
import { plainLength } from './LengthFieldGuide'

// Relativity of Time and Motion, Experiment 7, added detail, interface part B: our own drawing "The flash and the two walls", "Going further" (links)
// and the field guide, shown after the tutor's explanation. Wording approved by the owner on 2026-12-07 ("all defaults"):
// docs/audit/relativity-of-time-and-motion/07-enrichment-draft-wording.md, sections 3.2, 4, 6, 8 and 10.
// Sources read on 2026-12-07 through summarising fetch tools, so quotations are extracts: GPS.gov "Timing Applications" (archive address; last modified
// 5 April 2022): "GPS receivers decode these signals, effectively synchronizing each receiver to the atomic clocks." NIST "Two-Way Satellite Time and
// Frequency Transfer" (updated 15 June 2026): "A full duplex two-way system does not depend on the actual length of the path, provided that the inbound and
// outbound delays are equal." Ashby, "Relativity in the Global Positioning System", Living Reviews in Relativity 6 (2003; revised 21 June 2007), on PubMed
// Central (read to about 100,000 of 124,218 characters): the Sagnac effect "can be regarded as arising from the relativity of simultaneity in a Lorentz
// transformation to a sequence of local inertial frames co-moving with points on the rotating earth"; "Traversing the equator once eastward, the last clock
// in the synchronization path would lag the first clock by 207.4 ns." Einstein 1905, section 1 (Fourmilab, Perrett and Jeffery translation of the 1923
// Methuen edition) and Einstein 1916, chapter 9 (Project Gutenberg #5001, Lawson translation; read to the first 100,000 of 228,357 characters).
// Einstein Online "The definition of 'now'" (2010) and "Elementary Tour, part 3" (no date).
// Our own words, not from a read page: the drawing "The flash and the two walls" and its sums, the "How big is the gap?" tool and its sentences, the
// 62-metre conversion, the equal-trip reading of Einstein's rule and of NIST's sentence, and "nobody has built this block and flash".
// Not linked: the Norton page (Pittsburgh) and others found but not read. Every number comes from the physics module (CLAUDE.md §9). White is only the
// learner's guess (§14), so nothing here is white; the colours are the ones the Part 1 pictures use.

const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

const BACK_LIGHT = '#60a5fa'
const FRONT_LIGHT = '#a78bfa'
const FLASH_COLOR = '#e6a700' // the flash in flight, as in the Part 1 pictures
const REACHED_COLOR = '#4ade80' // an end reached, as in the Part 1 pictures

// Ashby's figure for one loop of the equator, eastward: a published number, not a calculation of ours. The 62 metres is ours (lightDistanceMetres).
export const SAGNAC_EQUATOR_NS = 207.4

const L = {
  now: <ExternalLink href="https://www.einstein-online.info/en/spotlight/now/">Einstein Online: “The definition of ‘now’”</ExternalLink>,
  tour3: <ExternalLink href="https://www.einstein-online.info/en/?p=6554">Einstein Online: “Elementary Tour, part 3: The relativity of space and time”</ExternalLink>,
  paper1905: <ExternalLink href="https://www.fourmilab.ch/etexts/einstein/specrel/www/">Einstein, 1905, “On the Electrodynamics of Moving Bodies” (Fourmilab)</ExternalLink>,
  book1916: <ExternalLink href="https://www.gutenberg.org/files/5001/5001-h/5001-h.htm">Einstein, 1916, “Relativity: The Special and General Theory” (Project Gutenberg)</ExternalLink>,
  twstft: <ExternalLink href="https://www.nist.gov/pml/time-and-frequency-division/time-services/time-transfer">NIST: “Two-Way Satellite Time and Frequency Transfer”</ExternalLink>,
  ashby: <ExternalLink href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5253894">Ashby: “Relativity in the Global Positioning System” (Living Reviews in Relativity)</ExternalLink>,
  gps: <ExternalLink href="https://archive.gps.gov/applications/timing/">GPS.gov: “Timing Applications”</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4). Each opens in a new tab.
export function SimultaneityGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.now, what: 'how we can say that two events in two places are “at the same time” using light signals between clocks set to agree, and why that depends on how you move. It has no train and no equations and is a little abstract. (Max Planck Institute for Gravitational Physics; 2010.)' },
    { link: L.tour3, what: 'a plain page, with a firecracker and an alarm clock a few miles apart, that says observers in different frames can disagree about which events are simultaneous. Only a short passage is about simultaneity. (Max Planck Institute for Gravitational Physics.)' },
    { link: L.paper1905, what: 'section 1 is where Einstein says how two far-apart clocks are to be called “synchronous”: send light from one to the other and back, and set the far clock so that the trip out and the trip back took equal time. It is a translation of a physics paper, so it is hard going, but that section is short. (Free copy by Fourmilab; the 1923 Methuen translation.)' },
    { link: L.book1916, what: 'chapter 9, “The Relativity of Simultaneity”, is Einstein’s own picture of lightning and a moving train, written for general readers of his time. Its lightning strikes the two ends, not a flash from the middle, so it is a similar picture, not the same one. (Project Gutenberg; the Lawson translation.)' },
    { link: L.twstft, what: 'how two labs compare their clocks by sending signals both ways, so that the time the signal takes cancels, provided it takes the same time each way. Fairly plain, with some jargon. (National Institute of Standards and Technology; updated June 2026.)' },
    { link: L.ashby, what: 'the technical paper behind the GPS point in the tutor’s explanation: it lists “relativity of synchronization” among the effects GPS must handle. It is for the curious and is not plain. (Living Reviews in Relativity, 2003; revised 2007.)' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Pages from official and primary sources, read on 7 December 2026. Each opens in a new tab. These pages say that two events can be simultaneous for one observer and not for another, which is why they come only now. No plain NASA, ESA or CERN
        page on the relativity of simultaneity was found.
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

// ---- Our own drawing: "The flash and the two walls" (the lab's view of the Part 1 run, in three stills) ----
const W = 760
const ROW_TOP = 58
const ROW_STEP = 112
const H = ROW_TOP + 3 * ROW_STEP + 24
const ORIGIN_X = 330 // where the flash was released
const PX_PER_LS = 900
const px = (position: number) => ORIGIN_X + position * PX_PER_LS
const WALL_HALF = 20

export function WallsDrawing() {
  const result = runSimultaneityExperiment(0.5)
  const snaps = wallSnapshots(result)
  const v = result.velocity
  const start = snaps[0].state
  const rowTitle: Record<string, string> = {
    start: 'At the start: the flash leaves the middle',
    'back end reached': 'The left flash meets the back end',
    'front end reached': 'The right flash catches the front end',
  }
  const label = `The lab's view of the run at ${v}c, in three stills. ${snaps
    .map((s) => `${rowTitle[s.label]}, at ${s.time.toFixed(3)} seconds`)
    .join('. ')}. The block moves to the right; the back end meets the left flash first, and the right flash needs longer to catch the front end.`
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg className="narrow-scroll" width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          The flash and the two walls (the lab&rsquo;s view, block at {v}c)
        </text>
        <text x={14} y={36} fill={MUTED_COLOR} fontSize="11">
          Three stills of the same run, top to bottom in time. Times are on the lab&rsquo;s clocks.
        </text>
        {snaps.map((snap, i) => {
          const base = ROW_TOP + i * ROW_STEP
          const y = base + 62
          const s = snap.state
          const backX = px(s.backMirrorPosition)
          const frontX = px(s.frontMirrorPosition)
          return (
            <g key={snap.label}>
              <text x={14} y={base} fill={TEXT_COLOR} fontSize="12" fontWeight="bold">
                {rowTitle[snap.label]} &mdash; {snap.time.toFixed(3)} s
              </text>
              <line x1={ORIGIN_X} y1={y - 24} x2={ORIGIN_X} y2={y + 28} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
              {i === 0 && (
                <text x={ORIGIN_X + 6} y={y + 40} fill={MUTED_COLOR} fontSize="10">
                  dashed line: where the flash was released
                </text>
              )}
              <line x1={backX} y1={y} x2={frontX} y2={y} stroke={MUTED_COLOR} strokeWidth={3} />
              {i > 0 && (
                <>
                  <rect x={px(start.backMirrorPosition) - 2} y={y - WALL_HALF} width={4} height={2 * WALL_HALF} fill="none" stroke={BACK_LIGHT} strokeWidth={1} strokeDasharray="2 2" />
                  <rect x={px(start.frontMirrorPosition) - 2} y={y - WALL_HALF} width={4} height={2 * WALL_HALF} fill="none" stroke={FRONT_LIGHT} strokeWidth={1} strokeDasharray="2 2" />
                </>
              )}
              <rect x={backX - 3} y={y - WALL_HALF} width={6} height={2 * WALL_HALF} fill={BACK_LIGHT} />
              <rect x={frontX - 3} y={y - WALL_HALF} width={6} height={2 * WALL_HALF} fill={FRONT_LIGHT} />
              <text x={backX} y={y - WALL_HALF - 6} fill={BACK_LIGHT} fontSize="11" fontWeight="bold" textAnchor="middle">
                back end
              </text>
              <text x={frontX} y={y - WALL_HALF - 6} fill={FRONT_LIGHT} fontSize="11" fontWeight="bold" textAnchor="middle">
                front end
              </text>
              <circle cx={px(s.leftPulsePosition)} cy={y} r={7} stroke="#f1f5f9" strokeWidth={1.5} fill={s.backEventFired ? REACHED_COLOR : FLASH_COLOR} />
              <circle cx={px(s.rightPulsePosition)} cy={y} r={7} stroke="#f1f5f9" strokeWidth={1.5} fill={s.frontEventFired ? REACHED_COLOR : FLASH_COLOR} />
              {i === 0 && (
                <text x={frontX + 22} y={y + 4} fill={MUTED_COLOR} fontSize="11">
                  block moves right &rarr; {v}c
                </text>
              )}
              {i > 0 && (
                <text x={ORIGIN_X + 6} y={y + 40} fill={MUTED_COLOR} fontSize="10">
                  dotted outlines: where the walls started
                </text>
              )}
            </g>
          )
        })}
        <text x={W - 14} y={H - 6} fill={MUTED_COLOR} fontSize="10" textAnchor="end">
          orange dot: the flash, still travelling &middot; green dot: the flash has reached an end
        </text>
      </svg>
      <WallsCaption />
    </figure>
  )
}

function WallsCaption() {
  const r = runSimultaneityExperiment(0.5)
  const half = r.labLength / 2
  const v = r.velocity
  return (
    <figcaption style={captionStyle}>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>How to read this drawing.</strong> It is the lab&rsquo;s view of the same run as Part 1, in three still pictures, from top to bottom in time. The <strong>block</strong> moves to the right at {v}c: its{' '}
        <span style={{ color: BACK_LIGHT, fontWeight: 'bold' }}>back end</span> (blue) is on the left and its <span style={{ color: FRONT_LIGHT, fontWeight: 'bold' }}>front end</span> (purple) is on the right, with a grey line
        for the block between them. The <strong>dashed line</strong> marks where the flash was released. The <strong>orange dots</strong> are the two parts of the flash, going out from there at the speed of light, and a dot turns{' '}
        <strong>green</strong> when it reaches an end, and stays where it was when it got there. The <strong>dotted outlines</strong> show where each end started, so you can see how far it has moved. Times are on the lab&rsquo;s clocks, in seconds.
      </p>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>A worked moment.</strong> In the lab the block is {r.labLength.toFixed(3)} light-seconds long, so each end starts {half.toFixed(4)} light-seconds from the middle. The back end moves toward the flash, so the two close the gap at
        (1 + {v}) = {(1 + v).toFixed(1)} light-seconds every second: {half.toFixed(4)} &divide; {(1 + v).toFixed(1)} = {r.backEventLabTime.toFixed(3)} s. The front end moves away, so the flash gains on it at (1 &minus; {v}) ={' '}
        {(1 - v).toFixed(1)} light-seconds every second: {half.toFixed(4)} &divide; {(1 - v).toFixed(1)} = {r.frontEventLabTime.toFixed(3)} s.
      </p>
      <p style={{ margin: '0 0 0.25rem' }}>
        <strong>What to look for.</strong>
      </p>
      <LookForList
        items={[
          {
            look: 'the back end (blue) in the second picture, against its dotted outline',
            means: `it has moved toward the flash, so the left flash reaches it after only ${r.backEventLabTime.toFixed(3)} s`,
            matters: 'this is the lab’s reason for finding the back end reached first',
          },
          {
            look: 'the front end (purple) in the third picture, against its dotted outline',
            means: `it has moved away from the flash, so the right flash needs ${r.frontEventLabTime.toFixed(3)} s to catch it`,
            matters: 'the same flash and the same speed of light give two different times in the lab',
          },
          {
            look: 'the left and right orange dots in the first picture',
            means: 'they leave together and go the same distance every second',
            matters: 'the lab is not saying the flash is faster one way: it is the ends that move',
          },
        ]}
      />
      <p style={{ margin: '0.5rem 0 0' }}>
        <strong>Where the real picture comes from.</strong> <strong>Calculated here</strong>, from the same module as Part 1 (the block&rsquo;s length from &ldquo;Does motion change length?&rdquo; and the speed {v}c).{' '}
        <strong>Imagined for the question:</strong> the block and the flash. <strong>Measured:</strong> nothing.
      </p>
    </figcaption>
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

// A time in seconds, in plain units, to three significant figures (the tool shows nanoseconds, billionths of a second, for small blocks).
export function plainTime(seconds: number): string {
  const unit = (n: number, one: string, many: string) => `${n.toLocaleString('en-US')} ${n === 1 ? one : many}`
  if (seconds === 0) return '0 seconds'
  if (seconds >= 0.1) return unit(parseFloat(seconds.toPrecision(3)), 'second', 'seconds')
  if (seconds >= 1e-4) return unit(parseFloat((seconds * 1e3).toPrecision(3)), 'millisecond', 'milliseconds')
  if (seconds >= 1e-7) return unit(parseFloat((seconds * 1e6).toPrecision(3)), 'microsecond', 'microseconds')
  return unit(parseFloat((seconds * 1e9).toPrecision(3)), 'nanosecond', 'nanoseconds')
}

const BLOCKS = [
  { id: 'stick', label: 'A 1-metre stick', metres: 1 },
  { id: 'car', label: 'A 20-metre train car', metres: 20 },
  { id: 'page', label: 'This page’s block (half a light-second)', metres: REST_LENGTH * SPEED_OF_LIGHT_METRES_PER_SECOND },
] as const
const SPEED_CHOICES = [0.1, 0.5, 0.9]

// Stop 2's interactive element: the gap between the two arrivals, for any block and speed, in the lab's frame. The learner's own choices; nothing
// here is a measurement of any real object.
export function HowBigIsTheGap() {
  const [blockIndex, setBlockIndex] = useState(0)
  const [speedText, setSpeedText] = useState('0.5')
  const block = BLOCKS[blockIndex]
  const v = speedText.trim() === '' ? NaN : Number(speedText)
  const valid = Number.isFinite(v) && v >= 0 && v < 1
  const run = valid ? simultaneityForBlock(block.metres, v) : null
  const toggle = (active: boolean): CSSProperties => ({ marginRight: '0.5rem', marginBottom: '0.4rem', padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: active ? 'bold' : 'normal', outline: active ? '2px solid #be185d' : 'none' })
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <p style={{ ...small, marginTop: 0 }}>
        <strong>Choose a block.</strong>{' '}
        {BLOCKS.map((b, i) => (
          <button key={b.id} type="button" aria-pressed={blockIndex === i} className="toggle-button" style={toggle(blockIndex === i)} onClick={() => setBlockIndex(i)}>
            {b.label}
          </button>
        ))}
      </p>
      <p style={small}>
        <strong>Choose a speed</strong> (a fraction of the speed of light).{' '}
        {SPEED_CHOICES.map((s) => (
          <button key={s} type="button" aria-pressed={valid && v === s} className="toggle-button" style={toggle(valid && v === s)} onClick={() => setSpeedText(String(s))}>
            {s}c
          </button>
        ))}{' '}
        <label>
          or type one (0 up to, not including, 1):{' '}
          <input type="number" step="any" min={0} max={0.999999} value={speedText} onChange={(e) => setSpeedText(e.target.value)} aria-label="Speed as a fraction of the speed of light" style={{ width: '6rem' }} />
        </label>
      </p>
      {run !== null ? (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>
          At rest the block is <strong>{plainLength(block.metres)}</strong> long. Moving along its own length at {v}c, the lab measures it as <strong>{plainLength(run.labLengthMetres)}</strong>. A flash from its middle reaches the back end after{' '}
          <strong>{plainTime(run.backEventSeconds)}</strong> and the front end after <strong>{plainTime(run.frontEventSeconds)}</strong> on the lab&rsquo;s clocks, a gap of <strong>{plainTime(run.gapSeconds)}</strong>
          {run.gapSeconds === 0 ? ': at rest, both ends are reached together.' : '. The block’s own clocks put the two together, with no gap.'} Choose a longer block, or a faster speed, and watch the gap grow.
        </p>
      ) : (
        <p style={{ ...paragraph, fontSize: '0.875rem' }}>Type a speed from 0 up to (but not including) 1, for example 0.5.</p>
      )}
      <p style={{ ...small, marginBottom: 0 }}>
        A nanosecond is a billionth of a second. These are your own numbers. They are for an ideal block as in this page and are not a measurement of any real object.
      </p>
    </div>
  )
}

export function SimultaneityFieldGuide() {
  const lightMetres = lightDistanceMetres(SAGNAC_EQUATOR_NS * 1e-9)
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>How big is the gap? A field guide</h3>
      <p style={paragraph}>
        Optional. Four short stops: the run drawn in three stills, how big the gap is for any block and speed, how real clocks far apart are set to agree, and where this goes next. Like the experiment, these stops keep to a steady speed in a straight line, with no gravity.
      </p>

      <Section n={1} title="The flash and the two walls">
        <p style={paragraph}>The lab&rsquo;s view of the run you watched in Part 1, drawn as three stills, so you can see why the back end is reached first.</p>
        <WallsDrawing />
        <Deeper items={[L.book1916]} />
      </Section>

      <Section n={2} title="How big is the gap?">
        <p style={paragraph}>
          Pick a block and a speed. The gap between the two arrivals, on the lab&rsquo;s clocks, grows with the length of the block and grows quickly as the speed nears the speed of light.
        </p>
        <HowBigIsTheGap />
        <Deeper items={[L.now, L.tour3]} />
      </Section>

      <Section n={3} title="Real clocks">
        <p style={paragraph}>
          GPS.gov says &ldquo;GPS receivers decode these signals, effectively synchronizing each receiver to the atomic clocks.&rdquo; NIST says two labs compare clocks by sending signals both ways, and that this &ldquo;does not depend on the actual length of the path,
          provided that the inbound and outbound delays are equal.&rdquo; That &ldquo;equal both ways&rdquo; is the rule Einstein used in 1905 (our reading). Ashby&rsquo;s paper says that going once round the equator eastward, &ldquo;the last clock in the synchronization
          path would lag the first clock by {SAGNAC_EQUATOR_NS} ns&rdquo;. Light goes about 0.3 metres every nanosecond, so that is about <strong>{lightMetres.toFixed(0)} metres</strong> of light travel (our sum). <strong>A limit worth saying:</strong> that is a rotating Earth, not a block
          with a flash, and nobody has built this block and flash. It is an effect of the same idea, worked out by calculation.
        </p>
        <Deeper items={[L.gps, L.twstft, L.ashby]} />
      </Section>

      <Section n={4} title="Where this goes next">
        <p style={paragraph}>
          We found each time by calculation. How to draw all of this on one picture is the next chapter, &ldquo;Drawing Spacetime&rdquo;. How a moving observer&rsquo;s whole line of &ldquo;now&rdquo; tilts is &ldquo;Same Time, Different Line&rdquo;. What it does to a pair of twins is &ldquo;The
          Twin Paradox&rdquo;. The balance of GPS&rsquo;s other two effects is in &ldquo;Real Clocks in Orbit&rdquo; (Gravity and Curved Spacetime).
        </p>
        <Deeper items={[L.paper1905, L.book1916]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 7 December 2026 through tools that summarise each page, so the wording is close to the pages&rsquo; own, not guaranteed word for word. Einstein&rsquo;s 1916 chapter and Ashby&rsquo;s paper were read in
        part (the first 100,000 characters of each). The drawing &ldquo;The flash and the two walls&rdquo;, the &ldquo;How big is the gap?&rdquo; tool and its sentences, the {lightMetres.toFixed(0)}-metre conversion, the reading of NIST&rsquo;s sentence as Einstein&rsquo;s rule, and the sentence
        that nobody has built this block and flash are our own words and do not come from a page. No plain NASA, ESA or CERN page on the relativity of simultaneity was found, and a University of Pittsburgh page on it was not read in full, so it is not linked.
      </p>
    </div>
  )
}
