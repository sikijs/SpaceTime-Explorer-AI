import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { ExternalLink } from './TidalEffectExperiment'
import {
  CASSINI_GAMMA_MINUS_ONE,
  CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE,
  CASSINI_GEOMETRY_WILL,
  CASSINI_IMPROVEMENT_FACTOR_JPL,
  CASSINI_PRECISION_PPM_JPL,
  GUIDE_TESTS,
  MARINER_1970,
  PRESET_TARGET_ID,
  SHAPIRO_1964_DELAY_US,
  SHAPIRO_1964_PRECISION_PERCENT_HIGH,
  SHAPIRO_1964_PRECISION_PERCENT_LOW,
  TARGET_CHOICES,
  VIKING_1977_ABSTRACT,
  VIKING_PRECISION,
  cassiniGeometryModelDelayUs,
  guideSliderMaxRadii,
  guideTrial,
  marsAgainstVikingAbstract,
  mariner1970Gaps,
  trialDelay,
  tutorFigures,
} from '../physics/sunDelay'

// Evidence and Imagination, Experiment 5, audit (Gravity 7 pass), Stage 3: the field guide, shown after the tutor's explanation.
// Wording: docs/audit/evidence-and-imagination/05-draft-wording-stage3.md (owner's "all defaults", 2026-12-05; section 1.7, Jupiter and the speed of gravity, was struck by the default).
// Sources, read on 2026-12-05 unless said otherwise. Read in Chrome by the author: JPL "Einstein's General Relativity Theory Upheld" (13 Nov 1970), JPL "What's Mars Solar Conjunction" (23 Aug 2019), the
// NASA Technical Reports abstract of "The Viking Relativity Experiment" (1977), NRAO "Most Massive Neutron Star Discovered" (27 Oct 2010), MIT News "Haystack marks physics milestone" (14 Jul 2005), the Springer
// page of Will's review. Read by the author through a fetch: NASA "Insider's Cassini: Radio Science at Solar Conjunction" (23 Sep 2009), and Will's review in its arXiv text (sections 4.1.2 and the binary-pulsar
// passage). Read only by a helper, and so marked in the text: the 43-minute round trip (1970 release), the 28 August to 7 September 2019 dates (JPL), NASA's "Cassini quick facts" dates, and the ESA MORE page.
// Not read: Shapiro's papers, the Viking and Mariner papers, MIT's own papers, the papers on MORE, the Cassini paper beyond its abstract. Every number that the page calculates comes from the physics module
// (CLAUDE.md §9); the quoted figures are stored in the module and attributed. The "Try it" numbers are the learner's own trial values on this page's simple model, not measurements.
// Our own wording, not from a source: the reading of "dispersive" in section 3, and the plain explanations of pulsars.

const paragraph: CSSProperties = { marginTop: 0, marginBottom: '0.5rem' }
const small: CSSProperties = { fontSize: '0.8125rem', marginTop: '0.25rem', marginBottom: '0.5rem' }
const n1 = (x: number) => x.toFixed(1)
const n2 = (x: number) => x.toFixed(2)
const n5 = (x: number) => x.toFixed(5)
const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

