import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  GUIDE_SPEED_BUTTONS,
  GUIDE_SPEED_SLIDER,
  GW170817_JET,
  M87_HST1_MEASUREMENTS,
  NRAO_1994,
  V838_MON,
  closedFormImageSpeed,
  daysBetweenDates,
  imageSpeedRow,
  realSpeedForImageSpeed,
  v838ApparentEdgeSpeed,
} from '../physics/seeingThePast'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry, Experiment 4: "The seeing the past field guide" (Step 10, 19 December 2026), shown after the tutor's explanation so that it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/spacetime-geometry/04-fieldguide-draft-wording.md (owner's standing "approve all defaults", 15 December 2026).
// Every number comes from the physics module (CLAUDE.md §9). It does not teach aberration, the Doppler shift or what a fast object looks like (Spacetime Geometry 7 to 10).
// Sources read on 19 December 2026 through a helper: NASA, "Hubble Watches Light from Mysterious Erupting Star Reverberate Through Space" (26 March 2003) and "Light Echo from Star
// V838 Monocerotis" (image page; credit "NASA, ESA and H.E. Bond (STScI)"); NASA's media usage guidelines (updated 27 Oct 2026). Earlier (2 December 2026): the sources of tutor points 7 to 10.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' } as const
const plain = (n: number, digits = 2) => String(Number(n.toPrecision(digits)))
const signed = (n: number) => `${plain(n, 3)}c`

