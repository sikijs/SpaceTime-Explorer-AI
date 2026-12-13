import type { ReactNode } from 'react'
import {
  CLOCK_COST_AXIS,
  GPS_GUIDE_FACTS,
  SMARTPHONE_TYPICAL_ERROR_METRES,
  clockCostBars,
  clockSteadinessRatios,
  galileoHeightNet,
  lightDistanceMetres,
  logFraction,
  uncorrectedClockCheck,
} from '../physics/gpsTimeDilationExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravity and Curved Spacetime, Experiment 9: "The GPS field guide" (Step 10, 13 December 2026), shown after the tutor's explanation so that it gives away nothing before the
// learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/gravity-and-curved-spacetime/09-fieldguide-draft-wording.md (owner's "all defaults", 13 December 2026). Every number
// comes from the physics module (CLAUDE.md §9). All sources were read through a summarising fetch tool, and each quoted fragment was then re-checked against the live page.
// No source states reuse terms for its images, so no image is copied.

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
      ? 'Real measurements and observations, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

const thousands = (x: number) => Math.round(x).toLocaleString('en-US')
const metresText = (m: number) => (m >= 1000 ? `${(m / 1000).toFixed(1)} km` : m < 10 ? `${m.toFixed(1)} m` : `${Math.round(m)} m`)

const LINKS = [
  { href: 'https://www.gps.gov/gps-accuracy', label: 'GPS.gov, “GPS Accuracy”', what: 'how accurate a phone, the satellite signal and a timing receiver are, with the figures GPS.gov commits to.' },
  { href: 'https://www.gps.gov/gps-and-telling-time', label: 'GPS.gov, “GPS and Telling Time”', what: 'how GPS gives users the time to within 100 billionths of a second, and who relies on it.' },
  { href: 'https://www.gps.gov/space-segment', label: 'GPS.gov, “Space Segment”', what: 'how many satellites fly, how high, and how they are arranged so that at least four are in view almost everywhere.' },
  { href: 'https://www.nasa.gov/directorates/somd/space-communications-navigation-program/gps/', label: 'NASA, “GPS”', what: 'a short history, from the first satellite in 1978, and how a receiver works out its position.' },
  { href: 'https://www.esa.int/articles/what-about-errors', label: 'ESA, “What about errors?”', what: 'why a receiver’s cheap clock does not spoil the position, and how it keeps resetting its time (2011).' },
  { href: 'https://www.esa.int/articles/about-us/directorates/resilience-navigation-and-connectivity/navigation/galileo/galileo-satellites', label: 'ESA, “Galileo satellites and constellation”', what: 'the Galileo satellites’ orbits, their atomic clocks and how accurate those clocks are.' },
]

// ---- Section 3: our own bar diagram on a logarithmic axis (calculated here) ----
const X0 = 280
const W = 450
const TICKS = [1, 10, 100, 1000, 10000, 100000]

