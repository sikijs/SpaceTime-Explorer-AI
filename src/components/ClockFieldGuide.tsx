import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  CESIUM_HZ,
  OPTICAL_CLOCK_FIGURES,
  QUARTZ_HZ,
  STEADINESS_TABLE,
  quartzDailyError,
  quartzFractionalError,
  ticksFromVibrations,
  vibrationsCounted,
} from '../physics/clockExperiment'
import { ExternalLink } from './TidalEffectExperiment'

// Relativity of Time and Motion, Experiment 1, added detail, interface part B: "Going further" (links) and the field guide, shown
// after the tutor's explanation. Wording approved by the owner on 2026-12-06: docs/audit/relativity-of-time-and-motion/
// 01-enrichment-draft-wording.md, sections 4 and 7. Sources fetched on 2026-12-06 through a summarising fetch tool, so quotations are
// near-verbatim: NIST "Second: The Past", "Second: The Future", "Timekeeping and clocks FAQs", "How Do We Know What Time It Is?" and the
// NIST-F2 news item; BIPM "Coordinated Universal Time", the 28th CGPM page and Resolution 4; NASA JPL "What Is an Atomic Clock?".
// Our own wording, not from a read page: the tick counter and its sentences, and section 4's "compared, not merged" sentence.
// Every number comes from the physics module (CLAUDE.md §9). Nothing here is white (white is the learner's guess, §14).

const BASE = import.meta.env.BASE_URL
const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const imageStyle: CSSProperties = { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }
const fmt = (n: number) => n.toLocaleString('en-US')

const L = {
  history: <ExternalLink href="https://www.nist.gov/atomic-clocks/brief-history-atomic-time">NIST: “A Brief History of Atomic Time”</ExternalLink>,
  past: <ExternalLink href="https://www.nist.gov/si-redefinition/second/second-past">NIST: “Second: The Past”</ExternalLink>,
  f2: <ExternalLink href="https://www.nist.gov/news-events/news/2014/04/nist-launches-new-us-time-standard-nist-f2-atomic-clock">NIST news: “NIST Launches a New U.S. Time Standard: NIST-F2” (April 2014)</ExternalLink>,
  whatTime: <ExternalLink href="https://www.nist.gov/atomic-clocks/how-do-we-know-what-time-it">NIST: “How Do We Know What Time It Is?”</ExternalLink>,
  utc: <ExternalLink href="https://www.bipm.org/en/time-department/utc">BIPM: “Coordinated Universal Time (UTC)”</ExternalLink>,
  future: <ExternalLink href="https://nist.gov/si-redefinition/second-future">NIST: “Second: The Future”</ExternalLink>,
  faq: <ExternalLink href="https://bipm.org/faq-redefinition-second">BIPM: “Frequently Asked Questions concerning the Redefinition of the Second”</ExternalLink>,
  res4: <ExternalLink href="https://www.bipm.org/en/cgpm-2026/resolution-4">BIPM: Resolution 4 of the 28th CGPM (2026)</ExternalLink>,
  jpl: <ExternalLink href="https://www.jpl.nasa.gov/news/what-is-an-atomic-clock/">NASA JPL: “What Is an Atomic Clock?”</ExternalLink>,
  dsac: <ExternalLink href="https://www.nasa.gov/directorates/somd/space-communications-navigation-program/deep-space-atomic-clock-dsac-overview">NASA: “Deep Space Atomic Clock (DSAC) Overview”</ExternalLink>,
  blog: <ExternalLink href="https://www.nist.gov/blogs/taking-measure/everyday-time-and-atomic-time-part-3">NIST: “Everyday Time and Atomic Time, Part 3” (a NIST physicist’s blog, April 2021)</ExternalLink>,
  faqs: <ExternalLink href="https://www.nist.gov/pml/time-and-frequency-division/timekeeping-and-clocks-faqs">NIST: “Timekeeping and clocks FAQs”</ExternalLink>,
  si: <ExternalLink href="https://www.nist.gov/pml/owm/si-units-time">NIST: “SI Units – Time”</ExternalLink>,
}

