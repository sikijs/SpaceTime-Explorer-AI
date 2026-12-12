import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  EQUIVALENCE_TEST_LADDER,
  EQUIVALENCE_TIMELINE,
  GRAVITY_SHARE_STOPS,
  MICROSCOPE_RESULT,
  NASA_GLENN_GRAVITY_PERCENT,
  NASA_GLENN_HEIGHT_MILES,
  NASA_STATION_GRAVITY_PERCENT,
  circularOrbitSpeedAtHeight,
  gravityShareAtHeight,
  metersPerSecondToMilesPerHour,
} from '../physics/equivalencePrincipleExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravity and Curved Spacetime, Experiment 1: "The equivalence principle field guide", shown after the tutor's explanation so that it gives away nothing before
// the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/gravity-and-curved-spacetime/01-reaudit-draft-wording.md, section 8 (owner's "all defaults",
// 2026-12-12). Sources and how they were read: 01-reaudit-source-recheck.md (most pages through a summarising tool; the MICROSCOPE paper's full text through ar5iv;
// the NASA STEM page and the NASA Science Apollo page as raw text). The numbers come from the physics module (CLAUDE.md §9). Pattern copied from Cosmic Horizons 7.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const

const SUPERSCRIPT: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
// 2.7e-15 -> "2.7 × 10⁻¹⁵"
export function formatPrecision(value: number): string {
  const [mantissa, exponent] = value.toExponential(1).split('e')
  const m = parseFloat(mantissa).toString()
  const e = String(parseInt(exponent, 10)).split('').map((c) => SUPERSCRIPT[c]).join('')
  return `${m} × 10${e}`
}
const parts15 = (v: number) => (v / 1e-15).toFixed(1).replace('-', '\u2212')

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section
      style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}
    >
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'quiz' | 'summary' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'quiz'
          ? 'Statements people make, checked against the sources'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'quiz' ? '#b45309' : '#0369a1'
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

