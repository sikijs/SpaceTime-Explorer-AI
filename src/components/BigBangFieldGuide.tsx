import { useState } from 'react'
import type { ReactNode } from 'react'
import { H0_TRIAL, RULER_AXIS_BILLION_YEARS, ageRuler, hubbleTimeTrial, hubbleTimeYears, rulerFraction } from '../physics/bigBangExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Cosmology, Experiment 2: "The Big Bang field guide" (Step 10, 15 December 2026), shown after the tutor's explanation so that it gives away nothing before the learner has
// guessed (CLAUDE.md §12). Draft wording: docs/audit/cosmology/02-fieldguide-draft-wording.md (owner's "all defaults" and approval, 15 December 2026). Every number comes from the
// physics module (CLAUDE.md §9). NASA's Cosmic Times, Mather's Q&A and "Cosmic History" were read as raw text. No picture is copied.

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }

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
    kind === 'measured'
      ? 'Real measurements and records, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

// ---- Section 2: our own log ruler of four "answers" (billions of years) ----
const RULER = { left: 60, right: 700, y: 170 }
const px = (billion: number) => RULER.left + rulerFraction(billion) * (RULER.right - RULER.left)

function AgeRulerPicture() {
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const { marks, band } = ageRuler()
  const mark = (id: string) => marks.find((m) => m.id === id)!
  const h = mark('hubble1929')
  const m = mark('measured')
  const p = mark('page')
  const ticks = [1, 2, 5, 10, 20, 30]
  return (
    <svg viewBox="0 0 760 330" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`A logarithmic ruler of times in billions of years, from 1 to 30, with four marks: Hubble's 1929 constant on this page's rule, ${h.billionYears.toFixed(2)}; the measured age, ${m.billionYears.toFixed(1)}; this page's answer, ${p.billionYears.toFixed(2)}; and a band from ${band.lowBillion.toFixed(2)} to ${band.highBillion.toFixed(2)} given by two published values of the Hubble constant.`}>
      <text x={16} y={24} fill={text} fontSize={14} fontWeight="bold">Four “answers” for how long ago, on one ruler (billions of years)</text>
      <text x={16} y={42} fill={muted} fontSize={11}>Each step of ten times along the ruler is the same width (a logarithmic ruler), so 2 and 20 are the same distance apart as 1 and 10.</text>
      <line x1={RULER.left} y1={RULER.y} x2={RULER.right} y2={RULER.y} stroke={muted} strokeWidth={2} />
      {ticks.map((t) => (
        <g key={t}>
          <line x1={px(t)} y1={RULER.y - 5} x2={px(t)} y2={RULER.y + 5} stroke={muted} />
          <text x={px(t)} y={RULER.y + 20} fill={muted} fontSize={10} textAnchor="middle">{t}</text>
        </g>
      ))}
      <text x={RULER.right} y={RULER.y + 34} fill={muted} fontSize={10} textAnchor="end">billions of years</text>
      {/* the band two published constants give (calculated here) */}
      <rect x={px(band.lowBillion)} y={RULER.y - 10} width={px(band.highBillion) - px(band.lowBillion)} height={20} fill="#2dd4bf" opacity={0.45} stroke="#2dd4bf" />
      <line x1={px(band.highBillion)} y1={RULER.y - 10} x2={px(band.highBillion) + 12} y2={RULER.y - 26} stroke="#2dd4bf" />
      <text x={px(band.highBillion) + 16} y={RULER.y - 34} fill="#2dd4bf" fontSize={11} fontWeight="bold">1 ÷ the two published</text>
      <text x={px(band.highBillion) + 16} y={RULER.y - 20} fill="#2dd4bf" fontSize={11} fontWeight="bold">constants: {band.lowBillion.toFixed(2)} to {band.highBillion.toFixed(2)}</text>
      {/* Hubble's 1929 constant on this page's rule */}
      <line x1={px(h.billionYears)} y1={RULER.y - 22} x2={px(h.billionYears)} y2={RULER.y + 10} stroke="#f59e0b" strokeWidth={3} />
      <text x={px(h.billionYears)} y={RULER.y - 62} fill="#f59e0b" fontSize={11} textAnchor="middle" fontWeight="bold">Hubble’s 1929 constant (500)</text>
      <text x={px(h.billionYears)} y={RULER.y - 48} fill="#f59e0b" fontSize={11} textAnchor="middle">on this page’s rule: {h.billionYears.toFixed(2)}</text>
      <line x1={px(h.billionYears)} y1={RULER.y - 44} x2={px(h.billionYears)} y2={RULER.y - 22} stroke="#f59e0b" />
      {/* the measured age */}
      <line x1={px(m.billionYears)} y1={RULER.y - 60} x2={px(m.billionYears)} y2={RULER.y + 10} stroke="#f8fafc" strokeWidth={3} />
      <text x={px(m.billionYears) - 8} y={RULER.y - 94} fill="#f8fafc" fontSize={11} textAnchor="end" fontWeight="bold">The measured age: {m.billionYears.toFixed(1)}</text>
      <text x={px(m.billionYears) - 8} y={RULER.y - 80} fill="#f8fafc" fontSize={11} textAnchor="end">(measured by others, NASA)</text>
      {/* this page's answer */}
      <line x1={px(p.billionYears)} y1={RULER.y} x2={px(p.billionYears)} y2={RULER.y + 90} stroke="#c084fc" strokeWidth={3} />
      <text x={px(p.billionYears) + 14} y={RULER.y + 100} fill="#c084fc" fontSize={11} textAnchor="end" fontWeight="bold">This page’s answer (constant 70): {p.billionYears.toFixed(2)}</text>
      <text x={16} y={316} fill={muted} fontSize={11}>White: measured by others. Amber and violet and teal: calculated on this page with 1 ÷ the Hubble constant.</text>
    </svg>
  )
}