// "Going further": the links after the explanation (draft wording section 4, items 6 to 13). Each opens in a new tab.
export function ClockGoingFurther() {
  const items: { link: ReactNode; what: string }[] = [
    { link: L.history, what: 'the story from the first atomic clock to optical clocks.' },
    { link: L.past, what: 'pendulums, quartz, and the 1967 definition of the second.' },
    { link: L.f2, what: 'the release behind the “300 million years” figure.' },
    { link: L.whatTime, what: 'how clocks all over the world are combined into one time.' },
    { link: L.utc, what: 'how the world’s official time is made from about 450 clocks.' },
    { link: L.future, what: 'why scientists may one day change the second.' },
    { link: L.faq, what: 'and when they will decide.' },
    { link: L.jpl, what: 'a clock built for space travel.' },
    { link: L.dsac, what: 'NASA’s own overview of the same clock.' },
    { link: L.blog, what: 'why a quartz crystal keeps steady time. A blog by a NIST author, so it is the voice of one scientist and not an official statement.' },
  ]
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem' }}>
      <p style={{ marginTop: 0, marginBottom: '0.25rem' }}>
        <strong>Going further.</strong> Plain pages from official sources, all read on 6 December 2026. Each opens in a new tab. This page has no
        paper to link, because it uses no real experimental result; the NIST-F2 release is the official source behind the one figure it quotes.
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

// Section 1's interactive element: a tick counter. The learner's own settings; nothing here is a measurement of a real watch.
export function TickCounter() {
  const [clock, setClock] = useState<'quartz' | 'cesium'>('quartz')
  const [seconds, setSeconds] = useState(3)
  const [offset, setOffset] = useState(0.1)
  const hz = clock === 'quartz' ? QUARTZ_HZ : CESIUM_HZ
  const vibrations = vibrationsCounted(hz, seconds)
  const ticks = ticksFromVibrations(vibrations, hz)
  const name = clock === 'quartz' ? 'quartz watch' : 'cesium atomic clock'
  const unit = clock === 'quartz' ? 'shakes' : 'vibrations'
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <p style={{ ...small, marginTop: 0 }}>
        <strong>Choose a clock.</strong>{' '}
        {(['quartz', 'cesium'] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setClock(c)}
            aria-pressed={clock === c}
            className="toggle-button"
            style={{ marginRight: '0.5rem', padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: clock === c ? 'bold' : 'normal', outline: clock === c ? '2px solid #be185d' : 'none' }}
          >
            {c === 'quartz' ? `A quartz watch (${fmt(QUARTZ_HZ)} Hz)` : `A cesium atomic clock (${fmt(CESIUM_HZ)} Hz)`}
          </button>
        ))}
      </p>
      <label style={{ display: 'block', fontSize: '0.8125rem' }}>
        <strong>Seconds to count:</strong> {seconds}
        <input
          type="range"
          min={1}
          max={10}
          step={1}
          value={seconds}
          onChange={(e) => setSeconds(Number(e.target.value))}
          style={{ display: 'block', width: '100%', maxWidth: 360 }}
          aria-label="Seconds to count"
        />
      </label>
      <p style={{ ...paragraph, marginTop: '0.5rem', fontSize: '0.875rem' }}>
        In {seconds} {seconds === 1 ? 'second' : 'seconds'} the {name} makes <strong>{fmt(vibrations)}</strong> {unit}. Its counter lets one tick
        through for every {fmt(hz)} {unit}, so it counts <strong>{fmt(ticks)}</strong> {ticks === 1 ? 'tick' : 'ticks'}: {fmt(vibrations)} ÷ {fmt(hz)} = {fmt(ticks)}.
      </p>
      {clock === 'quartz' && (
        <>
          <label style={{ display: 'block', fontSize: '0.8125rem' }}>
            <strong>How far the crystal is off, in Hz:</strong> {offset.toFixed(2)}
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={offset}
              onChange={(e) => setOffset(Number(e.target.value))}
              style={{ display: 'block', width: '100%', maxWidth: 360 }}
              aria-label="How far the crystal is off, in hertz"
            />
          </label>
          <p style={{ ...paragraph, marginTop: '0.5rem', fontSize: '0.875rem' }}>
            If the crystal ran {offset.toFixed(2)} Hz away from {fmt(QUARTZ_HZ)} Hz, the watch would still count {fmt(QUARTZ_HZ)} shakes per tick, so each
            tick would be wrong by {offset.toFixed(2)} ÷ {fmt(QUARTZ_HZ)} ≈ {quartzFractionalError(offset).toFixed(6)} of a second. A day has 86,400 seconds, so it
            would be off by about <strong>{quartzDailyError(offset).toFixed(2)} seconds a day</strong>. NIST’s own example, 0.1 Hz, gives about 0.26.
          </p>
        </>
      )}
      <p style={{ ...small, marginBottom: 0 }}>
        These are your own numbers. They show how counting works, and are not a measurement of any real watch.
      </p>
    </div>
  )
}

