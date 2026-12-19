import { useState } from 'react'
import type { ReactNode } from 'react'
import { CAUSAL_EVENT, GROUP_SLIDER, GROUP_SPEED_BUTTONS, SPACELIKE_EVENT, chapterAnchors, groupCurve, groupRows, pairTypeFor } from '../physics/spacetimeGeometryFieldGuide'
import type { AnswerKind, GroupRow } from '../physics/spacetimeGeometryFieldGuide'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Spacetime Geometry: the group's field guide, after the closing synthesis at the bottom of Experiment 10's page (Step 10, 19 December 2026), shown only once the tutor's explanation is
// reached, as the Black Holes group guide was (`BlackHolesFieldGuide.tsx`). Draft wording: docs/audit/spacetime-geometry/closing-fieldguide-draft-wording.md. It teaches nothing new:
// every number is read through `spacetimeGeometryFieldGuide.ts` from an earlier experiment's own module (CLAUDE.md §9). One picture: a portrait of Hermann Minkowski (Smithsonian Libraries'
// Dibner collection, on Wikimedia Commons, "No known copyright restrictions"), resized and otherwise unchanged.
// Sources read on 19 December 2026 (through helpers, not by me): Einstein-Online's "Spacetime" and "The speed of light" and its entry "event" (Max Planck Institute for Gravitational Physics);
// the U.S. Department of Energy's "DOE Explains...Spacetime" and "DOE Explains...Relativity" (last updated 6 November 2026); the Wikisource translation of Minkowski's "Space and Time" (the lecture of
// 21 September 1908); Wikimedia Commons' file page for the portrait. The ten chapters' own sources are those of their guides (see each chapter's page).

const BASE = import.meta.env.BASE_URL
export const MINKOWSKI_PORTRAIT_IMAGE = `${BASE}images/spacetime-geometry-group/minkowski-portrait-smithsonian.jpg`

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const plain = (n: number, digits = 3) => String(Number(n.toPrecision(digits)))
const TRIAL = '#f472b6'
const KIND: Record<AnswerKind, { label: string; colour: string }> = {
  agree: { label: 'everyone agrees', colour: '#0f766e' },
  differ: { label: 'each measures differently', colour: '#b45309' },
  seen: { label: 'what is seen', colour: '#7c3aed' },
}

const PAIR_TEXT: Record<string, string> = { reachable: 'one a signal slower than light could make the trip between (Chapter 2’s “timelike”)', 'light-only': 'one only light could make the trip between (“lightlike”)', unreachable: 'one nothing could make the trip between (“spacelike”)' }

// What each row of the table is, in plain words, by its id (the numbers come from the module).
const ROW_TEXT: Record<string, string> = {
  'interval-time': `Time from O to an event ${CAUSAL_EVENT.time} s after it and ${CAUSAL_EVENT.position} light-seconds away`,
  'interval-distance': 'Distance from O to that event, in light-seconds',
  interval: 'The interval of that pair of events: √(time² − distance²)',
  'light-speed': 'The speed of a ray of light, in c',
  'order-causal': 'Time from O to that event, which could be an effect of O: after O for every observer',
  'order-spacelike': `Time from O to an event ${SPACELIKE_EVENT.time} s after it and ${SPACELIKE_EVENT.position} light-seconds away, which could not be an effect (negative: before O)`,
  'image-speed': 'Speed of the image of a ship flying toward us, in c (the first number is the ship’s own speed)',
  energy: 'Energy of a particle of mass 1, in rest energies (its own observer finds 1)',
  momentum: 'Momentum × c of that particle (its own observer finds 0)',
  mass: 'Its mass, from √(E² − (pc)²)',
  'system-mass': 'System’s mass when a beam of that energy meets a stationary particle: found by the lab, and by the system’s own observer',
  'star-direction': 'Direction of the star the lab sees sideways, in degrees from straight ahead',
  'frequency-ahead': 'Frequency of light from the star straight ahead, times the lab’s',
  'frequency-sideways': 'Frequency of light from the star the lab sees sideways, times the lab’s',
  'brightness-ahead': 'Brightness of the star straight ahead, times the lab’s',
  'brightness-behind': 'Brightness of the star straight behind, times the lab’s',
  'cube-measured': 'Width of a cube’s front face as the lab’s ruler measures it, times its width at rest',
  'cube-photographed': 'Width of the cube’s photograph, times its width at rest',
  'cube-turn': 'The turn of a cube at rest that would look the same as that photograph, in degrees',
}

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
  const text = kind === 'measured' ? 'Real measurements and records, as published' : kind === 'page-numbers' ? 'Figures calculated on this page' : kind === 'debated' ? 'Still debated, or still open' : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own chart, "Agreed and different" ----
