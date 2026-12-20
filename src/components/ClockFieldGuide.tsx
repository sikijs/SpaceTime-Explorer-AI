import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  CESIUM_HZ,
  CLOCK_TIMELINE,
  OPTICAL_CLOCK_FIGURES,
  QUARTZ_HZ,
  SECOND_DEFINITIONS,
  SOURCE_DIFFERENCES,
  STEADINESS_TABLE,
  cesiumCyclesInOneDay,
  daysInEphemerisYear,
  quartzDailyError,
  quartzFractionalError,
  secondsInOneEarthDay,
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
  museum: <ExternalLink href="https://collection.sciencemuseumgroup.org.uk/objects/co855/caesium-atomic-clock-1955">Science Museum Group: “Caesium Atomic Clock, 1955”</ExternalLink>,
  commons: <ExternalLink href="https://commons.wikimedia.org/wiki/File:Atomic_Clock-Louis_Essen.jpg">Wikimedia Commons: the photograph of Essen and Parry’s clock</ExternalLink>,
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


const tableCell: CSSProperties = { padding: '0.25rem 0.5rem', verticalAlign: 'top', borderBottom: '1px solid #e2e8f0', textAlign: 'left' }

function MythTable() {
  const rows: { claim: string; verdict: string; plain: ReactNode }[] = [
    {
      claim: '“A second is a fixed slice of the day, set by how the Earth turns.”',
      verdict: 'Fact until 1960; a myth today',
      plain: 'NIST: in 1960 the second “was still understood as it had been for centuries: as a fraction of an Earth day”, 1/86,400th of one. In 1967 it became 9,192,631,770 cycles of cesium radiation.',
    },
    {
      claim: '“A quartz watch counts the seconds.”',
      verdict: 'Fact',
      plain: 'It counts the shakes of a crystal, 32,768 a second, and lets one tick through for every 32,768 (NIST, “Timekeeping and clocks FAQs”; section 1 above).',
    },
    {
      claim: '“An atomic clock works by counting radioactive decay.”',
      verdict: 'Myth, on our reading',
      plain: 'The pages we read describe something else: atoms change energy level when hit by a very specific frequency (NIST FAQ), and an electron’s jump between orbits has an energy that is “precise and stable” (NASA JPL). Neither page says “radioactive”; that this means the clock is not radioactive is our reading.',
    },
    {
      claim: '“The first atomic clock used cesium.”',
      verdict: 'Not quite',
      plain: 'NIST: Lyons’s ammonia clock (working in 1948, shown in 1949) “proved no more accurate or precise than existing ones”. Essen’s cesium clock of May 1955 was “the first atomic clock stable enough to be used as a time standard”.',
    },
    {
      claim: '“The second is about to be redefined.”',
      verdict: 'Still a mystery',
      plain: 'Not yet. BIPM’s Resolution 4 (2026) only asks for a proposal for 2030, and says no consensus has been reached on which atom, or several, to use.',
    },
  ]
  return (
    <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
        <thead>
          <tr>
            <th style={tableCell}>Claim</th>
            <th style={tableCell}>Verdict</th>
            <th style={tableCell}>In plain words</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.claim}>
              <td style={tableCell}>{row.claim}</td>
              <td style={tableCell}><strong>{row.verdict}</strong></td>
              <td style={tableCell}>{row.plain}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

// Section 8's interactive element: the three meanings of "a second". The statements are NIST's; the three counts are our arithmetic.
export function SecondMeanings() {
  const [key, setKey] = useState<'earthDay' | 'ephemeris' | 'cesium'>('earthDay')
  const def = SECOND_DEFINITIONS.find((d) => d.key === key) ?? SECOND_DEFINITIONS[0]
  return (
    <div style={{ padding: '0.75rem 1rem', border: '1px solid #cbd5e1', borderRadius: '8px', backgroundColor: '#ffffff' }}>
      <p style={{ ...small, marginTop: 0 }}>
        <strong>Choose a meaning.</strong>{' '}
        {SECOND_DEFINITIONS.map((d) => (
          <button
            key={d.key}
            type="button"
            onClick={() => setKey(d.key)}
            aria-pressed={key === d.key}
            className="toggle-button"
            style={{ marginRight: '0.5rem', marginBottom: '0.25rem', padding: '0.25rem 0.75rem', fontSize: '0.8125rem', fontWeight: key === d.key ? 'bold' : 'normal', outline: key === d.key ? '2px solid #be185d' : 'none' }}
          >
            {d.label}
          </button>
        ))}
      </p>
      <p style={{ ...paragraph, fontSize: '0.875rem' }}>
        <strong>In force:</strong> {def.inForce}. <strong>What it counts:</strong> {def.counted}. <strong>The statement</strong> (NIST, “Second: The Past”): {def.statement}.
      </p>
      <p style={{ ...paragraph, fontSize: '0.875rem' }}>
        {key === 'earthDay' && (
          <>
            <strong>Our arithmetic:</strong> 24 × 60 × 60 = <strong>{fmt(secondsInOneEarthDay())}</strong> seconds in one Earth day. If the Earth turns a little faster or slower,
            every second changes with it.
          </>
        )}
        {key === 'ephemeris' && (
          <>
            <strong>Our arithmetic:</strong> 31,556,925.9747 ÷ 86,400 ≈ <strong>{daysInEphemerisYear().toFixed(4)}</strong> days in that year. The yardstick is now the Earth’s orbit, for the
            year 1900.
          </>
        )}
        {key === 'cesium' && (
          <>
            <strong>Our arithmetic:</strong> 9,192,631,770 × 86,400 = <strong>{fmt(cesiumCyclesInOneDay())}</strong> cesium cycles in one day of 86,400 seconds. The yardstick is now an atom,
            the same everywhere.
          </>
        )}
      </p>
      <p style={{ ...small, marginBottom: 0 }}>
        These counts are our own arithmetic on NIST’s statements, to show what each meaning counts; they are not measurements.
      </p>
    </div>
  )
}

export function ClockFieldGuide() {
  const quartzError = quartzDailyError(0.1)
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '2px solid #0066cc', fontSize: '0.875rem', color: '#333', lineHeight: 1.6 }}>
      <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.0625rem', color: '#0066cc' }}>The clock museum: a field guide</h3>
      <p style={paragraph}>
        Optional. Six short stops on the clocks you met in the introduction, then five more that sort popular ideas about clocks into myth, fact and
        open question, show the three meanings the second has had, set the dates on one timeline, and say how sure each statement is and where the
        pages we read differ. Each has the plain pages that tell the whole story. Everything on the page is about one clock at rest, as in this chapter.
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

      <Section n={7} title="Myth, fact or still a mystery?">
        <p style={paragraph}>Five ideas people have about clocks, sorted by what the official pages say. The pages are named in each row.</p>
        <MythTable />
        <Deeper items={[L.past, L.history, L.jpl, L.faq]} />
      </Section>

      <Section n={8} title="Three meanings of “a second”">
        <p style={paragraph}>
          The second you use today has not always been the same thing. Pick a meaning to see what it counts and what number it gives. Each one was
          the official second for its time.
        </p>
        <SecondMeanings />
        <Photo
          file="essen-parry-caesium-clock.jpg"
          alt="A black-and-white photograph of two men in suits and glasses standing at either end of a long horizontal metal frame crowded with pipes, brass fittings and tubes, in a laboratory with a white-brick wall behind them."
          width={620}
          height={360}
          maxWidth={560}
        >
          <strong>The first cesium clock that was steady enough to define time: Louis Essen (right) and a colleague at the National Physical Laboratory, 1955.</strong>{' '}
          <em>
            Credit: National Physical Laboratory, via <ExternalLink href="https://commons.wikimedia.org/wiki/File:Atomic_Clock-Louis_Essen.jpg">Wikimedia Commons</ExternalLink>.
            Commons marks it public domain under its “PD-UKGov” label (a UK Government photograph taken before 1 June 1957); the file page names no
            photographer and does not say which of the label’s conditions applies. Shown unchanged, 620 pixels wide. NIST’s caption names Essen (right);
            Commons names his colleague as J. V. L. Parry. NIST calls it “the world’s first practical cesium clock”; the Science Museum Group calls the same
            clock “the first successful atomic clock”.
          </em>
          <br />
          <strong>How to read it.</strong> The long frame between the two men <em>is</em> the clock. <strong>Look at</strong> its size: it stretches between the two men and is
          crowded with pipes and fittings. <strong>What it means:</strong> the first machine that counted atoms was a piece of laboratory equipment, not a watch.{' '}
          <strong>Why it matters:</strong> NIST says it was the first atomic clock stable enough to serve as a time standard, and that in 1967 the second was
          redefined according to Essen’s measurement of cesium’s vibrations. This page does not describe the machine’s parts, because the pages we read do not.{' '}
          <strong>Where the real picture comes from:</strong> <em>photographed</em> by the National Physical Laboratory in 1955; nothing here was calculated or imagined by us.
        </Photo>
        <Deeper items={[L.past, L.history, L.museum, L.commons]} />
      </Section>

      <Section n={9} title="A timeline">
        <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
            <tbody>
              {CLOCK_TIMELINE.map((row) => (
                <tr key={row.when}>
                  <td style={{ ...tableCell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{row.when}</td>
                  <td style={tableCell}>{row.what}</td>
                  <td style={{ ...tableCell, color: '#475569' }}>{row.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={small}>Only dates that appear on a page we read. The ammonia clock is dated by when it worked (1948) and by when it was shown (1949); the pages give both.</p>
        <Deeper items={[L.past, L.history, L.res4]} />
      </Section>

      <Section n={10} title="How sure are we?">
        <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
            <thead>
              <tr>
                <th style={tableCell}>Finding</th>
                <th style={tableCell}>How it is known</th>
                <th style={tableCell}>How sure</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style={tableCell}>The second was a slice of the Earth’s day until 1960, a slice of its year from 1960, and cesium vibrations from 1967</td><td style={tableCell}>NIST, “Second: The Past”; BIPM Resolution 4 repeats the 1967 wording</td><td style={tableCell}><strong>Published</strong>; the first two rest on one NIST page</td></tr>
              <tr><td style={tableCell}>A quartz watch counts 32,768 shakes per tick, and 0.1 Hz off is about 0.26 seconds a day</td><td style={tableCell}>NIST FAQ; the division is this page’s arithmetic</td><td style={tableCell}><strong>Published and calculated</strong></td></tr>
              <tr><td style={tableCell}>An atomic clock counts the vibration tied to an atom’s energy levels</td><td style={tableCell}>NASA JPL and the NIST FAQ</td><td style={tableCell}><strong>Published</strong></td></tr>
              <tr><td style={tableCell}>It does not use radioactive decay</td><td style={tableCell}>Neither page says so; both describe energy levels instead</td><td style={tableCell}><strong>Our reading</strong> of what the pages describe, not a sentence on a page</td></tr>
              <tr><td style={tableCell}>The ammonia clock came first and Essen’s cesium clock was the first steady enough for a standard</td><td style={tableCell}>NIST, “A Brief History of Atomic Time”</td><td style={tableCell}><strong>Published</strong>, on one page; the museum words it differently (section 11)</td></tr>
              <tr><td style={tableCell}>The second has not been redefined, and a decision is planned for 2030</td><td style={tableCell}>BIPM FAQ (version 2.2, 13 October 2026) and Resolution 4</td><td style={tableCell}><strong>Published</strong>; the plan can change, so this is true <strong>as of December 2026</strong></td></tr>
              <tr><td style={tableCell}>One day is {fmt(cesiumCyclesInOneDay())} cesium cycles</td><td style={tableCell}>86,400 × 9,192,631,770</td><td style={tableCell}><strong>Our calculation</strong>, exact for a day of 86,400 seconds</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section n={11} title="Where the sources differ, and what this guide does not tell you">
        <ul style={{ margin: 0, paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>
            <strong>The first atomic clock.</strong> NIST’s “A Brief History of Atomic Time” captions Lyons’s ammonia machine “the world’s first atomic clock” and Essen’s “the
            world’s first practical cesium clock”. The Science Museum Group calls Essen and Parry’s clock “the first successful atomic clock”. They give different
            tests for “first”, so this guide gives all three and does not pick one.
          </li>
          <li>
            <strong>How good Essen’s count was.</strong> For the 1958 count of cesium’s vibrations, “Second: The Past” gives “an error of a few parts per billion” and “A Brief
            History” gives “around {SOURCE_DIFFERENCES.cesium1958ErrorPartsPerBillion.nistBriefHistory} parts per billion”. Both are NIST pages; they appear to describe the same count and
            are not reconciled here.
          </li>
          <li>
            <strong>How accurate the 1955 clock was.</strong> The Science Museum Group says “a second in {SOURCE_DIFFERENCES.essenClockYearsPerSecondScienceMuseum} years”; the NIST pages read give no figure for it.
          </li>
          <li>
            <strong>How many laboratories feed world time.</strong> BIPM: around {SOURCE_DIFFERENCES.utcContributors.bipmLabs} laboratories and approximately {SOURCE_DIFFERENCES.utcContributors.bipmClocks} clocks (section 4). NIST’s
            “How Do We Know What Time It Is?” (updated 28 May 2025): “Some {SOURCE_DIFFERENCES.utcContributors.nistOtherLabs} other labs around the world send data from around {SOURCE_DIFFERENCES.utcContributors.nistClocks} clocks to BIPM as well.”
            The counts differ, and the pages may be counting differently.
          </li>
          <li>
            <strong>Still open.</strong> BIPM’s Resolution 4 says there is no consensus on a single atom or several, and that some mandatory criteria are not yet met. Which
            atom, or whether a blend, is undecided as of December 2026.
          </li>
          <li>
            <strong>Not covered.</strong> How a clock behaves in other situations (later chapters), and the experimental “nuclear clock” NIST’s history page mentions.
            The original papers (Essen’s 1955 and 1958 work) were not read.
          </li>
        </ul>
      </Section>

      <p style={{ ...small, marginTop: '1.5rem', marginBottom: 0 }}>
        <strong>About the sources.</strong> The quotations in sections 1 to 6 were read on 6 December 2026, and those in sections 7 to 11 on 19 December 2026,
        through a tool that summarises each page (it cut quotations at 125 characters), so the wording is close to the pages’ own, not guaranteed word for
        word. The tick counter and its sentences, the remark that UTC’s clocks are compared with one another, the three counts under “Three meanings of a second” and the “not radioactive” reading in section 10 are our own words or arithmetic and do not come
        from a page.
      </p>
    </div>
  )
}