// ---- Section 3: the trial slider ----
function ConstantSlider() {
  const [h0, setH0] = useState<number>(H0_TRIAL.start)
  const trial = hubbleTimeTrial(h0)
  const gapPercent = Math.abs(trial.gapShare * 100)
  const direction = trial.gapShare > 0 ? 'more than' : trial.gapShare < 0 ? 'less than' : 'the same as'
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: '1px dashed var(--border-color, #ccc)', borderRadius: '8px' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold' }}>Try a Hubble constant (trial values)</p>
      <label style={{ display: 'block', marginBottom: '0.5rem' }}>
        Hubble constant: <strong>{h0.toFixed(1)} km/s per Mpc</strong>
        <input
          type="range"
          min={H0_TRIAL.min}
          max={H0_TRIAL.max}
          step={0.5}
          value={h0}
          onChange={(e) => setH0(Number(e.target.value))}
          aria-label="Trial Hubble constant in kilometres per second per megaparsec, from 40 to 110"
          style={{ display: 'block', width: '100%', maxWidth: '420px' }}
        />
      </label>
      <p style={{ margin: '0 0 0.25rem' }}>
        1 ÷ {h0.toFixed(1)} gives a time back to zero of <strong>{trial.billionYears.toFixed(2)} billion years</strong>, which is {gapPercent.toFixed(1)} percent {direction} the measured age of 13.8 billion years.
      </p>
      <p style={{ ...note, margin: '0.25rem 0 0' }}>These are trial values. They show what this page’s rule gives; they do not say the real universe is like that.</p>
    </div>
  )
}

const LINKS = [
  { href: 'https://imagine.gsfc.nasa.gov/educators/programs/cosmictimes/educators/guide/1955/hoyle.html', label: 'NASA Goddard, Cosmic Times: “Sidebar: Hoyle Scoffs at “Big Bang” Universe Theory” (page updated 8 December 2017)', what: 'a short page on who coined the name, on a BBC radio broadcast in 1949, and why attempts have been made to rename it.' },
]