// A chart of what the other observer finds divided by what the lab finds, for speeds from 0 to 0.99c: log scale from 0.1 to 300.
const C = { left: 60, right: 520, top: 62, bottom: 320, yMin: 0.1, yMax: 300 }
const cx = (speed: number) => C.left + (speed / 0.99) * (C.right - C.left)
const cy = (ratio: number) => C.bottom - ((Math.log10(ratio) - Math.log10(C.yMin)) / (Math.log10(C.yMax) - Math.log10(C.yMin))) * (C.bottom - C.top)
const CURVES: { key: 'agree' | 'frequencyAhead' | 'brightnessAhead' | 'frontFace' | 'photograph' | 'imageSpeedOverShipSpeed'; label: string; colour: string }[] = [
  { key: 'brightnessAhead', label: 'brightness ahead', colour: '#a78bfa' },
  { key: 'imageSpeedOverShipSpeed', label: 'a ship’s image speed ÷ its speed', colour: '#60a5fa' },
  { key: 'frequencyAhead', label: 'frequency ahead', colour: '#fb923c' },
  { key: 'photograph', label: 'a cube’s photograph', colour: '#f87171' },
  { key: 'agree', label: 'interval, light’s speed, mass', colour: '#2dd4bf' },
  { key: 'frontFace', label: 'a cube’s measured front face', colour: '#fbbf24' },
]

function AgreedAndDifferent({ speed }: { speed: number }) {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const samples = Array.from({ length: 99 }, (_, i) => groupCurve((i + 1) / 100))
  const here = groupCurve(speed)
  // Labels at the right end, pushed apart so that none overlap.
  const ends = CURVES.map((c) => ({ ...c, y: cy(samples[samples.length - 1][c.key]) })).sort((a, b) => a.y - b.y)
  for (let i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 14) ends[i].y = ends[i - 1].y + 14
  const yTicks = [0.1, 1, 10, 100]
  const alt = `A chart of what the other observer finds divided by what the lab finds, for speeds from 0 to 0.99 of the speed of light, on a log scale from 0.1 to 300. A flat teal line at 1 stands for the interval, the speed of light and the mass, which every observer agrees on. Five curves leave it: frequency ahead, brightness ahead, a ship's image speed divided by its speed and a cube's photograph rise, and a cube's measured front face falls. At ${plain(speed, 3)}c: frequency ahead ${plain(here.frequencyAhead, 3)}, brightness ahead ${plain(here.brightnessAhead, 3)}, image speed ${plain(here.imageSpeedOverShipSpeed, 3)}, photograph ${plain(here.photograph, 3)}, front face ${plain(here.frontFace, 3)}.`
  return (
    <svg viewBox="0 0 760 360" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img" aria-label={alt}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Agreed and different: the other observer’s number ÷ the lab’s</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Calculated here, from the ten experiments’ own modules. The scale goes up in steps of ten.</text>
      {yTicks.map((v) => (
        <g key={v}>
          <line x1={C.left} y1={cy(v)} x2={C.right} y2={cy(v)} stroke={v === 1 ? '#334155' : '#1e293b'} />
          <text x={C.left - 6} y={cy(v) + 4} fill={muted} fontSize={10} textAnchor="end">{v}</text>
        </g>
      ))}
      {[0, 0.2, 0.4, 0.6, 0.8, 0.99].map((s) => (
        <g key={s}>
          <line x1={cx(s)} y1={C.bottom} x2={cx(s)} y2={C.bottom + 5} stroke={muted} />
          <text x={cx(s)} y={C.bottom + 18} fill={muted} fontSize={10} textAnchor="middle">{s === 0.99 ? '0.99c' : s === 0 ? '0' : `${s}c`}</text>
        </g>
      ))}
      <text x={C.right} y={C.bottom + 34} fill={muted} fontSize={10} textAnchor="end">speed of the other observer or the moving object →</text>
      {CURVES.map((c) => (
        <polyline key={c.key} points={samples.map((s) => `${cx(s.speed).toFixed(1)},${cy(s[c.key]).toFixed(1)}`).join(' ')} fill="none" stroke={c.colour} strokeWidth={c.key === 'agree' ? 3 : 2} />
      ))}
      <line x1={cx(speed)} y1={C.top} x2={cx(speed)} y2={C.bottom} stroke={TRIAL} strokeDasharray="2 4" />
      {CURVES.map((c) => (
        <circle key={`${c.key}-dot`} cx={cx(speed)} cy={cy(here[c.key])} r={4.5} fill={c.colour} stroke={TRIAL} strokeWidth={1.5} />
      ))}
      {ends.map((c) => (
        <text key={`${c.key}-label`} x={C.right + 8} y={c.y + 4} fill={c.colour} fontSize={10.5} fontWeight="bold">{c.label}</text>
      ))}
      <text x={cx(speed)} y={C.top - 8} fill={TRIAL} fontSize={11} fontWeight="bold" textAnchor="middle">{plain(speed, 3)}c</text>
    </svg>
  )
}