const TOWARD = '#2dd4bf'
const AWAY = '#60a5fa'
const LIGHT = '#fbbf24'
const TRIAL = '#f472b6'

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'summary' | 'debated' }) {
  const text =
    kind === 'measured' ? 'Real measurements and records, as published' : kind === 'page-numbers' ? 'Figures calculated on this page' : kind === 'debated' ? 'Still debated, or still open' : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own picture, "How fast does the image move, for every real speed?" ----
const C = { left: 80, right: 700, top: 64, bottom: 394, maxSpeed: 0.9, maxImage: 9 }
const cx = (speed: number) => C.left + (speed / C.maxSpeed) * (C.right - C.left)
const cy = (image: number) => C.bottom - (image / C.maxImage) * (C.bottom - C.top)

function curvePath(direction: 'approaching' | 'receding'): string {
  const points: string[] = []
  for (let v = 0.01; v <= C.maxSpeed + 1e-9; v += 0.01) points.push(`${points.length === 0 ? 'M' : 'L'}${cx(v).toFixed(1)},${cy(closedFormImageSpeed(direction, v)).toFixed(1)}`)
  return points.join(' ')
}

function ImageSpeedPicture({ speed }: { speed: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const row = imageSpeedRow(speed)
  const half = realSpeedForImageSpeed('approaching', 1)!
  const alt = `A chart. Across the bottom: the spaceship's real speed, from 0 to 0.9 times the speed of light. Up the side: the speed of its image, from 0 to 9 times the speed of light. A teal curve for a spaceship coming toward the lab rises steeply and crosses an amber line marking the speed of light at a real speed of ${half}. A blue curve for one going away stays low, below a dashed diagonal where the image speed equals the real speed. At your trial speed of ${signed(speed)} the toward image moves at ${signed(row.approaching)} and the away image at ${signed(row.receding)}.`
  const xTicks = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]
  const yTicks = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]
  return (
    <svg viewBox="0 0 760 486" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">How fast does the image move, for every real speed?</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here, from straight-line motion and the light’s travel time. Speeds are in units of c, the speed of light.</text>
      {xTicks.map((v) => (
        <g key={v}>
          <line x1={cx(v)} y1={C.top} x2={cx(v)} y2={C.bottom} stroke="#1e293b" />
          <text x={cx(v)} y={C.bottom + 15} fill={muted} fontSize={10} textAnchor="middle">{v}</text>
        </g>
      ))}
      {yTicks.map((i) => (
        <g key={i}>
          <line x1={C.left} y1={cy(i)} x2={C.right} y2={cy(i)} stroke="#1e293b" />
          <text x={C.left - 6} y={cy(i) + 3} fill={muted} fontSize={10} textAnchor="end">{i}</text>
        </g>
      ))}
      <text x={(C.left + C.right) / 2} y={C.bottom + 36} fill={muted} fontSize={11} textAnchor="middle">the spaceship’s real speed (times c)</text>
      <text x={16} y={(C.top + C.bottom) / 2} fill={muted} fontSize={11} textAnchor="middle" transform={`rotate(-90 16 ${(C.top + C.bottom) / 2})`}>the speed of its image (times c)</text>
      <line x1={cx(0)} y1={cy(0)} x2={cx(0.9)} y2={cy(0.9)} stroke={muted} strokeDasharray="4 5" />
      <line x1={C.left} y1={cy(1)} x2={C.right} y2={cy(1)} stroke={LIGHT} strokeWidth={2} />
      <text x={C.left + 6} y={cy(1) - 7} fill={LIGHT} fontSize={11} fontWeight="bold">an image moving at the speed of light</text>
      <path d={curvePath('approaching')} fill="none" stroke={TOWARD} strokeWidth={3} />
      <path d={curvePath('receding')} fill="none" stroke={AWAY} strokeWidth={3} />
      <text x={cx(0.7) + 10} y={cy(0.7 / 0.3) + 4} fill={TOWARD} fontSize={11} fontWeight="bold">coming toward the lab</text>
      <circle cx={cx(half)} cy={cy(1)} r={5} fill="none" stroke={LIGHT} strokeWidth={2} />
      <text x={cx(half) + 8} y={cy(1) + 20} fill={LIGHT} fontSize={10}>real speed {half}c gives an image at c</text>
      <line x1={cx(speed)} y1={C.top} x2={cx(speed)} y2={C.bottom} stroke={TRIAL} strokeWidth={2} strokeDasharray="2 4" />
      <text x={cx(speed) + (speed > 0.7 ? -6 : 6)} y={C.top + 12} fill={TRIAL} fontSize={11} fontWeight="bold" textAnchor={speed > 0.7 ? 'end' : 'start'}>your trial speed: {signed(speed)}</text>
      <circle cx={cx(speed)} cy={cy(row.approaching)} r={6} fill={TOWARD} stroke="#0f172a" strokeWidth={1.5} />
      <circle cx={cx(speed)} cy={cy(row.receding)} r={6} fill={AWAY} stroke="#0f172a" strokeWidth={1.5} />
      <circle cx={C.left + 4} cy={440} r={5} fill={TOWARD} />
      <text x={C.left + 14} y={444} fill={text} fontSize={11}>image of a spaceship coming toward the lab</text>
      <circle cx={C.left + 270} cy={440} r={5} fill={AWAY} />
      <text x={C.left + 280} y={444} fill={text} fontSize={11}>image of one going away</text>
      <line x1={C.left + 440} y1={440} x2={C.left + 466} y2={440} stroke={TRIAL} strokeWidth={2} strokeDasharray="2 4" />
      <text x={C.left + 472} y={444} fill={text} fontSize={11}>your trial speed</text>
      <line x1={C.left} y1={464} x2={C.left + 26} y2={464} stroke={muted} strokeDasharray="4 5" />
      <text x={C.left + 34} y={468} fill={text} fontSize={11}>image speed = real speed</text>
      <line x1={C.left + 270} y1={464} x2={C.left + 296} y2={464} stroke={LIGHT} strokeWidth={2} />
      <text x={C.left + 304} y={468} fill={text} fontSize={11}>the speed of light</text>
    </svg>
  )
}