function Timeline() {
  const items: { when: string; what: string }[] = [
    { when: 'A fraction of a second', what: 'Cosmic inflation: “the universe expanded faster than the speed of light for a fraction of a second”. NASA says it is not sure what came before inflation or what powered it.' },
    { when: 'One second', what: 'An extremely hot soup of light and particles, about 10 billion °C (18 billion °F).' },
    { when: 'Minutes', what: 'Protons and neutrons collide and make the first elements: hydrogen, helium and traces of lithium and beryllium. After five minutes most of today’s helium has formed.' },
    { when: 'About 380,000 years', what: 'The universe has cooled enough for atomic nuclei to capture electrons (recombination). The glow set free then is still detectable today: the cosmic microwave background, the oldest light we can observe. Cosmology 3 looks at it.' },
    { when: 'The next 200 million years', what: 'The universe stays dark. There are no stars to shine.' },
    { when: 'By 1 billion years', what: 'Stars and galaxies have transformed nearly all the gas, making the universe transparent to light as we see it today. NASA gives no single date for the first stars: “We don’t know exactly when or how”.' },
  ]
  return (
    <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
      <tbody>
        {items.map((t) => (
          <tr key={t.when}>
            <td style={{ ...cell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t.when}</td>
            <td style={cell}>{t.what}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function BigBangFieldGuide() {
  const { marks, band } = ageRuler()
  const h = marks.find((x) => x.id === 'hubble1929')!
  const pageYears = hubbleTimeYears() / 1e9
  const t = (v: number) => hubbleTimeTrial(v).billionYears.toFixed(1)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }} data-testid="big-bang-field-guide">
      <h3 style={{ marginTop: 0, color: GUIDE }}>The Big Bang field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        You have run the expansion backward and compared the answer with the measured age. This guide asks what a curious reader asks next: which common ideas about the Big Bang are wrong, how far the four “answers” you have met sit from each other, what happens to the answer if the
        Hubble constant changes, where the famous name came from, and what NASA says happened in the first million years. Seven short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“The Big Bang was an explosion in one place.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA’s history page says the name “mistakenly leaves the impression that the universe started with an explosion”. John Mather: the name “conveys the idea of a firecracker exploding at a time and a place”, but “the Big Bang happened everywhere at once”.</td>
            </tr>
            <tr>
              <td style={cell}>“The universe has a centre.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Mather: “The universe doesn’t have a center.” We see galaxies “rushing away from each other, not from a central point”.</td>
            </tr>
            <tr>
              <td style={cell}>“The 13.8 billion years comes from running Hubble’s Law backward.”</td>
              <td style={cell}><strong>Not quite</strong></td>
              <td style={cell}>This page’s steady-speed run gives {pageYears.toFixed(2)} billion years, close but not the real method (tutor point 6): ESA says the age comes from Planck’s map of the early glow and a model.</td>
            </tr>
            <tr>
              <td style={cell}>“We can see the Big Bang itself.”</td>
              <td style={cell}><strong>No</strong></td>
              <td style={cell}>Mather: “No, the Big Bang itself is not something we can see.” The oldest light we can see is the glow from about 380,000 years after the expansion began.</td>
            </tr>
            <tr>
              <td style={cell}>“We know what happened at time zero.”</td>
              <td style={cell}><strong>Still a mystery</strong></td>
              <td style={cell}>NASA: “Scientists aren’t sure what came before inflation or what powered it.” This page’s run stops where distances reach zero; what happens there needs physics it does not model.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="Four answers on one ruler">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          You have met several numbers for “how long ago”. Put them on one ruler and you can see at a glance which are close and which are far apart. A <strong>logarithmic</strong> ruler is used because they run from about 2 to about 14 billion years: each step of ten times is the same width.
        </p>
        <AgeRulerPicture />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this picture.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>The ruler</strong> runs from 1 to 30 billion years (a billion is a thousand million). Marks further right mean a longer time back to the Big Bang.</li>
            <li><strong>The white line</strong> is the measured age, 13.8 billion years, found by others. <strong>The violet line</strong> is this page’s own answer: 1 ÷ 70 km/s per Mpc, {pageYears.toFixed(2)} billion years.</li>
            <li><strong>The amber line</strong> is what the same rule gives with the constant Hubble recommended in 1929, 500 km/s per Mpc: {h.billionYears.toFixed(2)} billion years (Cosmology 1; tutor point 7).</li>
            <li><strong>The teal band</strong> is 1 ÷ each of the two published values of the constant that the page’s check-up uses, 73.04 and 67.4: from {band.lowBillion.toFixed(2)} to {band.highBillion.toFixed(2)} billion years. A larger constant gives a shorter time, so the larger one sets the left edge.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> With the constant 70, 1 ÷ 70 gives {pageYears.toFixed(2)} billion years. With Hubble’s 500, 1 ÷ 500 gives {h.billionYears.toFixed(2)}. The constant 500 is about 7.1 times 70, so its time is about 7.1 times shorter.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The white and violet lines, nearly on top of each other.', means: `The measured age is 13.8 and this page’s answer is ${pageYears.toFixed(2)}: a gap of about ${(((pageYears - 13.8) / 13.8) * 100).toFixed(1)} percent.`, matters: 'A single steady speed run backward lands very close to the measured age. That is informative, but it is not how the age is found (tutor point 6).' },
              { look: 'The teal band, and which lines sit inside it.', means: `Dividing 1 by two published constants gives ${band.lowBillion.toFixed(2)} to ${band.highBillion.toFixed(2)} billion years. Both the white and the violet lines lie inside it.`, matters: 'The constant is not known exactly, so even this simple rule gives a range, not one number.' },
              { look: 'The amber line, far to the left.', means: `Hubble’s 1929 constant was about 7 times today’s, so the same rule gave about ${h.billionYears.toFixed(1)} billion years.`, matters: 'The answer depends strongly on the constant. Better distances later lowered the constant and lengthened the time.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured by others:</em> the age of about 13.8 billion years (NASA, the Mather Q&amp;A) and the two published constants 73.04 and 67.4 (the page’s check-up) and Hubble’s 500 (Cosmology 1). <em>Calculated here:</em> every other number, 1 ÷ the constant,
          with the standard unit conversions. <em>Not claimed:</em> that any of these is the true age.
        </p>
      </Section>

      <Section n={3} title="What if the constant were different?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The time back to zero is 1 divided by the Hubble constant, so a bigger constant means a shorter time. (A daily-life comparison: a faster car makes the same trip in less time.) Slide the constant and watch the time. For example: 40 gives {t(40)}, 50 gives {t(50)}, 60 gives {t(60)}, 67.4 gives {t(67.4)}, 73.04 gives {t(73.04)} and 100 gives {t(100)} billion years.
        </p>
        <ConstantSlider />
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Calculated here:</em> every number in this section, from 1 ÷ the constant. <em>Not claimed:</em> that the real constant could take these values. The two published values this page uses are 67.4 and 73.04; that disagreement between measurements is Cosmic Horizons 1’s topic.
        </p>
      </Section>

      <Section n={4} title="Where the name came from">
        <Label kind="measured" />
        <p style={paragraph}>
          NASA’s Goddard history page says Fred Hoyle “coined the term ‘Big Bang’ on a BBC radio broadcast” in 1949, and that he “was no fan of the ‘evolutionary’ model of the universe”. It says the term “took about another decade to really catch on”, and that “attempts have been made to rename it, since it mistakenly leaves the impression
          that the universe started with an explosion”. The page does not say whether Hoyle meant the name as a joke or an insult, so this guide does not either.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> NASA Goddard’s Cosmic Times page (read in full, 15 December 2026; its page-update date is 8 December 2017). Other pages that give an exact date for the broadcast could not be read, so none is given.
        </p>
      </Section>

      <Section n={5} title="A timeline, from NASA’s account">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>From NASA Science’s “Cosmic History” page (updated 12 August 2026), read in full. The times are NASA’s and are rounded. This page’s own run covers none of these early moments; it ends where distances reach zero.</p>
      </Section>

      <Section n={6} title="How sure are we?">
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style={cell}>The universe is expanding, and a glow fills the sky</td><td style={cell}>Galaxies’ light (Cosmology 1) and the glow NASA calls the oldest light we can observe</td><td style={cell}><strong>Established</strong></td></tr>
            <tr><td style={cell}>The expansion began about 13.8 billion years ago</td><td style={cell}>NASA and ESA; the Planck map fitted to a model (tutor point 6)</td><td style={cell}><strong>Measured</strong>, with a range: 1 ÷ the two published constants alone gives {band.lowBillion.toFixed(2)} to {band.highBillion.toFixed(2)}</td></tr>
            <tr><td style={cell}>This page’s {pageYears.toFixed(2)} billion years</td><td style={cell}>Calculated here at one steady speed</td><td style={cell}><strong>Arithmetic</strong>, a simplification</td></tr>
            <tr><td style={cell}>What came before inflation, or what powered it</td><td style={cell}>NASA: “Scientists aren’t sure”</td><td style={cell}><strong>Open</strong></td></tr>
            <tr><td style={cell}>When and how the first stars formed</td><td style={cell}>NASA: “We don’t know exactly when or how”</td><td style={cell}><strong>Open</strong></td></tr>
          </tbody>
        </table>
      </Section>

      <Section n={7} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li><strong>What “the Big Bang” is.</strong> NASA’s “Cosmic History” defines it as the moment “cosmic inflation stopped” and its energy “transferred to matter and light”. Mather calls it “a process happening in time, not a point in time”. NASA’s Hubble page calls the start “a point”. The wording differs; this page keeps Mather’s.</li>
          <li><strong>380,000 or 370,000 years.</strong> ESA and NASA’s pages read for this guide say 380,000 years; a NASA/JPL release says 370,000. This page keeps 380,000.</li>
          <li><strong>13.8 billion years.</strong> “Cosmic History” places inflation “around 13.8 billion years ago”; 13.8 is a rounded figure for the age (ESA’s 2013 release gave 13.82).</li>
          <li><strong>Not covered:</strong> the horizon problem’s own plain explanation (no plain official page was found); the real expansion history (Cosmology 5 and 6); the glow in detail (Cosmology 3); an exact date for the 1949 broadcast.</li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> One new page, opening in a new tab. (NASA’s “Cosmic History”, John Mather’s Q&amp;A and the other pages already listed above are not repeated.)
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </div>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 15 December 2026 as raw text: NASA Goddard’s Cosmic Times page, NASA’s Mather Q&amp;A (updated 20 February 2026) and NASA’s “Cosmic History” (updated 12 August 2026); the reading was done by a helper. The ruler (from {RULER_AXIS_BILLION_YEARS.min} to {RULER_AXIS_BILLION_YEARS.max} billion years) and the slider are this page’s own arithmetic.
        Not read: pages giving an exact date for Hoyle’s broadcast (blocked or unreadable). No page states how its images may be reused, so we show none. A plain official page for the horizon problem was not found.
      </p>
    </div>
  )
}