function GroupSection() {
  const [speed, setSpeed] = useState<number>(GROUP_SLIDER.start)
  const rows = groupRows(speed)
  const here = groupCurve(speed)
  const types = pairTypeFor(speed)
  const six = groupRows(0.6)
  const sixAt = (id: string): GroupRow => six.find((r) => r.id === id)!
  const at = (id: string): GroupRow => rows.find((r) => r.id === id)!
  const fmt = (r: GroupRow, which: 'lab' | 'other') => plain(which === 'lab' ? r.lab : r.other, 4)
  return (
    <>
      <p style={paragraph}>
        The group&rsquo;s ten chapters each asked what two observers find. Here is one speed at a time answering all ten: a number from each chapter&rsquo;s own calculation, with the lab&rsquo;s value beside the other observer&rsquo;s, and a tag for the kind of answer it is.
        (A daily-life comparison: two people look at the same mountain from different roads. They disagree about how far it is to the left or the right, but they can agree on how far apart two peaks are. Which numbers are like which is what this guide sorts out.)
      </p>
      <AgreedAndDifferent speed={speed} />
      <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li><strong>Across the bottom</strong> is the other observer&rsquo;s (or the moving object&rsquo;s) speed, as a fraction of the speed of light, from 0 to 0.99. <strong>Up the side</strong> is what that observer finds divided by what the lab finds, on a scale where each gridline is ten times the one before; 1 means &ldquo;the same as the lab&rdquo;.</li>
          <li><strong>The thick teal line at 1</strong> is everything the group found that every observer agrees on: the interval between two events, the speed of light and the mass of a particle or a system. It does not move at any speed.</li>
          <li><strong>The five other curves</strong> leave 1: the frequency and the brightness of the star straight ahead (Chapters 8 and 9), the image speed of a ship flying toward us divided by the ship&rsquo;s own speed (Chapter 4), a cube&rsquo;s photograph (Chapter 10, rising, red) and the cube&rsquo;s measured front face (Chapter 10, falling, amber).</li>
          <li><strong>The pink dashed line and dots</strong> follow the buttons and slider below: your trial speed (a trial value).</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0.25rem' }}>
          <strong>A worked moment.</strong> At 0.6c the traveler measures the causal pair {plain(sixAt('interval-time').other, 3)} seconds apart in time and {plain(sixAt('interval-distance').other, 3)} light-seconds apart in space, against the lab&rsquo;s {CAUSAL_EVENT.time} and {CAUSAL_EVENT.position}. Both differ, yet √({plain(sixAt('interval-time').other, 3)}² − {plain(sixAt('interval-distance').other, 3)}²) = {plain(sixAt('interval').other, 3)} seconds, the lab&rsquo;s own {plain(sixAt('interval').lab, 3)}: the interval is the same.
          The frequency of the star straight ahead is {plain(groupCurve(0.6).frequencyAhead, 3)} times the lab&rsquo;s and its brightness {plain(groupCurve(0.6).brightnessAhead, 3)} times, the square of the frequency&rsquo;s (Chapter 9).
        </p>
        <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
        <LookForList
          items={[
            { look: 'The flat teal line at 1.', means: `The interval stays ${plain(at('interval').lab, 3)} seconds, the speed of light stays ${plain(at('light-speed').other, 3)} c and a particle's mass stays ${plain(at('mass').other, 3)}, at every speed from 0.01c to 0.99c.`, matters: 'These are what the group calls real: the numbers that do not depend on who measures them.' },
            { look: 'The frequency and brightness curves climbing together.', means: `At ${plain(speed, 3)}c the star straight ahead has ${plain(here.frequencyAhead, 3)} times the lab's frequency and ${plain(here.brightnessAhead, 3)} times its brightness; at 0.99c, about 14 and 199.`, matters: 'The stars have not changed. The two observers measure the same light with different clocks and different motion, and each answer is right.' },
            { look: 'The amber front face falling while the red photograph stays between 1 and 1.41.', means: `At ${plain(speed, 3)}c the lab's ruler finds a cube's front face ${plain(here.frontFace, 3)} as wide as at rest, but its photograph is ${plain(here.photograph, 3)} as wide.`, matters: 'What a ruler measures and what a camera records are different questions (Chapters 4 and 10); the group’s title, “what is real, what is seen”, is this gap.' },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real picture comes from.</strong> <em>Measured and published:</em> nothing in this picture; the real numbers are in section 3. <em>Calculated here:</em> every curve and every table number, read from the ten experiments&rsquo; own modules, with no new formula. <em>Imagined for the question:</em> two events, one {CAUSAL_EVENT.time} seconds after O and {CAUSAL_EVENT.position} light-seconds away and one {SPACELIKE_EVENT.time} seconds after it and {SPACELIKE_EVENT.position} away, a ring of stars all of one colour and a particle of mass 1; and your trial speed. <em>Not claimed:</em> that these curves are measurements of anything real.
      </p>

      <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
        <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a speed (trial values)</p>
        <div role="group" aria-label="Choose a speed" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
          {GROUP_SPEED_BUTTONS.map((s) => (
            <button key={s} type="button" onClick={() => setSpeed(s)} aria-pressed={speed === s} className="toggle-button" style={{ padding: '0.35rem 0.8rem', fontWeight: speed === s ? 'bold' : 'normal', border: speed === s ? `2px solid ${TRIAL}` : '1px solid #888', borderRadius: '6px', background: 'transparent', color: 'inherit', cursor: 'pointer' }}>
              {s}c
            </button>
          ))}
        </div>
        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
          Speed: <strong>{plain(speed, 3)}c</strong>
          <input type="range" min={GROUP_SLIDER.min} max={GROUP_SLIDER.max} step={GROUP_SLIDER.step} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} aria-label="Trial speed as a fraction of the speed of light, from 0.01 to 0.99" style={{ display: 'block', width: '100%', maxWidth: '520px' }} />
        </label>
        <p style={{ margin: '0 0 0.25rem' }}>
          The pair of events 5 seconds away is the same kind of pair for both observers: <strong>{types.lab === types.other ? `${PAIR_TEXT[types.lab]}, for the lab and for the other observer` : 'different'}</strong>.
          {at('order-spacelike').other < 0 ? <> The event that could not be an effect is found <strong>before</strong> O by the other observer ({plain(at('order-spacelike').other, 3)} seconds): the order has flipped.</> : <> The event that could not be an effect is still found after O ({plain(at('order-spacelike').other, 3)} seconds); it flips above {plain(SPACELIKE_EVENT.time / SPACELIKE_EVENT.position, 2)}c.</>}
        </p>
        <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values for the thought experiment. They do not say any real thing moves at this speed.</p>
      </div>

      <div style={{ overflowX: 'auto', maxWidth: '100%', marginTop: '1rem' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>One speed, ten chapters, at {plain(speed, 3)}c</caption>
          <thead>
            <tr>
              <th style={cell}>Chapter</th>
              <th style={cell}>What</th>
              <th style={cell}>Kind of answer</th>
              <th style={cell}>The lab, or the object at rest</th>
              <th style={cell}>The other observer, or the moving object</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td style={cell}>{r.chapter}</td>
                <td style={cell}>{ROW_TEXT[r.id]}</td>
                <td style={{ ...cell, color: KIND[r.kind].colour, fontWeight: 'bold' }}>{KIND[r.kind].label}</td>
                <td style={cell}>{fmt(r, 'lab')}</td>
                <td style={cell}>{fmt(r, 'other')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, one number from each of the ten chapters at the speed you chose, with the kind of answer it is. <strong>What it means</strong>: the five &ldquo;everyone agrees&rdquo; rows (the interval, the speed of light, the order of events that could be cause and effect, a particle&rsquo;s mass and a system&rsquo;s mass) show the same number in both columns at every speed; the &ldquo;measures differently&rdquo; rows (times, distances, energy, momentum, the star&rsquo;s direction, frequency and brightness, the cube&rsquo;s measured width and the order of events that could not be cause and effect) do not; the &ldquo;seen&rdquo; rows (a ship&rsquo;s image, a cube&rsquo;s photograph) are about what light brings. <strong>Why it matters</strong>: it is the whole group in one table, and it shows that disagreement between observers is not chaos: it follows rules that keep certain numbers fixed. These are our calculations, read from the earlier chapters&rsquo; modules.
      </p>
    </>
  )
}

// ---- Section 3: ten real numbers ----
function RealNumbers() {
  const a = chapterAnchors()
  const v = (chapter: number) => a.find((x) => x.chapter === chapter)!.value
  const rows: { chapter: number; thing: string; says: string; gives: string; reading: string }[] = [
    { chapter: 1, thing: 'GW170817: gravitational waves and a gamma-ray burst', says: 'ESO: the burst came “about two seconds later”; LIGO: “only 1.7 seconds after”, from over a hundred million light-years', gives: `The gap is ${plain(v(1) * 1e16, 2)} × 10⁻¹⁶ of the whole trip`, reading: 'Light and gravity differ in speed by no more than a few parts in a million billion (our arithmetic, with LIGO’s lower-bound distance).' },
    { chapter: 2, thing: 'Voyager 1 reaching one light-day from Earth', says: 'NASA: “24 hours to reach the spacecraft and 24 hours to reach us”', gives: `86,400 light-seconds, ${plain(v(2), 3)} billion kilometres`, reading: 'One light-day is that far (our conversion with the exact speed of light).' },
    { chapter: 3, thing: 'Events at the Andromeda Galaxy, a day apart', says: 'ESO: SN 1987A’s neutrinos “a few hours earlier”; NASA: Andromeda 2.5 million light-years away', gives: `An observer at ${plain(v(3), 2)} m/s finds an event here and one at Andromeda, a day apart, in the opposite order`, reading: 'Our arithmetic: the slowest observer who finds the order of the events flipped.' },
    { chapter: 4, thing: 'The light echo of V838 Monocerotis', says: 'NASA: the reflected light arrives “months after” the direct light', gives: `The ring’s edge seems to move at about ${plain(v(4), 2)} times the speed of light`, reading: 'Rough, from NASA’s rounded sizes; NASA gives no speed.' },
    { chapter: 5, thing: 'CERN’s antimatter trap on a lorry', says: 'CERN: “about a millionth of a Joule”', gives: `${plain(v(5) * 1e7, 2)} × 10⁻⁷ joules`, reading: 'The same order of magnitude (1,000 antiprotons meeting 1,000 protons).' },
    { chapter: 6, thing: 'Making an antiproton at the Bevatron', says: 'CERN Courier: “about 6 billion eV”', gives: `${plain(v(6), 3)} GeV of energy of motion on a stationary target`, reading: 'The same order; the article does not say whether it means energy of motion or total energy.' },
    { chapter: 7, thing: 'Bradley’s star at Kew', says: 'MacTutor: “about a one hundredth of a degree” over six months', gives: `${plain(v(7), 3)} arcseconds each way from the Earth’s speed`, reading: 'About the same size when doubled (36 against 41 arcseconds); a rough check.' },
    { chapter: 8, thing: 'A star pulled by a planet (51 Pegasi)', says: 'Physics Today: “The velocity modulation is 60 m/s”', gives: `A 550 nm line moves by ${plain(v(8) * 1e4, 2)} × 10⁻⁴ nm`, reading: 'About 2.7 million times smaller than the visible strip: only a spectrograph can see it.' },
    { chapter: 9, thing: 'The Sun’s motion through the microwave glow', says: 'NASA: “only one thousandth the brightness of the sky”', gives: `A dipole of ${plain(v(9), 3)} millikelvin on 2.728 K`, reading: 'About a thousandth, as NASA says; the millikelvin figure is our calculation.' },
    { chapter: 10, thing: 'Gold ions at RHIC', says: 'Brookhaven: the ions “appear as flat disks”; Berkeley Lab: “100 GeV per nucleon”', gives: `The lab measures an ion ${plain(v(10) * 100, 2)} percent as thick as it is wide`, reading: 'A flat disk is a measurement; a camera would not show it. Neither lab gives a thickness.' },
  ]
  return (
    <>
      <p style={paragraph}>
        Each chapter set one real figure beside its rule. Here are the ten in one place, each read from the chapter&rsquo;s own module and its own sources.
      </p>
      <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <caption style={{ textAlign: 'left', fontWeight: 'bold', padding: '0.25rem 0.6rem' }}>Ten real figures beside the rules of the ten chapters</caption>
          <thead>
            <tr>
              <th style={cell}>Chapter</th>
              <th style={cell}>The real thing</th>
              <th style={cell}>The source says</th>
              <th style={cell}>The rule gives</th>
              <th style={cell}>Reading</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.chapter}>
                <td style={cell}>{r.chapter}</td>
                <td style={cell}>{r.thing}</td>
                <td style={cell}>{r.says}</td>
                <td style={cell}>{r.gives}</td>
                <td style={cell}>{r.reading}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={note}>
        What this table tells us: <strong>what it is</strong>, one real figure from each chapter beside the number its rule gives. <strong>What it means</strong>: where a source gives a figure of the same kind (rows 5, 6, 7 and 9) the rule&rsquo;s number is of the same order; in the other rows the source gives an input or an account and the rule gives what follows from it; none of the ten needed anything beyond the rules of this group. <strong>Why it matters</strong>: the same few ideas, the interval, the light cone, the transformation of energy and momentum, and the finite travel time of light, reach from gravitational waves to gold ions at Brookhaven. These are our calculations beside the sources&rsquo; figures, and each chapter says what it did not read.
      </p>
      <p style={note}>
        <strong>Where the real figures come from.</strong> <em>Measured and published:</em> every figure in the &ldquo;source says&rdquo; column (ESO, LIGO, NASA, CERN, CERN Courier, MacTutor, Physics Today, Brookhaven, Berkeley Lab), read in the chapters on 2 and 19 December 2026. <em>Calculated here:</em> the &ldquo;rule gives&rdquo; column. <em>Not claimed:</em> that these are the numbers the observers used.
      </p>
    </>
  )
}

const LINKS = [
  { href: 'https://www.einstein-online.info/en/spacetime/', label: 'Einstein-Online: Special relativity, Elementary Tour part 5, Spacetime', what: 'a short account from the Max Planck Institute for Gravitational Physics of events, light cones and why “spacetime is absolute, space and time are not”. No formulas, and no interval. Read through a helper.' },
  { href: 'https://www.einstein-online.info/en/speed_of_light/', label: 'Einstein-Online: Elementary Tour part 4, The speed of light', what: 'why light’s speed is the same for every observer and why lengths and times are not. Read through a helper.' },
  { href: 'https://www.energy.gov/science/doe-explainsspacetime', label: 'U.S. Department of Energy: DOE Explains…Spacetime', what: 'a plain page that names the interval as what every observer measures the same (last updated 6 November 2026). Read through a helper; its wording on time and length is loose in places (section 6).' },
  { href: 'https://www.energy.gov/science/doe-explainsrelativity', label: 'U.S. Department of Energy: DOE Explains…Relativity', what: 'special relativity’s two ideas and a muon example with figures. It describes mass the older way (section 6). Read through a helper.' },
  { href: 'https://en.wikisource.org/wiki/Translation:Space_and_Time', label: 'Wikisource: Minkowski, “Space and Time” (the lecture of 21 September 1908)', what: 'the lecture that joined space and time into one, in a translation based on Saha’s of 1920, with Wikisource’s corrections (CC BY-SA 3.0 for those changes).' },
]

function Timeline() {
  const items: { when: string; what: string; src: string }[] = [
    { when: '1725', what: 'Bradley and Molyneux begin watching Gamma Draconis at Kew (Chapter 7).', src: 'MacTutor' },
    { when: '1842', what: 'Doppler reads his paper on the colour of stars to five members of a society (Chapter 8).', src: 'Physics Today' },
    { when: '1905', what: 'Einstein’s paper, which Physics World says “had said that such a sphere would look like an ellipsoid” (Chapter 10).', src: 'Physics World' },
    { when: '21 Sep 1908', what: 'Minkowski, at Cologne: “space for itself, and time for itself shall completely reduce to a mere shadow”.', src: 'Wikisource' },
    { when: '1924', what: 'Lampa publishes on how a moving rod looks; “largely overlooked” (Chapter 10).', src: 'Physics World' },
    { when: 'Aug 1955', what: 'The Bevatron’s antiproton experiments begin (Chapter 6).', src: 'CERN Courier' },
    { when: '1959', what: 'Terrell and Penrose show a fast sphere keeps a round outline (Chapter 10).', src: 'Physics World' },
    { when: '12 Jun 2000', what: 'RHIC records its first head-on collisions of gold nuclei (Chapter 10).', src: 'Berkeley Lab' },
    { when: '2002', what: 'Hubble photographs the light echo of V838 Monocerotis, 20 May to 17 December (Chapter 4).', src: 'NASA' },
    { when: '17 Aug 2017', what: 'GW170817: gravitational waves, then a gamma-ray burst “about two seconds later” (Chapter 1).', src: 'ESO' },
    { when: 'Nov 2025', what: 'BASE-STEP loads antiprotons in a transportable trap onto a lorry (Chapter 5).', src: 'CERN' },
    { when: '18 Nov 2026', what: 'Voyager 1 reaches one light-day from Earth (Chapter 2).', src: 'NASA' },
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

function MinkowskiFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0, maxWidth: '320px' }}>
      <img
        src={MINKOWSKI_PORTRAIT_IMAGE}
        alt="A black and white portrait print of a man with short dark curly hair, a moustache and pince-nez glasses, in a dark jacket, white collar and bow tie, in a soft oval frame, with the handwritten name H. Minkowski beneath."
        width={551}
        height={800}
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '8px', border: '1px solid var(--border-color, #ccc)' }}
      />
      <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem' }}>
        <p style={{ margin: '0 0 0.4rem' }}>
          <strong>Hermann Minkowski (1864 to 1909).</strong> Wikimedia Commons: &ldquo;Portrait of Hermann Minkowski (1864-1909), Mathematician&rdquo;, from the Dibner collection of the Smithsonian Libraries, photographer unidentified, dated only &ldquo;prior to 1909&rdquo;.
        </p>
        <ul style={{ margin: '0 0 0.4rem', paddingLeft: '1.25rem' }}>
          <li><strong>Look at</strong> the man&rsquo;s face and clothes. <strong>What it means:</strong> this is the mathematician who, on 21 September 1908, told a congress at Cologne that space for itself and time for itself would reduce to a shadow, and only a union of the two would keep an independent reality. <strong>Why it matters:</strong> the group&rsquo;s ten chapters, the interval, the light cone and what observers agree on, are that union worked out.</li>
          <li><strong>Look at</strong> the handwritten name beneath the oval. <strong>What it means:</strong> the print carries his signature; the Commons page does not say where the print was made. <strong>Why it matters:</strong> a portrait is a picture of a person, not evidence for the physics.</li>
        </ul>
        <p style={{ margin: 0, color: 'var(--text-muted)' }}>
          <strong>Where the picture comes from.</strong> <em>A photograph, not a calculation or drawing.</em> Credit: Smithsonian Institution Libraries (Dibner Library of the History of Science and Technology, &ldquo;Scientific Identity: Portraits&rdquo;), on Wikimedia Commons from the Smithsonian&rsquo;s Flickr Commons account. The Commons page states &ldquo;No known copyright restrictions&rdquo; (reviewed in 2015) and carries no other copyright tag; that is the institution&rsquo;s statement, not a finding that the work is in the public domain. Resized from 2,472 by 3,588 pixels to 551 by 800 pixels, with no other change.
        </p>
      </figcaption>
    </figure>
  )
}