// ---- the links (read on 2026-12-12; see the source re-check) ----
interface GuideLinkData {
  href: string
  label: string
  what: string
}
export const GUIDE_LINKS: Record<string, GuideLinkData> = {
  stem: {
    href: 'https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-microgravity-grades-5-8/',
    label: 'NASA: "What Is Microgravity?" (for students)',
    what: 'why astronauts float, and how much gravity there still is at the station’s height. (NASA STEM Team; updated 18 November 2026.)',
  },
  glenn: {
    href: 'https://www.nasa.gov/centers-and-facilities/glenn/what-is-microgravity/',
    label: 'NASA: "What is Microgravity?" (Glenn)',
    what: 'the apple, the astronaut and the station all falling together. (NASA; updated 25 July 2023.)',
  },
  einstein: {
    href: 'https://www.einstein-online.info/en/spotlight/equivalence_principle/',
    label: 'Einstein Online: "The elevator, the rocket, and gravity: the equivalence principle"',
    what: 'the cabin-and-rocket idea, and why a big enough cabin can tell the two apart. The site shows a server error in its sidebar, but the article reads normally. (Max Planck Institute for Gravitational Physics, by Markus Pössel.)',
  },
  apolloPage: {
    href: 'https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo_15_feather_drop.html',
    label: 'NASA: "Apollo 15 Hammer-Feather Drop"',
    what: 'the short account of the drop, with the masses. (NASA Space Science Data Coordinated Archive; updated 31 March 2023.)',
  },
  apolloVideo: {
    href: 'https://science.nasa.gov/resource/the-apollo-15-hammer-feather-drop/',
    label: 'NASA Science: "The Apollo 15 Hammer-Feather Drop" (video)',
    what: 'the television pictures of the drop. (NASA; page dated 16 July 2018.)',
  },
  microscopePaper: {
    href: 'https://arxiv.org/abs/2209.15487',
    label: 'MICROSCOPE mission: final results of the test of the Equivalence Principle',
    what: 'the paper (Touboul and colleagues, Physical Review Letters 129, 121102, 2022). Written for scientists; the abstract is readable.',
  },
  cnes: {
    href: 'https://cnes.fr/en/projects/microscope',
    label: 'CNES: "MICROSCOPE"',
    what: 'the French space agency’s page on the satellite. (No date on the page.)',
  },
  imperial: {
    href: 'https://www.imperial.ac.uk/news/239852/satellite-mission-confirms-cornerstone-general-relativity/',
    label: 'Imperial College London: "Satellite mission confirms cornerstone of general relativity is unshakeable"',
    what: 'a plain account of the result. (A university news page, 20 September 2022, not a space-agency page.)',
  },
  cssAtoms: {
    href: 'https://phys.org/news/2026-09-physicists-weak-equivalence-principle-orbiting.html',
    label: 'phys.org: "Physicists test the weak equivalence principle in an orbiting space station" (2 September 2026)',
    what: 'a news report of the China Space Station atom test. (Not an official source; the journal paper was not read.)',
  },
  orbit: {
    href: 'https://spaceplace.nasa.gov/orbits/en',
    label: 'NASA Space Place: "What Is an Orbit?"',
    what: 'why an orbiting object is always falling toward the planet but never reaches it. (Updated 29 September 2023.)',
  },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={GUIDE_LINKS[id].href}>{GUIDE_LINKS[id].label}</ExternalLink>: {GUIDE_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. True or false? ----
const station = GRAVITY_SHARE_STOPS.find((s) => s.key === 'station')!
const QUIZ: Array<{ q: string; truth: boolean; answer: ReactNode }> = [
  {
    q: '“There is no gravity on the space station.”',
    truth: false,
    answer: (
      <>
        NASA says Earth&rsquo;s gravity at the station&rsquo;s height is about {NASA_STATION_GRAVITY_PERCENT} percent of its strength on the ground ({NASA_GLENN_GRAVITY_PERCENT} percent at about{' '}
        {NASA_GLENN_HEIGHT_MILES} miles up, NASA Glenn). The astronauts float because they are falling, not because gravity has gone.
      </>
    ),
  },
  {
    q: '“In a vacuum, a hammer falls faster than a feather.”',
    truth: false,
    answer: (
      <>
        NASA Glenn: &ldquo;all objects, regardless of size or shape or weight, free fall with the same acceleration.&rdquo; On the Moon, at the end of the last Apollo 15 moonwalk, David Scott dropped a
        hammer and a feather together; NASA says they &ldquo;strike the lunar surface simultaneously&rdquo;.
      </>
    ),
  },
  {
    q: '“Sealed in a small room, you could tell whether you were on a planet or in a rocket by dropping a ball.”',
    truth: false,
    answer: (
      <>
        For a small room, no. Einstein Online says the occupant cannot tell the two apart. In a very large room you can, because gravity is not quite the same at every point (tides: Experiment 3 of this
        chapter).
      </>
    ),
  },
]

function TrueFalseQuiz() {
  const [choice, setChoice] = useState<Array<boolean | null>>(QUIZ.map(() => null))
  return (
    <div>
      {QUIZ.map((item, i) => (
        <div key={item.q} style={{ marginBottom: '0.9rem' }}>
          <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>{item.q}</p>
          {choice[i] === null ? (
            <div>
              {[true, false].map((value) => (
                <button
                  key={String(value)}
                  type="button"
                  className="toggle-button"
                  onClick={() => setChoice((c) => c.map((v, j) => (j === i ? value : v)))}
                  style={{ marginRight: '0.5rem', padding: '0.35rem 0.9rem', fontSize: '0.875rem' }}
                >
                  {value ? 'True' : 'False'}
                </button>
              ))}
            </div>
          ) : (
            <p style={{ margin: 0, padding: '0.5rem 0.75rem', borderLeft: `4px solid ${TEAL}`, backgroundColor: 'rgba(45, 212, 191, 0.08)' }}>
              <strong>You said {choice[i] ? 'true' : 'false'}. It is {item.truth ? 'true' : 'false'}.</strong> {item.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

// ---- 2. How much gravity is there up there? ----
function GravitySlider() {
  const [index, setIndex] = useState(GRAVITY_SHARE_STOPS.findIndex((s) => s.key === 'station'))
  const stop = GRAVITY_SHARE_STOPS[index]
  const share = gravityShareAtHeight(stop.heightMeters) * 100
  const speed = circularOrbitSpeedAtHeight(stop.heightMeters)
  const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const }
  return (
    <div>
      <label htmlFor="equivalence-gravity-slider" style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.25rem' }}>
        Where: {stop.label}
      </label>
      <input
        id="equivalence-gravity-slider"
        type="range"
        min={0}
        max={GRAVITY_SHARE_STOPS.length - 1}
        step={1}
        value={index}
        onChange={(e) => setIndex(parseInt(e.target.value, 10))}
        style={{ width: '100%', accentColor: GUIDE }}
      />
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%', marginTop: '0.5rem' }}>
        <tbody>
          <tr><th style={cell}>Height above the ground</th><td style={cell}>{(stop.heightMeters / 1000).toLocaleString('en-US', { maximumFractionDigits: 0 })} km</td></tr>
          <tr><th style={cell}>Earth’s pull, as a share of its pull on the ground</th><td style={cell}>{share >= 10 ? share.toFixed(1) : share >= 1 ? share.toFixed(2) : share.toFixed(4)} percent</td></tr>
          <tr><th style={cell}>Speed a circular orbit would need there</th><td style={cell}>{(speed / 1000).toFixed(2)} km/s ({(Math.round(metersPerSecondToMilesPerHour(speed) / 10) * 10).toLocaleString('en-US')} miles an hour)</td></tr>
        </tbody>
      </table>
      <p style={note}>
        At about {(station.heightMeters / 1000).toFixed(0)} km the share is {(gravityShareAtHeight(station.heightMeters) * 100).toFixed(1)} percent by this page’s calculation; NASA says about {NASA_STATION_GRAVITY_PERCENT} percent ({NASA_GLENN_GRAVITY_PERCENT} at about {NASA_GLENN_HEIGHT_MILES} miles). The two rounded differently.
      </p>
      <div style={{ marginTop: '0.75rem' }}>
        <LookForList
          items={[
            {
              look: 'the share at the 400-kilometre stop.',
              means: `at the station’s height gravity is still about ${(gravityShareAtHeight(station.heightMeters) * 100).toFixed(1)} percent as strong as on the ground.`,
              matters: 'gravity has not switched off up there. The astronauts float because they are falling around Earth, as in the tutor’s point 3.',
            },
            {
              look: `the share at the GPS stop (${(gravityShareAtHeight(GRAVITY_SHARE_STOPS.find((s) => s.key === 'gps')!.heightMeters) * 100).toFixed(2)} percent) and the geostationary stop (${(gravityShareAtHeight(GRAVITY_SHARE_STOPS.find((s) => s.key === 'geostationary')!.heightMeters) * 100).toFixed(2)} percent).`,
              means: `the farther out, the weaker the pull, but it never reaches zero. At the Moon’s distance it is still ${(gravityShareAtHeight(GRAVITY_SHARE_STOPS.find((s) => s.key === 'moon')!.heightMeters) * 100).toFixed(3)} percent, enough to hold the Moon in orbit (NASA STEM: “Gravity is what holds the moon in orbit around Earth”).`,
              matters: 'a place with “no gravity” does not exist. “Weightless” means falling, not far away.',
            },
          ]}
        />
      </div>
      <p style={note}>
        <strong>Where the real numbers come from.</strong> <em>Calculated here</em> from one formula, (R ÷ (R + height))², with Earth’s radius R = 6,371 km, and the speed √(GM ÷ (R + height)); the station, GPS
        and geostationary heights are the ones Experiment 9 of this chapter uses. <em>Measured by others:</em> NASA’s “about {NASA_STATION_GRAVITY_PERCENT} percent” and {NASA_GLENN_GRAVITY_PERCENT} percent. Nothing on
        this slider is imagined.
      </p>
      <figure style={{ margin: '1rem 0 0', padding: 0 }}>
        <img
          src={`${import.meta.env.BASE_URL}images/gravity-equivalence/s132e009140-nasa-iss-crew.jpg`}
          alt="Three smiling astronauts inside the space station. One floats upside down at the top left, one floats in the middle, and one floats at the right in a red shirt."
          width={1280}
          height={874}
          style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
        />
        <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }}>
          <strong>A real photograph from inside the space station.</strong> “STS-132 and Expedition 32 Crewmembers during Joint Operations”, 22 May 2010. <em>Image: NASA, NASA Image and Video Library, ID
          s132e009140. (The record names three astronauts; we do not say which is which.)</em>
          <br />
          <strong>Look at</strong> the astronaut at the top, who is upside down, and the astronaut in the middle, who is floating. <strong>What it means:</strong> nobody is standing on anything, and “up” and
          “down” do not matter, because everyone is falling together with the station. <strong>Why it matters:</strong> it is the same free fall as the apple in the tutor’s point 3, here with people.
          <br />
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> a photograph taken aboard the station. It is a real picture, not one of this page’s drawings, and it carries no guess mark.
        </figcaption>
      </figure>
      <GuideLinks ids={['stem', 'glenn', 'orbit']} />
    </div>
  )
}

// ---- 5. The timeline ----
function Timeline() {
  return (
    <div>
      <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
        {EQUIVALENCE_TIMELINE.map((e) => (
          <li key={e.when} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
            <strong style={{ color: GUIDE }}>{e.when}.</strong> {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
          </li>
        ))}
      </ol>
      <p style={note}>
        Not on the timeline: Einstein’s “happiest thought” (we found no source we could check) and the Leaning Tower story (most historians doubt it, according to Physics World).
      </p>
    </div>
  )
}

// ---- 6. The ladder ----
function Ladder() {
  const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
  return (
    <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
      <thead>
        <tr>
          <th style={cell}>Test</th>
          <th style={cell}>When</th>
          <th style={cell}>A difference smaller than</th>
          <th style={cell}>Note</th>
        </tr>
      </thead>
      <tbody>
        {EQUIVALENCE_TEST_LADDER.map((t) => (
          <tr key={t.key}>
            <td style={cell}>{t.label}</td>
            <td style={cell}>{t.year}</td>
            <td style={cell}>{formatPrecision(t.precision)}</td>
            <td style={cell}>{t.note} <span style={{ color: 'var(--text-muted)' }}>({t.source})</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function EquivalencePrincipleFieldGuide() {
  const m = MICROSCOPE_RESULT
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The equivalence principle field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        Now that you have the explanation, here is a closer look at the idea: seven short sections, with the sources beside them. Open any of them in any order.
      </p>

      <Section n={1} title="True or false?">
        <Label kind="quiz" />
        <TrueFalseQuiz />
        <GuideLinks ids={['einstein']} />
      </Section>

      <Section n={2} title="How much gravity is there up there?">
        <Label kind="page-numbers" />
        <GravitySlider />
      </Section>

      <Section n={3} title="A fall on the Moon">
        <Label kind="measured" />
        <p style={paragraph}>
          On the last moonwalk of Apollo 15, Commander David Scott held out a geologic hammer and a feather and dropped them at the same time, live for the television cameras. Because there was essentially
          no air, there was no air resistance, and NASA says they “strike the lunar surface simultaneously”. NASA’s Space Science Data Coordinated Archive page gives the hammer’s mass as about 1.32 kilograms
          and the height of the drop as about 1.6 metres. (It also gives the feather as 0.03 kilograms, which the page itself marks as a likely typo.)
        </p>
        <p style={paragraph}>
          <strong>How we know the date.</strong> The NASA Image and Video Library dates a still of the broadcast 2 August 1971 (ID S71-43788). The Archive page itself gives no date. We do not show the still: it is
          a blurred television frame in which the hammer and the feather cannot be made out. NASA’s video is the better way to see it.
        </p>
        <GuideLinks ids={['apolloVideo', 'apolloPage']} />
      </Section>

      <Section n={4} title="The best test: MICROSCOPE">
        <Label kind="measured" />
        <p style={paragraph}>
          <strong>What it was.</strong> A 300-kilogram French microsatellite (CNES, with ESA, ONERA, DLR and the Côte d’Azur Observatory), launched on 25 April 2016 into an orbit about 710 kilometres up and
          switched off in October 2018. Inside were two metal cylinders, one inside the other: one of a titanium alloy and one of a platinum-rhodium alloy.
        </p>
        <p style={paragraph}>
          <strong>What it asked.</strong> If gravity pulled the two metals differently, the satellite would have had to push them by different amounts to keep them together. CNES: “if different accelerations
          have to be applied, the principle is violated, an event that would shake the foundations of physics”.
        </p>
        <p style={paragraph}>
          <strong>What it found.</strong> No difference, to within {parts15(m.eta)} ± {parts15(m.statistical)} ± {parts15(m.systematic)} parts in 10¹⁵ (the first ± is the statistical give-or-take, the second the
          possible systematic error, both at one standard error). Imperial College puts it this way: two masses dropped in orbit were “still together to within 100 millionths of a metre after ‘falling’ for 73
          billion metres” (the professor’s words, as the page gives them; a ratio of about 1.4 in 10¹⁵).
        </p>
        <p style={paragraph}>
          <strong>A check on itself.</strong> For a third of the time the satellite carried two cylinders of the <em>same</em> metal, which must show no difference. It showed {parts15(m.referenceEta)} ±{' '}
          {parts15(m.referenceStatistical)} ± {parts15(m.referenceSystematic)} parts in 10¹⁵, so nothing was making false differences (the paper says “no sign of unaccounted systematic errors”).
        </p>
        <p style={paragraph}>
          <strong>How long.</strong> The mission lasted {m.missionYears} years but gathered about {m.scienceMonths} months of the measurements that count: two thirds with the two different metals and one third with
          the same metal twice.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> the MICROSCOPE team (Touboul and colleagues, Physical Review Letters 129, 121102, 2022). We have not read the journal’s own page; the full text was
          read through the arXiv copy.
        </p>
        <GuideLinks ids={['microscopePaper', 'cnes', 'imperial']} />
      </Section>

      <Section n={5} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <GuideLinks ids={['cssAtoms']} />
      </Section>

      <Section n={6} title="How sure are we?">
        <Label kind="summary" />
        <Ladder />
        <p style={{ ...paragraph, marginTop: '0.75rem' }}>
          <strong>What has been tested.</strong> Ordinary matter: in a satellite, with lasers to the Moon and on the ground. <strong>What a crack would look like.</strong> A difference in how two materials fall
          that is bigger than the give-or-take, a nonzero Eötvös parameter. <strong>What has not been tested.</strong> A cabin large enough to notice tides (Experiment 3 of this chapter), and antimatter (Cosmic
          Horizons 8). ESA’s Voyage 2050 white paper (arXiv:1908.11785) describes space tests aimed at about 10⁻¹⁷; as far as we found, none is approved or launched.
        </p>
        <p style={paragraph}>
          <strong>Other voices.</strong> As of December 2026, MICROSCOPE is still the tightest test of ordinary matter we found. The two 2026 tests above are much less precise. One published study (Nobili and
          Anselmi, 2025) questions how MICROSCOPE’s data were processed; that is a disagreement about method, not a competing result.
        </p>
      </Section>

      <Section n={7} title="Where next?">
        <p style={paragraph}>
          <strong>Experiment 2</strong> of this chapter (does gravity change time?) takes the same idea and asks what it means for clocks. <strong>Experiment 3</strong> (tidal effects) asks what happens when the
          cabin is big enough that gravity is not the same everywhere in it. <strong>Experiment 4</strong> (curved spacetime) follows from it. For the idea tested on something unusual, <strong>Cosmic Horizons 8</strong>{' '}
          asks whether antimatter falls down; <strong>Cosmic Horizons 9</strong> asks whether a clock can tell its height.
        </p>
      </Section>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read in full: the NASA STEM page and the NASA Science Apollo page (as raw text), the MICROSCOPE paper (the arXiv copy, through ar5iv), the Einstein Online article (in a
        browser). Read only through a summarising tool: the other NASA, CNES, Imperial, NASA Image Library, phys.org, MacTutor and Physics World pages. Not read: the journal’s MICROSCOPE page, the 2026 Science
        Advances paper (a search snippet gave a figure in 10⁻⁷ where phys.org says about 5 parts in 10⁸), the 2026 Eöt-Wash paper (read through a summary), the 2025 Nobili and Anselmi paper in full. Where sources
        disagree: the precision of Eötvös’s tests (5 × 10⁻⁸, 10⁻⁸ or 5 × 10⁻⁹) and the date MICROSCOPE ended; Imperial says “less than 1 part in 10¹⁵” where the paper gives a few parts in 10¹⁵. NASA’s “about 90
        percent” and “17,500 miles an hour” are NASA’s roundings; this page’s calculation gives {(gravityShareAtHeight(station.heightMeters) * 100).toFixed(1)} percent and about{' '}
        {(Math.round(metersPerSecondToMilesPerHour(circularOrbitSpeedAtHeight(station.heightMeters)) / 10) * 10).toLocaleString('en-US')} miles an hour for a station 400 km up.
      </p>
    </div>
  )
}