function ImageSpeedSection() {
  const [speed, setSpeed] = useState<number>(GUIDE_SPEED_SLIDER.start)
  const row = imageSpeedRow(speed)
  const rows = [...GUIDE_SPEED_BUTTONS].map((v) => imageSpeedRow(v))
  const half = realSpeedForImageSpeed('approaching', 1)!
  const six = imageSpeedRow(0.6)
  const nine = imageSpeedRow(0.9)
  const isOn = (v: number) => Math.abs(speed - v) < 1e-9
  return (
    <>
      <p style={paragraph}>
        On the page, one spaceship at 0.6c came toward the lab and its image seemed to move at 1.5c. Here are all the speeds at once, toward and away. (A daily-life comparison: postcards. A friend walking toward you posts a card every minute. Each card has a shorter trip than the one before, so the cards reach you bunched together; a friend walking away sends cards that arrive spread out. Light does the same with the picture.)
      </p>
      <ImageSpeedPicture speed={speed} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is the spaceship’s real speed. <strong>Up the side</strong> is the speed of its image, the speed at which the seen position changes. Both are in units of c, the speed of light.</li>
          <li><strong>The teal curve</strong> is a spaceship coming toward the lab: its image speed is v ÷ (1 − v). <strong>The blue curve</strong> is one going away: v ÷ (1 + v). <strong>The dashed diagonal</strong> is where the image would move at the real speed; <strong>the amber line</strong> is the speed of light.</li>
          <li><strong>The pink dotted line and the two dots</strong> follow the slider: the real speed you choose, and the image speeds it gives toward (teal) and away (blue). <strong>The small amber ring</strong> marks where the teal curve crosses the amber line.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> At 0.6c: toward, 0.6 ÷ (1 − 0.6) = {plain(six.approaching)}c; away, 0.6 ÷ (1 + 0.6) = {plain(six.receding, 3)}c. At 0.9c: toward, 0.9 ÷ 0.1 = {plain(nine.approaching)}c; away, 0.9 ÷ 1.9 = {plain(nine.receding)}c. The toward image reaches the speed of light when v ÷ (1 − v) = 1, that is v = {half}c.
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The teal curve crossing the amber line.', means: `At a real speed of ${half}c the toward image moves at exactly c. Above that, as at your trial speed of ${signed(speed)}, it moves at ${signed(row.approaching)}.`, matters: 'An image can seem to move faster than light while nothing moves that fast. This is the illusion the tutor’s real jets show.' },
            { look: 'The blue curve against the dashed diagonal.', means: `A spaceship going away always has an image slower than itself: at ${signed(speed)} its image moves at ${signed(row.receding)}. Even at 0.9c the image moves at only ${plain(nine.receding)}c.`, matters: 'The same delay that speeds up an approaching image slows a receding one. Neither is the spaceship’s speed.' },
            { look: 'How the teal curve climbs as the real speed nears c.', means: 'The image speed grows without limit: 9c at 0.9c, and more beyond. The real speed never changes.', matters: 'The image’s speed is not the speed of anything that moves, so the speed limit does not apply to it. Nothing travels along the image (tutor point 5).' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Calculated here:</em> both curves and every dot, from straight-line motion plus the light’s travel time, with no relativity (the page’s own model). <em>Measured:</em> nothing on this picture. <em>Imagined for the question:</em> the spaceship and the speed you choose. <em>Not claimed:</em> that real objects move straight at the viewer; real jets are at an angle, where the formula differs (tutor point 8).
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a speed (trial values)</p>
        <div role="group" aria-label="Choose the spaceship's real speed" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {GUIDE_SPEED_BUTTONS.map((v) => (
            <button key={v} type="button" onClick={() => setSpeed(v)} aria-pressed={isOn(v)} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: isOn(v) ? 'bold' : 'normal', border: isOn(v) ? `2px solid ${TRIAL}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {v}c
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Real speed: <strong>{signed(speed)}</strong>
          <input
            type="range"
            min={GUIDE_SPEED_SLIDER.min}
            max={GUIDE_SPEED_SLIDER.max}
            step={GUIDE_SPEED_SLIDER.step}
            value={speed}
            onChange={(e) => setSpeed(Math.round(Number(e.target.value) * 100) / 100)}
            aria-label="Trial real speed of the spaceship as a fraction of the speed of light, from 0 to 0.9"
            style={{ display: 'block', width: '100%', maxWidth: '520px' }}
          />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          Coming toward the lab, its image moves at <strong>{signed(row.approaching)}</strong> ({plain(row.approachingTimes)} times the real speed); going away, at <strong>{signed(row.receding)}</strong> ({plain(row.recedingTimes)} times the real speed).
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values. They use this page’s own model and do not say a real spaceship moves like this.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Four real speeds, and your trial speed: how fast the image moves</caption>
          <thead>
            <tr>
              <th style={cell}>Real speed</th>
              <th style={cell}>Image, coming toward</th>
              <th style={cell}>Image, going away</th>
              <th style={cell}>Toward: faster than light?</th>
            </tr>
          </thead>
          <tbody>
            {[...rows, { ...row, speed }].map((r, i) => (
              <tr key={`${r.speed}-${i}`}>
                <td style={cell}>{i === rows.length ? `${signed(r.speed)} (yours)` : signed(r.speed)}</td>
                <td style={cell}>{signed(r.approaching)}</td>
                <td style={cell}>{signed(r.receding)}</td>
                <td style={{ ...cell, fontWeight: 'bold' }}>{r.approaching > 1 + 1e-9 ? 'Yes' : r.approaching >= 1 - 1e-9 ? 'Exactly' : 'No'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, the image speeds for a spaceship moving toward and away from the lab. <strong>What it means</strong>: a spaceship coming toward the lab has an image faster than light from a real speed of more than {half}c on; one going away never does (its image speed is always under 1c). <strong>Why it matters</strong>: it turns the page’s single case into the whole picture, and shows the speed limit is a limit on things, not on what an image seems to do. These are our calculations.
      </p>
    </>
  )
}

// ---- Section 3: NASA's Hubble pictures of the light echo from V838 Monocerotis ----
function NasaEcho() {
  const days = daysBetweenDates(V838_MON.firstFrame, V838_MON.lastFrame)
  const speed = v838ApparentEdgeSpeed()
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/spacetime-geometry/v838-mon-light-echo-nasa-esa-bond.jpg`}
        alt="Four square photographs arranged two by two, dated May 20, September 2, October 28 and December 17, 2002. Each shows a red star at the centre of a glowing ring and haze of pale, golden dust on a black background with a few blue stars. From the first photograph to the last, the glowing ring grows bigger and shows more dark gaps and swirls."
        width={1280}
        height={1600}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', width: '460px', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>A light echo, photographed by Hubble.</strong> NASA says this is the star V838 Monocerotis, “about 20,000 light-years” away, and that “from the first to last image the apparent diameter of the nebula appears to balloon from 4 to 7 light-years. This gives the illusion that the dust is expanding into space faster than the speed of light.”
        <br />
        <em>Credit: NASA, ESA and H.E. Bond (STScI). NASA’s page prints no licence. NASA’s media usage guidelines say its content is “generally not subject to copyright in the United States” and may be used for educational purposes if NASA is acknowledged as the source; we keep the credit line in full. ESA is also credited, and ESA/Hubble’s licence page could not be fetched today (it was read on 2 December 2026 for another Hubble picture: CC BY 4.0). We used a 1,280-pixel version, otherwise unaltered.</em>
        <br />
        <strong>How to read this picture.</strong> This is a real set of photographs, not a drawing. <strong>The four panels</strong> are four dates in 2002, from the first (top left) to the last (bottom right). <strong>The red star at the centre</strong> is V838 Monocerotis, which had flared up. <strong>The glowing ring and haze</strong> are dust around it, lit up by the light of that flare. <strong>The blue stars with spikes</strong> are other stars. NASA says the light of the flash “is reflected to Earth” by the dust, so it “arrives at Earth months after light coming directly toward Earth from the star itself”; that is why this is called an echo.
        <br />
        <strong>A worked moment.</strong> The first and last panels are {days} days apart ({plain(days / 365.25, 3)} years). The lit ring grows from {V838_MON.firstDiameterLightYears} to {V838_MON.lastDiameterLightYears} light-years across, so its edge moves out by half of that growth, {plain((V838_MON.lastDiameterLightYears - V838_MON.firstDiameterLightYears) / 2)} light-years, in {plain(days / 365.25, 3)} years: about {plain(speed)} light-years a year, or about {plain(speed)} times the speed of light (our arithmetic; NASA’s sizes are rounded, and we are assuming its “first” and “last” images are the first and last panels here, so treat the figure as rough). NASA says the dust itself is not moving: “the dust shells are not expanding at all”.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the size of the glowing ring in the four panels. <strong>What it means:</strong> its edge seems to spread at more than light’s speed. <strong>Why it matters:</strong> it is the page’s result in a real picture: an image can seem to move faster than light while nothing moves that fast.
        <br />
        &bull; <strong>Look at</strong> the red star at the centre in every panel. <strong>What it means:</strong> the star itself stays put; what changes is which dust the flash’s light has reached and bounced back to us. <strong>Why it matters:</strong> what we see in each photograph is built from light with different delays, so a picture of the sky is not a snapshot of one moment (NASA: “continuously changing cross-sections”).
        <br />
        &bull; <strong>Look at</strong> the dates. <strong>What it means:</strong> the same event is being seen again and again, months apart. <strong>Why it matters:</strong> reading any astronomical picture needs the light’s travel time, which is what the page’s calculations do.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> the photographs, their dates, “about 20,000 light-years” and the sizes “4 to 7 light-years” (NASA). <em>Calculated here:</em> the 211 days and the edge’s apparent speed. <em>Not claimed:</em> that the page’s spaceship formula (v ÷ (1 − v)) gives this ring’s speed; an echo has a different geometry, and this guide does not derive it.
      </figcaption>
    </figure>
  )
}

const LINKS = [
  { href: 'https://science.nasa.gov/missions/hubble/hubble-watches-light-from-mysterious-erupting-star-reverberate-through-space', label: 'NASA: “Hubble Watches Light from Mysterious Erupting Star Reverberate Through Space” (26 March 2003)', what: 'the release behind the opening: the star about 20,000 light-years away, and the reflected light that “arrives at Earth months after” the direct light.' },
  { href: 'https://science.nasa.gov/asset/hubble/light-echo-from-star-v838-monocerotis/', label: 'NASA: “Light Echo from Star V838 Monocerotis” (image page)', what: 'the four pictures above, with NASA’s caption (“the illusion that the dust is expanding into space faster than the speed of light”) and the credit line.' },
  { href: 'https://www.nasa.gov/nasa-brand-center/images-and-media/', label: 'NASA: media usage guidelines', what: 'the rules for reusing NASA’s pictures, including the credit; the picture above follows them.' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '31 Aug 1994', what: 'NRAO announces a blob in GRS 1915+105 apparently moving at 125 percent of light speed, really at 92 percent (tutor point 8).', src: 'NRAO' },
    { when: 'Jan 2002', what: 'The star V838 Monocerotis flares to about 600,000 times the Sun’s brightness.', src: 'NASA' },
    { when: '20 May to 17 Dec 2002', what: 'Hubble photographs the light echo four times; the ring seems to balloon from 4 to 7 light-years across.', src: 'NASA' },
    { when: '26 Mar 2003', what: 'NASA releases the pictures.', src: 'NASA' },
    { when: 'Jan 2026', what: 'A paper (arXiv 2601.18893, dated by its number) reports Hubble speeds for the knot HST-1 of the M87 jet far lower than earlier ones (tutor point 9).', src: 'arXiv' },
  ]
  return (
    <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
        <tbody>
          {items.map((t) => (
            <tr key={t.when}>
              <td style={{ ...cell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t.when}</td>
              <td style={cell}>{t.what}</td>
              <td style={{ ...cell, color: 'var(--text-muted)' }}>{t.src}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function SeeingThePastFieldGuide() {
  const six = imageSpeedRow(0.6)
  const lowest = M87_HST1_MEASUREMENTS[3]
  const highest = M87_HST1_MEASUREMENTS[2]
  return (
    <div style={{ padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)', margin: '1.5rem 2rem 0' }} data-testid="seeing-the-past-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The seeing the past field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You found that what you see is the light that reaches you now, so a moving object is not where it looks, and its image moves at another speed. This guide shows every speed at once, sorts popular ideas into myth, fact and open question,
        and says where the sources and this page’s numbers differ. Seven short sections, with a picture of our own, a slider, a table and Hubble’s photographs of a light echo. Every item is marked as a measurement, a calculation made on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Claim</th>
              <th style={cell}>Verdict</th>
              <th style={cell}>In plain words</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“A telescope shows an object where it is right now.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>It shows the light that left earlier. For a spaceship at 0.6c coming toward the lab, the image moves at {plain(six.approaching)}c though the ship moves at 0.6c (our calculation).</td>
            </tr>
            <tr>
              <td style={cell}>“An object coming toward you looks faster, and one going away looks slower.”</td>
              <td style={cell}><strong>Fact, in this page’s model</strong></td>
              <td style={cell}>For straight-line motion: v ÷ (1 − v) toward, v ÷ (1 + v) away. Real jets are at an angle, where the numbers differ (tutor point 8).</td>
            </tr>
            <tr>
              <td style={cell}>“If something looks like it is moving faster than light, it really is.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA on V838 Monocerotis: the faster-than-light expansion is “the illusion”; “in reality the dust shells are not expanding at all”. NASA on a real jet: “nothing can exceed the speed of light, so this ‘superluminal’ motion is an illusion”.</td>
            </tr>
            <tr>
              <td style={cell}>“A light echo means the star exploded again.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: light from one outburst “travels to the dust and then is reflected to Earth”, so it arrives “months after” the direct light. It is the same flash, seen again by another path.</td>
            </tr>
            <tr>
              <td style={cell}>“The dust around V838 Monocerotis is rushing outward.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA: it “is simply the light from the stellar flash that is sweeping out into the nebula”.</td>
            </tr>
            <tr>
              <td style={cell}>“An image at the speed of light needs a real speed of exactly c.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>For a spaceship coming straight at us, a real speed of only {realSpeedForImageSpeed('approaching', 1)}c gives an image at c (our calculation).</td>
            </tr>
            <tr>
              <td style={cell}>“We know how fast the blobs in the M87 jet really move.”</td>
              <td style={cell}><strong>Still open</strong></td>
              <td style={cell}>Papers disagree on the knot HST-1: from {lowest.apparentC} ± {lowest.plusMinus}c (Hubble, 2026) to {highest.apparentC} ± {highest.plusMinus}c (Chandra, 2024), as in tutor point 9. The page does not choose.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How fast does the image move, for every real speed?">
        <Label kind="page-numbers" />
        <ImageSpeedSection />
      </Section>

      <Section n={3} title="A light echo, photographed by Hubble">
        <Label kind="measured" />
        <p style={paragraph}>The opening of this page was about this star. Here are NASA’s four photographs of its echo, with the numbers that go with them.</p>
        <NasaEcho />
      </Section>

      <Section n={4} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read or on the picture itself.</p>
      </Section>

      <Section n={5} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={cell}>The echo’s ring grows from about 4 to 7 light-years across between the first and last pictures</td><td style={cell}>NASA’s image page; the pictures</td><td style={cell}><strong>Published by NASA</strong>; rounded</td></tr>
            <tr><td style={cell}>The ring’s edge seems to move at about {plain(v838ApparentEdgeSpeed())} times light’s speed</td><td style={cell}>This page’s arithmetic on NASA’s sizes and the pictures’ dates</td><td style={cell}><strong>Our rough calculation</strong>; NASA gives no speed</td></tr>
            <tr><td style={cell}>The dust is not expanding</td><td style={cell}>NASA’s image page</td><td style={cell}><strong>Published by NASA</strong></td></tr>
            <tr><td style={cell}>An image’s speed is v ÷ (1 − v) toward and v ÷ (1 + v) away</td><td style={cell}>This page’s model: straight-line motion and the light’s travel time</td><td style={cell}><strong>Our calculation</strong>; exact inside the model</td></tr>
            <tr><td style={cell}>The real speed of the M87 jet’s knot</td><td style={cell}>Five measurements in three decades (tutor point 9)</td><td style={cell}><strong>Disputed</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>NASA’s two pages.</strong> The release explains the echo (the reflected light arrives months later); its image page says the ring “appears to balloon” faster than light and that the dust is not moving. The release text we read has no faster-than-light statement; the image page does.</li>
          <li><strong>The 2.6 times.</strong> It rests on NASA’s rounded sizes (4 and 7 light-years) and on taking NASA’s “first” and “last” images to be the 20 May and 17 December panels. NASA states no speed.</li>
          <li><strong>The licence.</strong> NASA’s page prints none; the credit includes ESA. We rely on NASA’s media usage guidelines (read on 19 December 2026) and the CC BY 4.0 read on ESA/Hubble’s page on 2 December for another picture. ESA/Hubble’s page itself returned an error when tried again today.</li>
          <li><strong>The jet’s speed.</strong> {NRAO_1994.apparentC * 100} percent apparent and {NRAO_1994.realBeta * 100} percent real (NRAO, 1994) is a pair of figures with no angle given; NASA’s neutron-star jet is “at least” {GW170817_JET.leastBeta * 100} percent. The five knot measurements of tutor point 9 disagree; this guide does not resolve it.</li>
          <li><strong>Echo against spaceship.</strong> The page’s model is a spaceship moving straight along our line of sight. An echo’s ring is the intersection of a spreading flash with a dust cloud, a different geometry; the guide does not derive its speed from the spaceship’s formula.</li>
          <li><strong>Not covered:</strong> how a fast object’s direction and colour change (Spacetime Geometry 7 and 8), the whole sky seen by a traveler (9), what a fast cube looks like (10). No plain official page gives this page’s formula for a straight-line image. Not read: any paper in full.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Three new pages, each opening in a new tab. (The pages listed earlier on this page are not repeated.)</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 19 December 2026 as raw text through a helper: NASA’s release “Hubble Watches Light from Mysterious Erupting Star Reverberate Through Space” (26 March 2003; the helper reported “last updated 20 March 2025” from a summary of the page’s end) and its image page “Light Echo from Star V838 Monocerotis”, and NASA’s media usage guidelines (updated 27 October 2026). The picture was downloaded and viewed.
        Read earlier (2 December 2026) and kept: the sources of tutor points 7 to 10. Not read: any paper in full; ESA/Hubble’s licence page today. The curves, the 211 days and the 2.6 times are this page’s own calculations.
      </p>
    </div>
  )
}