function Photo({ file, alt, width, height, maxWidth, children }: { file: string; alt: string; width: number; height: number; maxWidth: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '0.75rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-clock/${file}`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: `min(100%, ${maxWidth}px)` }}
      />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

export function ClockFieldGuide() {
  const quartzError = quartzDailyError(0.1)
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>The clock museum: a field guide</h3>
      <p style={paragraph}>
        Optional. Six short stops on the clocks you met in the introduction, with the plain pages that tell the whole story. Everything on the page is
        about one clock at rest, as in this chapter.
      </p>

      <Section n={1} title="A tick counter">
        <p style={paragraph}>
          Try the counting yourself. Pick a clock and a number of seconds, and see how many shakes the counter sees and how many ticks it lets through.
        </p>
        <TickCounter />
        <Deeper items={[L.faqs, L.si]} />
      </Section>

      <Section n={2} title="Pendulum, crystal, atom">
        <p style={paragraph}>Each step in the story swapped one regular repeat for a steadier one. The dates below are from NIST’s “Second: The Past”.</p>
        <ul style={{ marginTop: 0, paddingLeft: '1.25rem' }}>
          <li><strong>1657:</strong> Christiaan Huygens made the first pendulum timepiece. The pendulum is the repeat.</li>
          <li><strong>The 1920s:</strong> quartz oscillators appeared. A crystal shakes much faster and steadier than a pendulum swings.</li>
          <li><strong>1955:</strong> Louis Essen built a cesium clock. The repeat is now an atom’s vibration.</li>
          <li><strong>1967:</strong> the second was defined as {fmt(CESIUM_HZ)} cycles of cesium’s microwave radiation.</li>
        </ul>
        <Deeper items={[L.past, L.history]} />
      </Section>

      <Section n={3} title="How steady is steady?">
        <p style={paragraph}>
          A clock is steady when its repeat hardly varies. Here is what the official pages say about several clocks. <strong>The figures come from
          different tests and different dates, so do not rank the clocks by this table alone.</strong>
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '0.25rem 0.5rem', borderBottom: '1px solid #94a3b8' }}>Clock</th>
                <th style={{ textAlign: 'left', padding: '0.25rem 0.5rem', borderBottom: '1px solid #94a3b8' }}>What the page says</th>
                <th style={{ textAlign: 'left', padding: '0.25rem 0.5rem', borderBottom: '1px solid #94a3b8' }}>Source</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '0.25rem 0.5rem', verticalAlign: 'top' }}>A quartz watch whose crystal is 0.1 Hz off</td>
                <td style={{ padding: '0.25rem 0.5rem', verticalAlign: 'top' }}>about {quartzError.toFixed(2)} seconds a day (worked out in section 1)</td>
                <td style={{ padding: '0.25rem 0.5rem', verticalAlign: 'top' }}>NIST, “Timekeeping and clocks FAQs”</td>
              </tr>
              {STEADINESS_TABLE.map((row) => (
                <tr key={row.clock}>
                  <td style={{ padding: '0.25rem 0.5rem', verticalAlign: 'top' }}>{row.clock}</td>
                  <td style={{ padding: '0.25rem 0.5rem', verticalAlign: 'top' }}>{row.statement}</td>
                  <td style={{ padding: '0.25rem 0.5rem', verticalAlign: 'top' }}>{row.source}</td>
                </tr>
              ))}
              <tr>
                <td style={{ padding: '0.25rem 0.5rem', verticalAlign: 'top' }}>Optical clocks (NIST)</td>
                <td style={{ padding: '0.25rem 0.5rem', verticalAlign: 'top' }}>
                  a lattice clock would not have gained or lost a second since the Big Bang, about {OPTICAL_CLOCK_FIGURES.latticeYearsPerSecond / 1e9} billion years ago; an
                  aluminium ion clock’s uncertainty is {(OPTICAL_CLOCK_FIGURES.ionUncertainty * 1e19).toFixed(1)} × 10⁻¹⁹
                </td>
                <td style={{ padding: '0.25rem 0.5rem', verticalAlign: 'top' }}>NIST, “Second: The Future”; NIST news, 14 July 2025</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={small}>
          The two NIST cesium clocks and the optical clock rows are NIST’s own statements. The quartz row is the page’s arithmetic on NIST’s example.
        </p>
        <Deeper items={[L.f2, L.future]} />
      </Section>

      <Section n={4} title="Who keeps the world’s time?">
        <p style={paragraph}>
          No single clock does. The BIPM says UTC, the world’s official time, is “computed by the BIPM from clock and time-transfer data contributed by
          around 80 time laboratories worldwide and approximately 450 atomic clocks”. NIST puts the same idea as more than 80 laboratories and more than
          400 clocks, so the counts differ a little between pages. Each clock is one clock counting its own repeats; they are compared with one another.
        </p>
        <Deeper items={[L.utc, L.whatTime]} />
      </Section>

      <Section n={5} title="A clock in deep space">
        <p style={paragraph}>
          A spacecraft’s distance can be worked out from the time a signal takes to go there and back, so the clock matters. NASA JPL says its Deep Space
          Atomic Clock “will be off by less than a nanosecond after four days and less than a microsecond after 10 years”, the same as being off by one
          second in 10 million years, as shown by tests on Earth.
        </p>
        <Photo
          file="deep-space-atomic-clock.jpg"
          alt="A square silver metal box about the size of a toaster, with a smaller plate on top, copper-coloured wires and yellow tape visible underneath, mounted on a flat blue-grey base plate with two black handles."
          width={1600}
          height={934}
          maxWidth={560}
        >
          <strong>NASA’s Deep Space Atomic Clock, the flight hardware.</strong>{' '}
          <em>
            Credit: Courtesy NASA/JPL-Caltech, via{' '}
            <ExternalLink href="https://www.jpl.nasa.gov/images/deep-space-atomic-clock-hardware">NASA JPL</ExternalLink> (image PIA24573, 30 June 2021). Used
            under <ExternalLink href="https://www.jpl.nasa.gov/jpl-image-use-policy/">JPL’s image use policy</ExternalLink>, with NASA/JPL-Caltech acknowledged as the source; this
            does not imply NASA’s endorsement. A resized copy (1600 pixels wide), with no other change.
          </em>
          <br />
          The whole package is about 10 inches (25 cm) on each side. <strong>Where the real picture comes from:</strong> <em>photographed</em> by NASA/JPL; nothing here was
          calculated or imagined by us.
        </Photo>
        <Deeper items={[L.jpl, L.dsac]} />
      </Section>

      <Section n={6} title="The next second?">
        <p style={paragraph}>
          NIST says optical clocks run at frequencies tens of thousands of times higher than the microwave frequencies of cesium atoms, and that they can be
          100 times more accurate than today’s best cesium clocks. So scientists may one day define the second with them. <strong>As of December 2026 they have
          not.</strong> The 28th General Conference on Weights and Measures met in October 2026; its Resolution 4 asks for a proposal for the 29th
          conference in 2030. Until then, the second is still {fmt(CESIUM_HZ)} cesium vibrations.
        </p>
        <Photo
          file="ytterbium-lattice-clock.jpg"
          alt="A crowded laboratory table in close-up: gold and silver vacuum fittings, blue metal mounts, mirrors and lenses on posts, and many coloured cables, in front of shelves and a yellow wall."
          width={1600}
          height={1062}
          maxWidth={560}
        >
          <strong>An optical clock in a laboratory.</strong>{' '}
          <em>
            Credit: Burrus/NIST, via <ExternalLink href="https://www.nist.gov/image/ytterbiumlatticeatomicclockjpg">NIST</ExternalLink> (NIST reference 13PML032, 22 August
            2013). NIST states that its content <ExternalLink href="https://www.nist.gov/oism/copyrights">may be distributed or copied</ExternalLink> and asks for credit. A resized
            copy (1600 pixels wide), with no other change.
          </em>
          <br />
          NIST’s ytterbium lattice atomic clock. NIST’s own description on the image page: an oven sends atoms into a vacuum chamber in the middle, where lasers probe
          them. <strong>Where the real picture comes from:</strong> <em>photographed</em> by NIST; nothing here was calculated or imagined by us.
        </Photo>
        <Deeper items={[L.future, L.faq, L.res4]} />
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations above were read on 6 December 2026 through a tool that summarises each page, so the wording is
        close to the pages’ own, not guaranteed word for word. The tick counter and its sentences, and the remark that UTC’s clocks are compared with one
        another, are our own words and do not come from a page.
      </p>
    </div>
  )
}