function ClockCostDiagram() {
  const bars = clockCostBars()
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const colours = ['#2dd4bf', '#fbbf24', '#fb923c', '#f472b6']
  const labels = ['16 nanoseconds', '100 nanoseconds', '1 microsecond', 'One day of the page’s relativity gain']
  const sub = ['the smartphone’s typical error', 'GPS.gov’s time accuracy', '', 'about 38.5 microseconds']
  return (
    <svg viewBox="0 0 760 330" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Four bars on a logarithmic axis showing how far light travels in four times: ${bars.map((b, i) => `${labels[i]}, ${metresText(b.metres)}`).join('; ')}. Calculated here.`}>
      <text x={16} y={22} fill={text} fontSize={15} fontWeight="bold">How far light goes in a given time, in metres (calculated here)</text>
      {TICKS.map((t) => {
        const x = X0 + logFraction(t, CLOCK_COST_AXIS.minMetres, CLOCK_COST_AXIS.maxMetres) * W
        return (
          <g key={t}>
            <line x1={x} y1={40} x2={x} y2={240} stroke={muted} strokeDasharray="3 4" />
            <text x={x} y={256} fill={muted} fontSize={11} textAnchor="middle">{t.toLocaleString('en-US')}</text>
          </g>
        )
      })}
      {bars.map((b, i) => {
        const y = 52 + i * 46
        const w = logFraction(b.metres, CLOCK_COST_AXIS.minMetres, CLOCK_COST_AXIS.maxMetres) * W
        return (
          <g key={b.key}>
            <text x={16} y={y + 12} fill={text} fontSize={12}>{labels[i]}</text>
            {sub[i] && <text x={16} y={y + 26} fill={muted} fontSize={10}>{sub[i]}</text>}
            <rect x={X0} y={y} width={w} height={28} fill={colours[i]} rx={2} />
            <text x={X0 + w + 8} y={y + 19} fill={text} fontSize={12}>{metresText(b.metres)}</text>
          </g>
        )
      })}
      <text x={X0 + W / 2} y={276} fill={muted} fontSize={11} textAnchor="middle">metres, on a logarithmic axis: each step to the right is ten times more</text>
      <text x={16} y={302} fill={muted} fontSize={11}>The first bar is the time that matches the smartphone’s 4.9 m. Every bar is calculated here from the speed of light.</text>
      <text x={16} y={320} fill={muted} fontSize={11}>The last bar is the page’s own net gain for a GPS-height clock in one day, turned into a distance.</text>
    </svg>
  )
}

function Timeline() {
  const f = GPS_GUIDE_FACTS
  const items: { when: string; what: string; src: string }[] = [
    { when: '23 Jun 1977', what: 'NTS-2 is launched with the first caesium atomic clock put in orbit (the tutor’s point 8).', src: 'Ashby' },
    { when: String(f.nasa.firstNavstarLaunch), what: 'The first NAVSTAR satellite is launched.', src: 'NASA' },
    { when: String(f.nasa.fullyOperational24Satellites), what: 'The 24-satellite system is fully operational.', src: 'NASA' },
    { when: '2014', what: 'Galileo satellites 5 and 6 are stranded in the wrong orbits.', src: 'ESA' },
    { when: '4 Dec 2018', what: 'ESA reports the Galileo relativity result (the tutor’s point 9).', src: 'ESA' },
    { when: '3 Jul 2023', what: `GPS counts ${f.gpsGov.satellitesOn3July2023} operational satellites.`, src: 'GPS.gov' },
  ]
  return (
    <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
      <tbody>
        {items.map((t) => (
          <tr key={t.when + t.what}>
            <td style={{ ...cell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t.when}</td>
            <td style={cell}>{t.what}</td>
            <td style={{ ...cell, color: 'var(--text-muted)' }}>{t.src}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function GpsTimeDilationFieldGuide() {
  const f = GPS_GUIDE_FACTS
  const phone = uncorrectedClockCheck()
  const bars = clockCostBars()
  const steady = clockSteadinessRatios()
  const galileo = galileoHeightNet()
  const gpsNet = galileo.gpsNetMicrosecondsPerDay
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The GPS field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        On the page you saw why a satellite’s clock runs fast, and how scientists checked it. This guide shows how a phone uses those clocks: how it finds its place and its own time, what a small clock error costs in metres, how steady the clocks
        are, which other satellite systems exist, and what else GPS time is used for. Nine short sections, with the sources beside them. Every item is marked as a measurement, a calculation made on this page, or something still open.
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
              <td style={cell}>“Your phone needs an atomic clock to use GPS.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESA says receivers have to make do with “small quartz oscillators like those found in a wristwatch”, and re-set their time to the satellites’ time continuously.</td>
            </tr>
            <tr>
              <td style={cell}>“The satellites track your phone.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA says each satellite transmits its position and time, and receivers pick up the signals. Your phone only listens.</td>
            </tr>
            <tr>
              <td style={cell}>“Only the United States has satellite navigation.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>GPS.gov lists other systems: BeiDou, Galileo, GLONASS, NavIC and QZSS (section 5).</td>
            </tr>
            <tr>
              <td style={cell}>“GPS is only for maps.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>GPS.gov: “Major communications networks, banking systems, financial markets, and power grids depend heavily on GPS for precise timing and time synchronization.”</td>
            </tr>
            <tr>
              <td style={cell}>“Without the relativity correction GPS would be a little off.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>ESA says uncorrected, it would cause “navigation errors of around 10 km daily” (about {(bars[3].metres / 1000).toFixed(1)} km with the page’s own number).</td>
            </tr>
            <tr>
              <td style={cell}>“GPS is a recent invention.”</td>
              <td style={cell}><strong>Fact, partly</strong></td>
              <td style={cell}>NASA says the first NAVSTAR satellite launched in {f.nasa.firstNavstarLaunch} and the 24-satellite system was fully operational in {f.nasa.fullyOperational24Satellites}.</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How a phone finds its place and its own time">
        <Label kind="measured" />
        <p style={paragraph}>
          NASA says each satellite transmits its position and time at regular intervals, and that the receiver works out its position by calculating how long the signals took to reach it. ESA adds that the receiver compares “time marks” on the signals
          with the time on its own clock; because the speed of light is known, the travel time gives a distance, and combining several satellites pins down the receiver’s place.
        </p>
        <p style={paragraph}>
          But the receiver’s own clock is only a wristwatch-grade quartz clock, so its times are a little wrong. ESA says the solution is to re-set the receiver’s time to the satellite’s time continuously, using signals from at least four satellites. GPS.gov
          says the 24-slot arrangement of the satellites ensures that users can view at least four satellites from virtually any point on the planet.
        </p>
        <Label kind="page-numbers" />
        <p style={paragraph}>
          <strong>Our own explanation, not a source’s.</strong> A place needs three numbers (how far east, north and up). The receiver’s clock error is a fourth unknown. Four unknowns need four signals. None of the pages we read gives this reason, so it is ours.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Stated:</em> NASA (updated {f.nasa.pageUpdated}), ESA (“What about errors?”, 3 August 2011) and GPS.gov (read 13 December 2026; its pages print no date). <em>Our explanation:</em> the count of unknowns.
        </p>
      </Section>

      <Section n={3} title="What a clock error costs in metres">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Light goes about 30 centimetres in a nanosecond (the page’s introduction), so a timing error turns into a distance error. GPS.gov says smartphones are typically accurate to within a {SMARTPHONE_TYPICAL_ERROR_METRES} m radius under open sky. {SMARTPHONE_TYPICAL_ERROR_METRES} m is
          what light covers in about {phone.equivalentNanoseconds.toFixed(0)} nanoseconds ({SMARTPHONE_TYPICAL_ERROR_METRES} ÷ 0.2998 metres per nanosecond), so a clock error of about {phone.equivalentNanoseconds.toFixed(0)} nanoseconds is already as large as a smartphone’s typical error.
        </p>
        <p style={paragraph}>
          Now put in the page’s own relativity number. A satellite clock at GPS height gains {(phone.netFraction * 1e10).toFixed(2)} × 10⁻¹⁰ of a second each second (the net in tutor point 4). It would add {phone.equivalentNanoseconds.toFixed(0)} nanoseconds in about{' '}
          {Math.round(phone.secondsToReach)} seconds. So, left uncorrected, this effect alone would use up a smartphone’s whole {SMARTPHONE_TYPICAL_ERROR_METRES} m in well under a minute. (This is a calculation made on this page. The {SMARTPHONE_TYPICAL_ERROR_METRES} m includes errors from other causes, so this shows how fast the one
          effect adds up, not a precise error budget.)
        </p>
        <ClockCostDiagram />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this diagram.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each bar</strong> shows how far light travels in the time written beside it. A nanosecond is a billionth of a second and a microsecond a millionth. A longer bar means a bigger distance error.</li>
            <li><strong>The axis is logarithmic.</strong> Each dashed line is ten times the one before: 1, 10, 100, 1,000, 10,000 and 100,000 metres. That lets one picture hold a few metres and many kilometres. A bar twice as long is many times more.</li>
            <li><strong>Teal</strong> is the time that matches a smartphone’s typical {SMARTPHONE_TYPICAL_ERROR_METRES} m. <strong>Yellow</strong> is 100 nanoseconds, the time accuracy GPS.gov says users can reach. <strong>Orange</strong> is 1 microsecond. <strong>Pink</strong> is one day of the page’s relativity gain for a GPS-height clock.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> {phone.equivalentNanoseconds.toFixed(0)} nanoseconds × 0.2998 metres per nanosecond = {SMARTPHONE_TYPICAL_ERROR_METRES} m. 1 microsecond = 1,000 nanoseconds, so 1,000 × 0.2998 = {Math.round(lightDistanceMetres(1e-6))} m. The page’s {gpsNet.toFixed(1)} microseconds in a day × 299.8 m per microsecond = {(bars[3].metres / 1000).toFixed(1)} km.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The teal bar, the shortest.', means: `A timing error of only about ${phone.equivalentNanoseconds.toFixed(0)} nanoseconds is as big as a smartphone’s typical ${SMARTPHONE_TYPICAL_ERROR_METRES} m error.`, matters: 'satellite clocks must be right to a few billionths of a second, not just thousandths or millionths.' },
              { look: 'The step from the yellow bar to the orange bar.', means: `100 nanoseconds is ${Math.round(bars[1].metres)} m and 1 microsecond is ${Math.round(bars[2].metres)} m.`, matters: 'even the time accuracy GPS.gov quotes for users would be too coarse for a phone to find its place to a few metres.' },
              { look: 'The pink bar, the longest.', means: `One day of the page’s relativity gain, left alone, is about ${(bars[3].metres / 1000).toFixed(1)} km of error.`, matters: 'this is why the correction is built in: without it, a day’s drift would make the system useless for navigation.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> GPS.gov’s {SMARTPHONE_TYPICAL_ERROR_METRES} m (read 13 December 2026; no date or confidence level printed) and its 100 billionths of a second. <em>Calculated here:</em> every bar, from the speed of light and the page’s net. <em>Imagined:</em> nothing. We copy no picture from GPS.gov.
        </p>
      </Section>

      <Section n={4} title="How steady are the clocks?">
        <Label kind="measured" />
        <p style={paragraph}>
          ESA says a Galileo satellite’s passive hydrogen maser clock measures time to within 0.45 nanoseconds over 12 hours, and its rubidium back-up clocks to within 1.8 nanoseconds. NASA says each GPS satellite has redundant atomic clocks.
        </p>
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Over the same 12 hours the page’s relativity gain for a GPS-height clock adds up to about {(steady.shiftOver12HoursNanoseconds / 1000).toFixed(0)} microseconds ({gpsNet.toFixed(1)} ÷ 2), which is {thousands(steady.shiftOver12HoursNanoseconds)} nanoseconds. That is about {thousands(Math.round(steady.overMaser / 1000) * 1000)} times the
          maser’s 0.45 and about {thousands(Math.round(steady.overRubidium / 1000) * 1000)} times the rubidium’s 1.8. The effect is far bigger than the clocks’ own errors, which is why it has to be corrected, and why such steady clocks can see it.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Stated:</em> ESA (“Galileo satellites and constellation”, 17 November 2026), NASA. <em>Calculated here:</em> the two ratios.
        </p>
      </Section>

      <Section n={5} title="Not only GPS: other systems and their heights">
        <Label kind="measured" />
        <p style={paragraph}>
          GPS.gov lists other systems: BeiDou (“35 satellites”), Galileo (“24+”), GLONASS (“24+”), NavIC (“7”) and QZSS (“7+”). Its page prints no date for those counts. ESA says Galileo’s satellites fly in {f.galileo.planes} orbital planes at {galileo.altitudeKm.toLocaleString('en-US')} km, with {f.galileo.operational} satellites and {f.galileo.spares} spares;
          GPS.gov says GPS flies at about {f.gpsGov.altitudeKm.toLocaleString('en-US')} km.
        </p>
        <Label kind="page-numbers" />
        <p style={paragraph}>
          The balance altitude on this page, where the speed and height effects cancel, is about {Math.round(galileo.balanceAltitudeKm).toLocaleString('en-US')} km. Both systems are far above it, so the height effect wins and their clocks run fast. With this page’s own formula for a circular orbit, a Galileo-height clock gains
          about {galileo.netMicrosecondsPerDay.toFixed(1)} microseconds a day, a little more than the GPS-height {gpsNet.toFixed(1)}. (Calculated here from the page’s simplified formula. It is not a published figure, and we found no source that states Galileo’s actual correction.)
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Stated:</em> GPS.gov, ESA. <em>Calculated here:</em> the {galileo.netMicrosecondsPerDay.toFixed(1)}. We found no Galileo orbital period on ESA’s pages, so we give none.
        </p>
      </Section>

      <Section n={6} title="Beyond maps: GPS as a clock">
        <Label kind="measured" />
        <p style={paragraph}>
          GPS.gov says GPS enables users to determine the time to within {f.gpsGov.timeWithinNanoseconds} billionths of a second, and that major communications networks, banking systems, financial markets and power grids depend heavily on it for precise timing and
          synchronisation. For a specialised time-transfer receiver at a fixed location, GPS.gov’s standard is a time accuracy of ≤{f.gpsGov.timeTransferNanoseconds} nanoseconds relative to UTC(USNO), 95 percent of the time. The relativity correction that keeps the blue dot right also keeps the satellites’ time right for those
          users. (That last link is our summary: GPS.gov’s pages do not name the relativity correction in this context.)
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Stated:</em> GPS.gov, “GPS and Telling Time”, “What Is GPS?” and “GPS Accuracy” (read 13 December 2026; no dates printed).
        </p>
      </Section>

      <Section n={7} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page that was read are used.</p>
      </Section>

      <Section n={8} title="How sure are we?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>GPS satellite clocks run about 38 microseconds a day fast</td>
              <td style={cell}>NIST; the page’s own calculation; the NTS-2 and Galileo checks</td>
              <td style={cell}><strong>Settled</strong>; the page’s own figures: about 1 percent (NTS-2) and 0.0002 percent (Galileo, height effect only)</td>
            </tr>
            <tr>
              <td style={cell}>A smartphone is typically within {SMARTPHONE_TYPICAL_ERROR_METRES} m under open sky</td>
              <td style={cell}>GPS.gov</td>
              <td style={cell}><strong>Stated</strong>; no confidence level given</td>
            </tr>
            <tr>
              <td style={cell}>An uncorrected {gpsNet.toFixed(1)} µs a day would add {SMARTPHONE_TYPICAL_ERROR_METRES} m in about {Math.round(phone.secondsToReach)} seconds</td>
              <td style={cell}>Calculated here</td>
              <td style={cell}><strong>A calculation</strong>, using one effect only</td>
            </tr>
            <tr>
              <td style={cell}>Galileo-height clocks gain about {galileo.netMicrosecondsPerDay.toFixed(1)} µs a day</td>
              <td style={cell}>Calculated here with the page’s formula</td>
              <td style={cell}><strong>A calculation, not a published figure</strong></td>
            </tr>
            <tr>
              <td style={cell}>A receiver needs at least four satellites</td>
              <td style={cell}>ESA, GPS.gov</td>
              <td style={cell}><strong>Stated</strong>; the reason (an extra unknown for the clock) is our explanation</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={9} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>How many satellites.</strong> NASA says “over 30”; GPS.gov counted {f.gpsGov.satellitesOn3July2023} operational on 3 July 2023 and says GPS “now effectively operates as a 27-slot constellation”. The guide says {f.gpsGov.satellitesOn3July2023}, with its date.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>How accurate.</strong> NASA Space Place (2019) says “within a few yards”; GPS.gov says {SMARTPHONE_TYPICAL_ERROR_METRES} m for a smartphone and that the {f.gpsGov.signalInSpaceErrorMetres.toFixed(1)} m signal-in-space error “is not user accuracy”. The guide uses {SMARTPHONE_TYPICAL_ERROR_METRES} m.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>How steady a clock is.</strong> ESA’s 2018 page says “one second in three million years” for the Galileo hydrogen maser; ESA’s 2011 “What about errors?” says “one second in 100 million years” for the “super-accurate” satellite clocks. These are different claims about different clocks, and the guide
            quotes neither as a general rule.
          </li>
          <li>
            <strong>Not covered:</strong> the small corrections from the Earth’s spin and the oval orbit (the tutor’s point 7), other error sources such as the atmosphere and buildings, augmentation systems, the full arithmetic of a receiver, and the date GPS was first declared operational beyond NASA’s {f.nasa.fullyOperational24Satellites}. We found no page we could read for those.
          </li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Six pages, all opening in a new tab. (The pages listed above, after the tutor, are not repeated. The GPS.gov pages print no date.)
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
        <strong>Source note.</strong> Read on 13 December 2026, each through a summarising fetch tool and then re-checked against the live page: GPS.gov’s “GPS Accuracy”, “GPS and Telling Time”, “What Is GPS?”, “Space Segment” and “Other Global Navigation Satellite Systems” (none prints a date; GPS.gov’s
        older addresses no longer open, so we use the current ones), NASA’s “GPS” (updated 25 September 2023), ESA’s “What about errors?” (3 August 2011), “What is Galileo?” and “Galileo satellites and constellation” (17 November 2026), and ESA’s 2018 Galileo relativity release. No page states how its images may be
        reused, so we show none. Where we could find no page we could read: why four satellites are needed (our own reasoning, marked); the date GPS was first declared operational and when civilian accuracy was improved (not claimed); Galileo’s orbital period; the confidence level of the {SMARTPHONE_TYPICAL_ERROR_METRES} m; a dated count of the other
        systems’ satellites. As of December 2026.
      </p>
    </div>
  )
}