export function SpacetimeGeometryFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="spacetime-geometry-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Spacetime Geometry field guide: one speed, ten chapters</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have run all ten experiments and read their sorting into what every observer agrees on, what each measures differently and what is only seen. This guide puts the group on one page: one speed that answers all ten chapters, ten real figures beside their rules,
        a sorting of popular ideas into myth, fact and open question, and every place where the sources of the ten chapters, and of two official overview pages, differ. It teaches nothing new: each number is read from a chapter&rsquo;s own calculation. Seven short sections, with a chart of our own, buttons and a slider, a portrait and two tables.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Claim</th><th style={cell}>Verdict</th><th style={cell}>In plain words</th></tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“Relativity says everything is relative.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Einstein-Online: “Spacetime is absolute, space and time are not”; observers “agree only about what events there are, not about where or when these events take place”. The U.S. Department of Energy: “Every observer, regardless of their reference frame, will measure the spacetime interval between two events the same.” The table in section 2 shows five kinds of number that do not move.</td>
            </tr>
            <tr>
              <td style={cell}>“Space and time are separate things.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Minkowski, 1908 (Wikisource translation): “Henceforth, space for itself, and time for itself shall completely reduce to a mere shadow, and only some sort of union of the two shall preserve independence.”</td>
            </tr>
            <tr>
              <td style={cell}>“The speed of light is the same for every observer.”</td>
              <td style={cell}><strong>Fact</strong></td>
              <td style={cell}>Einstein-Online: “The speed of light is the only speed that is, in this sense, independent of the observer and thus absolute.” The DOE: “Light always travels at the same speed for all observers.” Section 2’s table finds 1 c in both columns at every speed.</td>
            </tr>
            <tr>
              <td style={cell}>“A fast object looks squashed.”</td>
              <td style={cell}><strong>Loose wording, even in official pages</strong></td>
              <td style={cell}>The DOE’s spacetime page says objects would appear “squashed flat like a pancake, but only in the direction of their travel” and does not separate measuring from photographing; Chapter 10 does (a camera records a turned cube, a ruler measures a shorter one). Brookhaven’s “appear as flat disks” has the same looseness.</td>
            </tr>
            <tr>
              <td style={cell}>“Someone’s past can be in someone else’s future.”</td>
              <td style={cell}><strong>True only for events light cannot connect</strong></td>
              <td style={cell}>The DOE says this and, a few sentences on, that observers “would still agree on the order of events”. By Chapter 3 both are right in their place: events that could be cause and effect keep their order for everyone; events too far apart for light to connect can swap it (section 2, the “order” rows).</td>
            </tr>
            <tr>
              <td style={cell}>“A fast object gets heavier.”</td>
              <td style={cell}><strong>Older wording</strong></td>
              <td style={cell}>The DOE’s relativity page says “as an object moves faster, its observed mass increases”. Chapter 5 keeps one mass, the same for every observer, and lets the energy grow: section 2 finds mass 1 in both columns at every speed and the energy rising.</td>
            </tr>
            <tr>
              <td style={cell}>“Why is there more matter than antimatter, and why does the Local Group move at 600 km/s?”</td>
              <td style={cell}><strong>Still mysteries</strong></td>
              <td style={cell}>CERN (Chapter 5): the best explanation is “some unknown mechanism”. NASA (Chapter 9): the Local Group’s speed “was initially unexpected and its magnitude is still unexplained”.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="One speed, ten chapters">
        <Label kind="page-numbers" />
        <GroupSection />
      </Section>

      <Section n={3} title="Ten real figures, beside the ten rules">
        <Label kind="measured" />
        <RealNumbers />
      </Section>

      <Section n={4} title="A timeline, and the man behind the idea">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page we read.</p>
        <MinkowskiFigure />
      </Section>

      <Section n={5} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr><th style={cell}>Finding</th><th style={cell}>How it is known</th><th style={cell}>How sure</th></tr>
          </thead>
          <tbody>
            <tr><td style={cell}>Every observer measures the same interval</td><td style={cell}>The Department of Energy’s spacetime page; the rule of Chapter 1, tested</td><td style={cell}><strong>Published and calculated</strong></td></tr>
            <tr><td style={cell}>The order of cause and effect is the same for every observer</td><td style={cell}>Einstein-Online (“a causal structure, which is the same for all (inertial) observers”); Chapters 2 and 3, tested</td><td style={cell}><strong>Published and calculated</strong>; the DOE’s page states it and its opposite</td></tr>
            <tr><td style={cell}>A particle’s mass is the same for every observer</td><td style={cell}>Chapter 5’s rule, tested</td><td style={cell}><strong>Our calculation</strong>; the DOE’s page words it the older way</td></tr>
            <tr><td style={cell}>A camera records a fast cube turned, a sphere round</td><td style={cell}>Physics World (2019) and Chapter 10’s rule</td><td style={cell}><strong>Published and calculated</strong>; “never directly measured” (Physics World)</td></tr>
            <tr><td style={cell}>The ten real figures</td><td style={cell}>Each chapter’s sources, beside our arithmetic</td><td style={cell}><strong>Published beside our calculation</strong>; the chapters say which pages were read in full and which only in part</td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={6} title="Where the sources differ, in one place">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>Chapter 1.</strong> LIGO says 1.7 seconds after; ESO says “about two seconds later”, and about 130 million light-years where LIGO says “over a hundred million”.</li>
          <li><strong>Chapter 2.</strong> NASA’s Mars delays of 3 to 22 minutes against about 4 to 24 minutes by our arithmetic from the distances.</li>
          <li><strong>Chapter 3.</strong> Supernova 1987A at 163,000 light-years (ESO’s release) against 170,000 (ESO’s image page).</li>
          <li><strong>Chapter 4.</strong> NASA’s release explains the echo as reflected light; its image page says the ring “appears to balloon” faster than light. NASA states no speed; our 2.6 times is rough.</li>
          <li><strong>Chapter 5.</strong> CERN’s year-of-antiprotons figures (400 million an hour, “300 billion”, “3*10<sup>-16</sup> kilograms”, “about 500 Joules”) do not all fit together.</li>
          <li><strong>Chapter 6.</strong> CERN Courier says “about 6 billion eV” and “6.5 GeV needed”, not saying whether it means energy of motion or total energy.</li>
          <li><strong>Chapter 7.</strong> ESA dates Bradley’s discovery 1727, NASA Goddard says 1729 for the boat trip, and MacTutor gives December 1725, August 1727 and January 1729.</li>
          <li><strong>Chapter 8.</strong> Who ran the first trumpeter test: Physics Today says Buys Ballot in 1845; ESA says Doppler.</li>
          <li><strong>Chapter 9.</strong> The Sun’s 369 km/s (Planck) against NASA’s 600 km/s for the Local Group: different things, each as stated.</li>
          <li><strong>Chapter 10.</strong> Physics World says both “there is little doubt that Lorentz contraction occurs if length is measured” and “Length contraction has never been directly measured”.</li>
          <li><strong>The overview pages.</strong> The DOE’s “its observed mass increases” and “would appear squashed”, and its past-and-future sentences, differ from this group’s chapters (section 1). Einstein-Online’s speed-of-light page calls lengths and times “observer-dependent” while its spacetime page calls the totality of events “absolute”: both are right, of different things. Neither Einstein-Online page gives an interval or a formula.</li>
          <li><strong>Not read.</strong> The original papers of all ten chapters, Einstein-Online’s copyright policy for its pictures (none is used), and the DOE’s image terms. No plain official page was found that states the interval for a learner step by step.</li>
        </ul>
      </Section>

      <Section n={7} title="Going further">
        <p style={paragraph}>Five pages, each opening in a new tab.</p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 19 December 2026 through a helper: Einstein-Online&rsquo;s &ldquo;Spacetime&rdquo;, &ldquo;The speed of light&rdquo; and &ldquo;event&rdquo; (no author or date shown on any); the Department of Energy&rsquo;s &ldquo;DOE Explains…Spacetime&rdquo; and &ldquo;…Relativity&rdquo; (last updated 6 November 2026; no byline); the Wikisource translation of Minkowski&rsquo;s &ldquo;Space and Time&rdquo;; Wikimedia Commons&rsquo; file page for the portrait, which was viewed.
        Read in the chapters: the sources named in each chapter&rsquo;s own guide. Not read: any original paper. Every number in the tables is a number read from an earlier chapter&rsquo;s calculation.
      </p>
    </div>
  )
}