const LINK = {
  einstein: <ExternalLink href="http://web.archive.org/web/20260414221053/https://www.einstein-online.info/en/explandict/shapiro-delay/">Einstein-Online: Shapiro delay (an archive copy of 14 April 2026; the live page no longer works)</ExternalLink>,
  will: <ExternalLink href="https://link.springer.com/article/10.12942/lrr-2014-4">Will, “The Confrontation between General Relativity and Experiment” (open access)</ExternalLink>,
  mit: <ExternalLink href="https://news.mit.edu/2005/einstein">MIT News: “Haystack marks physics milestone”</ExternalLink>,
  jpl1970: <ExternalLink href="https://www.jpl.nasa.gov/news/einsteins-general-relativity-theory-upheld/">JPL: “Einstein’s General Relativity Theory Upheld” (1970)</ExternalLink>,
  ntrs: <ExternalLink href="https://ntrs.nasa.gov/citations/19780027515">NASA Technical Reports: “The Viking Relativity Experiment” (1977)</ExternalLink>,
  jplCassini: <ExternalLink href="https://www.jpl.nasa.gov/news/saturn-bound-spacecraft-tests-einsteins-theory/">JPL: “Saturn-Bound Spacecraft Tests Einstein’s Theory” (2003)</ExternalLink>,
  nature: <ExternalLink href="https://www.nature.com/articles/nature01997">Nature: Bertotti, Iess and Tortora (2003), abstract</ExternalLink>,
  insider: <ExternalLink href="https://science.nasa.gov/missions/cassini/insiders-cassini-radio-science-at-solar-conjunction">NASA: “Insider’s Cassini: Radio Science at Solar Conjunction”</ExternalLink>,
  jplMars: <ExternalLink href="https://www.jpl.nasa.gov/news/whats-mars-solar-conjunction-and-why-does-it-matter/">JPL: “What’s Mars Solar Conjunction, and Why Does It Matter?”</ExternalLink>,
  nrao: <ExternalLink href="https://public.nrao.edu/news/most-massive-neutron-star-discovered/">NRAO: “Most Massive Neutron Star Discovered”</ExternalLink>,
  esaMore: <ExternalLink href="https://www.cosmos.esa.int/web/bepicolombo/more">ESA: BepiColombo, the MORE experiment</ExternalLink>,
  cassiniFacts: <ExternalLink href="https://science.nasa.gov/mission/cassini/quick-facts">NASA: Cassini quick facts</ExternalLink>,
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
    <p style={{ ...small, color: 'var(--text-muted)' }}>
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

export function SunDelayFieldGuide() {
  const [targetId, setTargetId] = useState<string>(PRESET_TARGET_ID)
  const [radii, setRadii] = useState<number>(1)
  const [testId, setTestId] = useState<string>(GUIDE_TESTS[2].id)
  const maxRadii = guideSliderMaxRadii(targetId)
  const shownRadii = Math.min(radii, maxRadii)
  const trial = guideTrial(targetId, shownRadii, testId)
  const planet = TARGET_CHOICES.find((c) => c.id === targetId)!.label
  const t = tutorFigures()
  const venus = trialDelay('venus', 1)
  const mars = marsAgainstVikingAbstract()
  const mariner = mariner1970Gaps()
  const cassiniUs = cassiniGeometryModelDelayUs()
  const test = GUIDE_TESTS.find((x) => x.id === testId)!
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '3px solid #0066cc' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Field guide: the Shapiro delay, then and now</h3>
      <p style={paragraph}>
        You have now seen what the delay is and how well it was tested. This guide is for anyone who wants to look further. Each section says where its facts come from. Links open in a new tab.
      </p>

      <Section n={1} title="Five tests in a row">
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', minWidth: 760 }}>
            <thead>
              <tr>
                {['When', 'Test', 'What it found', 'Where this comes from'].map((h) => (
                  <th key={h} style={{ textAlign: 'left', borderBottom: '2px solid #ccc', padding: '0.35rem 0.5rem' }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['1964', 'Shapiro’s idea, called the “fourth test of general relativity”', `An estimate, made before any test: “almost 2×10⁻⁴ sec”, about ${SHAPIRO_1964_DELAY_US} µs, for radar pulses passing near the Sun, to ${SHAPIRO_1964_PRECISION_PERCENT_LOW} to ${SHAPIRO_1964_PRECISION_PERCENT_HIGH} percent.`, 'The figures are from his paper (read in full on 13 December 2026); it names no planet or closest distance. The name “fourth test” is Einstein-Online’s.'],
                ['Nov 1966 to Aug 1967', 'MIT’s Haystack radar, off Venus and Mercury', 'The radio waves “slowed down ever so slightly” as they passed through the Sun’s gravity.', 'MIT News (read).'],
                ['1970', 'JPL’s Mariner VI and VII radio links', `“Right, to within ${MARINER_1970.agreementPercentLow} to ${MARINER_1970.agreementPercentHigh} per cent”. Mariner VI’s best measurement was about ${MARINER_1970.measuredUs} µs, against ${MARINER_1970.expectedUs} µs expected.`, 'JPL’s 1970 release (read).'],
                ['1976 to 1979', 'The Viking landers and orbiters, at Mars', `A very preliminary agreement to about ${VIKING_1977_ABSTRACT.preliminaryAgreementPercent} percent, the delay being “up to approximately ${VIKING_1977_ABSTRACT.upToUs} µs”. The final result was ${VIKING_PRECISION * 100} percent.`, 'The 1977 NASA abstract (read). The 0.1 percent is Will’s.'],
                ['2002', 'Cassini, on its way to Saturn', `γ = 1 + (${CASSINI_GAMMA_MINUS_ONE * 1e5} ± ${CASSINI_GAMMA_MINUS_ONE_GIVE_OR_TAKE * 1e5}) × 10⁻⁵, which is ${CASSINI_PRECISION_PPM_JPL} parts per million and ${CASSINI_IMPROVEMENT_FACTOR_JPL} times better than before. Earth and Cassini were on opposite sides of the Sun, more than 1 billion km apart; Cassini was ${CASSINI_GEOMETRY_WILL.distanceAu} AU from the Sun and the signals passed ${CASSINI_GEOMETRY_WILL.closestRadii} solar radii from its centre.`, 'JPL (2003), the Nature abstract and Will (read).'],
              ].map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td key={i} style={{ verticalAlign: 'top', borderBottom: '1px solid #e5e5e5', padding: '0.35rem 0.5rem' }}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ ...paragraph, marginTop: '0.5rem' }}>
          These tests used different spacecraft and different geometries, so their delays are not the same size. The {MARINER_1970.expectedUs} µs in two rows is not the same trip: Shapiro’s was for Venus, the 1970 figure is for Mariner VI. This page’s own calculation gives {n1(venus.delayUs)} µs for Venus with the path
          touching the Sun and {n1(mars.modelUs)} µs for Mars, and the 1977 Viking abstract says “up to approximately {mars.quotedUs} µs” for Viking at Mars. For Mars the page’s number is {n1(mars.differenceUs)} µs ({n1(mars.differencePercentOfQuoted)} percent) under that, close to it, though the model’s path touches the Sun and
          the abstract says only “up to”. Shapiro’s own formula gives {n1(t.shapiroEq2.totalUs)} µs for the same trip, “almost 2×10⁻⁴ sec”; this page’s {n1(t.grazing.delayUs)} µs is the logarithm part alone, as in Will’s review and the Viking and Cassini papers. For the Cassini geometry that Will gives (and with the Earth taken at 1 AU), the page’s simple model gives about {Math.round(cassiniUs)} µs. That is a trial value, not what
          Cassini measured.
        </p>
        <Deeper items={[LINK.einstein, LINK.mit, LINK.jpl1970, LINK.ntrs, LINK.jplCassini, LINK.nature, LINK.will]} />
      </Section>

      <Section n={2} title="How the real tests worked, which this page leaves out">
        <p style={paragraph}>
          This page worked out the extra time as a sum, one trip with the Sun’s gravity and one without. Real tests cannot do that, because nobody can time a trip without the Sun’s gravity. Will’s review describes what was done instead. The target’s orbit was worked out from timings made when it was far from the Sun, where the
          delay is too small to matter. That orbit was used to predict the trip time near the Sun. Then the measured times were fitted to the predicted pattern, with the size of the delay as the number to find. In 1970 the Mariner signals took up to 43 minutes for a round trip (JPL’s 1970 release: “maximum elapsed roundtrip time of the radio signal was 43 minutes”; read as page text on 13 December 2026).
        </p>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from:</strong> Will, section 4.1.2 (read in full); the 43 minutes is from the 1970 JPL release (read as page text on 13 December 2026).
        </p>
        <Deeper items={[LINK.will, LINK.jpl1970]} />
      </Section>

      <Section n={3} title="The Sun’s atmosphere gets in the way">
        <p style={paragraph}>
          The Sun’s outer atmosphere, the corona, is hot, thin, electrically charged gas that reaches far into space. JPL says that when a planet is on the far side of the Sun, this gas can interfere with radio signals, which is why spacecraft at Mars are left to themselves for a week or two around each conjunction (JPL’s page gives 28 August to 7 September 2019 as the time when commands were not sent; read as page text on 13 December 2026). The Cassini team sent signals on two radio frequencies, an X-band uplink (7,175 MHz) and a Ka-band link (34,316 MHz up, 32,028 MHz down, as the Cassini paper gives them), which Will says “significantly” reduced “the dispersive effects of the solar corona”. In plain words, as the author reads it: charged gas affects radio
          waves of different frequencies by different amounts, so two frequencies let you tell what the gas did from what gravity did. <strong>That reading of “dispersive” is the author’s, not a sentence from a source.</strong> NASA’s Cassini article adds that the same two-band link was later used to map the thin plasma near the Sun, and says
          the plasma was “thinner closer to the sun, and more variable than expected”.
        </p>
        <Deeper items={[LINK.jplMars, LINK.insider, LINK.will]} />
      </Section>

      <Section n={4} title="A rival theory in 1970">
        <p style={paragraph}>
          In 1970 the JPL team said that the delay measured by Mariner VI, about {MARINER_1970.measuredUs} µs, was close to the {MARINER_1970.expectedUs} µs expected from Einstein’s theory, and that a rival theory (Brans and Dicke’s) would give “perhaps about {MARINER_1970.rivalTheoryUs} µs”. That is {Math.round(mariner.rivalBelowExpectedPercent)} percent
          below Einstein’s value, and the measurement was {Math.round(mariner.measuredAboveExpectedPercent)} percent above it. The tests since have squeezed that gap. Will writes that, because of Cassini’s result, the rival family of theories, the scalar-tensor ones, must have a number called ω above 40,000 to agree with it.{' '}
          <strong>What ω means is not explained here: it is not needed on this page, and no plain source was read for it.</strong>
        </p>
        <Deeper items={[LINK.jpl1970, LINK.will]} />
      </Section>

      <Section n={5} title="The same delay, used to weigh a star">
        <p style={paragraph}>
          Astronomers also see the Shapiro delay in pulsars, which are neutron stars that flash like lighthouses. When a pulsar has a companion and its orbit is seen almost exactly edge-on, the radio waves from the pulsar pass very close to the companion on their way to us, and the companion’s gravity delays them. NRAO says this
          delay is what let astronomers measure the masses of both stars in PSR J1614-2230, and that the pulsar is “twice as massive as our Sun”. Will’s review says that the double pulsar’s orbit has sin i = 0.9991, a value “completely consistent” with what its Shapiro delay shows.
        </p>
        <Deeper items={[LINK.nrao, LINK.will]} />
      </Section>

      <Section n={6} title="Today, as of December 2026">
        <p style={paragraph}>
          Cassini’s 2002 result is the one that Will’s review (2014) singles out as a “significant improvement”. We searched again on 13 December 2026 and found <strong>no published measurement of this delay after Cassini’s from a spacecraft passing behind the Sun</strong>. We could not read the Particle Data Group’s 2026 review that would say whether Cassini’s is still the best, so we do not say that it is. Europe’s BepiColombo carries a radio experiment called MORE, whose ESA page says it will “test theories of gravity with unprecedented
          accuracy”. That page does not mention the Sun or a test at conjunction. A 2022 paper by Di Stefano, Cappuccio and Iess (abstract read) forecasts that MORE’s conjunctions could fix the number γ to between 6 and 13 parts in a million, a simulation and not a result, and we found no paper that reports one. ESA says BepiColombo entered orbit around Mercury on 21 November. A 2024 paper from the Juno spacecraft (abstract read) measured γ near Jupiter to about 5 parts in a thousand, roughly 200 times less precisely than Cassini, and it is not a test at conjunction. For context, NASA’s Cassini quick-facts page (read as page text on 13 December 2026) gives the launch, 15 October 1997, and the arrival at Saturn, 1 July 2004; NASA’s Cassini mission page gives the end, 15 September 2017.
        </p>
        <Deeper items={[LINK.esaMore, LINK.cassiniFacts, LINK.will]} />
      </Section>

      <Section n={7} title="Try it: could a test tell the full delay from half of it?">
        <p style={paragraph}>
          Choose a planet, how close to the Sun’s centre the path comes, and a test. The box shows what a test of that precision could tell apart on this page’s simple model: the full extra time, half of it (the ordinary picture of gravity), and the give-or-take of the test.
        </p>
        <div style={{ margin: '0.5rem 0' }}>
          <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>Planet</div>
          {TARGET_CHOICES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setTargetId(c.id)}
              className={`toggle-button${targetId === c.id ? ' is-selected' : ''}`}
              style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}
            >
              {c.label}
            </button>
          ))}
        </div>
        <div style={{ margin: '0.5rem 0' }}>
          <label htmlFor="sun-guide-radii" style={{ fontWeight: 'bold', display: 'block', marginBottom: '0.25rem' }}>
            Closest distance to the Sun’s centre: {shownRadii} solar radii{shownRadii === 1 ? ' (just touching the surface)' : ''}
          </label>
          <input id="sun-guide-radii" type="range" min={1} max={maxRadii} step={1} value={shownRadii} onChange={(e) => setRadii(Number(e.target.value))} style={{ width: 'min(100%, 420px)' }} />
          <div style={{ ...small, color: 'var(--text-muted)' }}>The most offered for {planet} is {maxRadii} solar radii, because a path to {planet} cannot pass the Sun farther out than {planet} is.</div>
        </div>
        <div style={{ margin: '0.5rem 0' }}>
          <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>Test</div>
          {GUIDE_TESTS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setTestId(g.id)}
              className={`toggle-button${testId === g.id ? ' is-selected' : ''}`}
              style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}
            >
              {g.label}
            </button>
          ))}
        </div>
        <div className="exp-card" style={{ padding: '0.75rem 1rem', margin: '0.75rem 0', fontSize: '0.875rem' }} data-testid="sun-guide-result">
          <div>
            <strong>
              {planet}, {shownRadii} solar {shownRadii === 1 ? 'radius' : 'radii'}.
            </strong>{' '}
            Full extra time: <strong>{n1(trial.fullUs)} µs</strong> (about {spaced(trial.extraPathM / 1000)} km of extra path). Half of it, the ordinary picture: <strong>{n1(trial.halfUs)} µs</strong>. The gap between them: <strong>{n1(trial.gapUs)} µs</strong>, which is half of the full value.
          </div>
          <div style={{ marginTop: '0.5rem' }}>
            A test good to {test.fraction >= 0.01 ? `${n1(test.fraction * 100)} percent` : test.fraction >= 0.0001 ? `${test.fraction * 100} percent` : `${test.fraction * 1e6} parts per million`} of the extra time would have a give-or-take of <strong>{trial.giveOrTakeUs >= 0.01 ? n2(trial.giveOrTakeUs) : n5(trial.giveOrTakeUs)} µs</strong>, which is{' '}
            {trial.giveOrTakeNanoseconds >= 100 ? spaced(trial.giveOrTakeNanoseconds) : n2(trial.giveOrTakeNanoseconds)} billionths of a second, or about {trial.giveOrTakeMetres >= 10 ? Math.round(trial.giveOrTakeMetres) : n2(trial.giveOrTakeMetres)} metres of light’s path.
          </div>
          <div style={{ marginTop: '0.5rem' }}>
            The gap between full and half is <strong>{spaced(trial.gapOverGiveOrTake)}</strong> times the give-or-take. {trial.gapOverGiveOrTake >= 1 ? 'So a test of that precision could tell the full value from half of it.' : 'So a test of that precision could not tell the full value from half of it.'}
          </div>
        </div>
        <p style={{ ...small, fontWeight: 'bold' }}>
          These are your own trial values. They show what a test of that precision could tell apart on this page’s simple model. They are not what the real tests measured, and the real tests did not fix the delay itself to this precision: they fixed γ, as the tutor said.
        </p>
        <p style={small}>
          <strong>How to read this box.</strong> Three numbers matter. The <em>full extra time</em> is this page’s calculation. The <em>give-or-take</em> is how far off a test of that precision could be, taken as a fraction of the extra time. The <em>gap</em> is how far apart the two pictures of gravity are. A test can tell them apart only if the gap is bigger than the give-or-take.
        </p>
        <ul style={{ ...small, paddingLeft: '1.25rem' }}>
          <li>
            <strong>Look at</strong> the line “The gap between full and half is … times the give-or-take”. <strong>What it means:</strong> that number is how many times bigger the difference between the two pictures is than the test’s doubt. For Venus at 1 solar radius it is about {Math.round(guideTrial('venus', 1, 'shapiro-1964').gapOverGiveOrTake)} for a {SHAPIRO_1964_PRECISION_PERCENT_HIGH} percent test, {Math.round(guideTrial('venus', 1, 'viking').gapOverGiveOrTake)} for a {VIKING_PRECISION * 100} percent test and {spaced(guideTrial('venus', 1, 'cassini').gapOverGiveOrTake)} for a {CASSINI_PRECISION_PPM_JPL} parts per million test.{' '}
            <strong>Why it matters:</strong> it shows why each test was better than the last: Shapiro’s estimate could only just have told the two apart, and Cassini’s could have told them apart by a wide margin.
          </li>
          <li>
            <strong>Look at</strong> the give-or-take in metres when you move the slider. <strong>What it means:</strong> it barely changes, because the give-or-take is a fixed fraction of the extra time, and the extra time changes only slowly with distance (the tutor explained why). <strong>Why it matters:</strong> a test’s precision in metres is what the instruments must reach: for Cassini’s case about {n1(guideTrial('venus', 1, 'cassini').giveOrTakeMetres)} metres of light’s path, a little more than NASA’s routine ranging precision of about 1 metre.
          </li>
        </ul>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Where this comes from.</strong> <em>Calculated here</em> from the page’s formula, which is Will’s leading term. <em>Quoted, not calculated:</em> the three precisions (Shapiro’s own paper; Will and NASA for Viking; NASA for Cassini). <em>Imagined for the question:</em> the planet and distance you choose.
        </p>
      </Section>

      <Section n={8} title="What was read, and what was not">
        <p style={{ ...small, marginTop: 0 }}>
          <strong>Read in a browser or a fetch tool on 5 December 2026, and again as page text on 13 December 2026:</strong> the Einstein-Online entry (the live page is now gone; an archive copy of 14 April 2026 matches the description); Will’s review (the arXiv text in full, and the journal page for its licence and equation numbers); NASA’s “Insider’s Cassini”; JPL’s 1970 release and its Mars conjunction page; the 1977 NASA abstract; NRAO’s neutron-star page; MIT’s Haystack page; the Nature abstract. <strong>Read in full on 13 December 2026:</strong> Shapiro’s 1964 paper, the Cassini paper and the Viking paper (copies hosted by others; the Cassini copy’s symbols are garbled in its text layer).{' '}
          <strong>Read as abstracts only:</strong> the Di Stefano, Cappuccio and Iess paper on MORE and the Juno paper. <strong>Not read:</strong> Shapiro’s 1968 and 1971 papers, the Mariner papers, MIT’s own papers, the Particle Data Group’s 2026 review, and any paper that reports a result from MORE. <strong>Why the later papers drop the second term in Shapiro’s formula:</strong> no source read says.{' '}
          <strong>The author’s own wording, not from a source:</strong> the reading of “dispersive”, the plain explanation of pulsars, and the river comparison in the tutor.
        </p>
      </Section>
    </div>
  )
}
