import { useEffect, useState, type ReactNode } from 'react'
import { COLOUR_JUMPS, MOM_Z14, WAVELENGTH_CHOICES, WEBB_L2_KM, WEBB_TECH, type WavelengthChoiceId } from '../physics/webbChapter'
import { EvidenceHookBox } from './EvidenceHookBox'
import { lowerFirst } from './ChandraChapterPictures'
import { PictureGreenLanding, pictureGreenLandingCaption, PictureUltravioletLanding, pictureUltravioletLandingCaption, WebbDiagram, webbDiagramCaption } from './WebbChapterPictures'
import { TRIAL_START, WebbChapterPartTwo, type TrialState } from './WebbChapterPartTwo'
import { WebbChapterResults } from './WebbChapterResults'
import { WebbChapterTutor } from './WebbChapterTutor'
import { WebbChapterWordsBox } from './WebbChapterWordsBox'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 6: Webb, the stretched light (docs/experiments/our-eyes-in-space/chapter-06-webb.md).
// BUILD STEP 2 (2026-12-23): the introduction (the opening fact, the question, "Meet Webb", NASA's labelled diagram, "Webb at a glance", "What stretched light is", "How Webb works, step by step", the new words, the
// assumptions and the neutral links), the "Words and formulas" box, and Part 1 (both guesses, Run, Start over, Picture 1 and its caption). Picture 2, Parts 2 to 4 and the field guide come in steps 3 to 7. BUILD STEPS 5, 6 AND 7 (2026-12-23): Part 3 (WebbChapterResults), Part 4 (WebbChapterTutor) and the field guide (WebbChapterFieldGuide, shown by the tutor after its explanation). BUILD STEP 4 (2026-12-23): Part 2 (the controls and the two drawings, in WebbChapterPartTwo). BUILD STEP 3 (2026-12-23): Picture 2 (the ultraviolet light, with the waves drawn to one scale) and the second guess's marks, with a two-stage run.
// All learner-facing wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Nothing before the run gives either answer, because the predictions ask for exactly that (CLAUDE.md §12):
// the introduction gives no stretch factor, no arrival wavelength, no range for Hubble and no formula; the links and the formula that do are shown only after the run.
// Presentation only: the timer paces the display; no number depends on it (CLAUDE.md §11).

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const t = WEBB_TECH

// A wide table scrolls sideways inside its own box on a narrow screen, with nothing to show that it does; this line says so (as in Chapter 0).
function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}
const STAGE_MS = 1600
const LAST_STAGE = 2
const STAGE_NAMES = ['', 'Where green light lands', 'Where ultraviolet light lands']
const STAGE_LINES = [
  '',
  'Picture 1 is being drawn: the telescopes’ ranges, where green light starts, where it arrives, and then your guess for Prediction 1.',
  'Picture 2 is being drawn: where ultraviolet light starts and arrives, the same light as waves, and then your guess for Prediction 2.',
]

interface WebbChapterExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

function ChoiceRow({ which, label, guess, onGuess, disabled }: { which: 1 | 2; label: string; guess: WavelengthChoiceId | null; onGuess: (id: WavelengthChoiceId) => void; disabled: boolean }) {
  return (
    <>
      <div>
        {WAVELENGTH_CHOICES.map((choice) => (
          <button
            key={choice.id}
            type="button"
            onClick={() => onGuess(choice.id)}
            disabled={disabled}
            className={`toggle-button${guess === choice.id ? ' is-selected' : ''}`}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
            aria-label={`Prediction ${which}: ${choice.label}`}
          >
            {choice.label}
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
        {guess !== null ? `Your prediction: ${lowerFirst(WAVELENGTH_CHOICES.find((c) => c.id === guess)!.label)} ${label}.` : 'Choose an option to continue'}
      </p>
    </>
  )
}

export function WebbChapterExperiment({ onComplete, onTutorComplete }: WebbChapterExperimentProps) {
  const [greenGuess, setGreenGuess] = useState<WavelengthChoiceId | null>(null)
  const [ultravioletGuess, setUltravioletGuess] = useState<WavelengthChoiceId | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const [trial, setTrial] = useState<TrialState>(TRIAL_START)
  // A jump button gives its exact wavelength; a slider position is rounded to 4 figures (as in Part 2).
  const jumped = COLOUR_JUMPS.find((j) => j.id === trial.colourJump)
  const trialEmittedNm = jumped ? jumped.nm : Number(Math.pow(10, trial.colourLog).toPrecision(4))
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const bothGuessed = greenGuess !== null && ultravioletGuess !== null
  const chosen = (greenGuess !== null ? 1 : 0) + (ultravioletGuess !== null ? 1 : 0)

  // Presentation only: advances one stage at a time. The numbers do not depend on this timer (CLAUDE.md §11).
  useEffect(() => {
    if (status !== 'running') return
    const timer = window.setTimeout(() => {
      if (stage < LAST_STAGE) setStage(stage + 1)
      else {
        setStatus('complete')
        onComplete?.()
      }
    }, STAGE_MS)
    return () => window.clearTimeout(timer)
  }, [status, stage, onComplete])

  const run = () => {
    setStage(1)
    setStatus('running')
  }
  const startOver = () => {
    setGreenGuess(null)
    setUltravioletGuess(null)
    setStatus('idle')
    setStage(0)
    setTrial(TRIAL_START)
  }

  return (
    <div>
      <h2>Webb: the Stretched Light</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox
            testId="webb-chapter-hook"
            title="Light that changed colour on the way"
            source="NASA, “NASA Webb Pushes Boundaries of Observable Universe Closer to Big Bang” (28 January 2026), and NASA, “What Is Cosmological Redshift?” (updated 18 September 2025)."
          >
            <p style={{ ...paragraph, marginBottom: '0.75rem' }}>
              <em>
                In January 2026 NASA announced that its James Webb Space Telescope had confirmed a galaxy as it was 280 million years after the Big Bang, with a “cosmological redshift of 14.44”. Its light has been travelling for most of the age of the universe, about 13.5 of the universe’s estimated 13.8 billion years, through space that is growing. NASA’s explanation is that the expansion “stretches light traveling through space”. By the time the light reaches Webb, it is not the colour that it was when it left.
              </em>
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>The question.</strong> When light from a very distant galaxy is stretched on its way to us, where does it end up, and why was Webb built to look at that kind of light?
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> You will guess where two kinds of light from that galaxy, green light and ultraviolet light, arrive at Webb. Then you will run the experiment, compare the numbers with your guesses, and try other galaxies and other colours yourself.
          </p>

          <p style={paragraph}>
            <strong>Meet Webb.</strong> The James Webb Space Telescope is a partnership of {t.partners}, operated by {t.operator}. It was launched on {t.launchDate} on an {t.rocket} rocket from {t.launchSite}. It took about {t.journeyDays} days to reach its working place, called L2, about {(WEBB_L2_KM / 1_000_000).toFixed(1)} million kilometres from Earth, where it fired its thrusters on {t.arrivalAtL2} to settle into its orbit. Its first pictures were released on {t.firstImages}. As of December 2026 NASA lists it as an active mission.
          </p>

          <figure data-testid="webb-intro-picture" style={{ margin: '1rem 0', padding: 0 }}>
            <WebbDiagram />
            <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }}>{webbDiagramCaption()}</figcaption>
          </figure>

          <div data-testid="webb-intro-detail">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>Webb at a glance.</strong>
            </p>
            <ResultsTable
              minWidth={620}
              head={['What', 'The facts', 'Where it comes from']}
              rows={[
                ['Launched', `${t.launchDate}, on an ${t.rocket} rocket from ${t.launchSite}. A journey of about ${t.journeyDays} days ended with a 297-second burn of its thrusters on ${t.arrivalAtL2}. The first science pictures were released on ${t.firstImages}.`, 'NASA, Webb Fact Sheet (20 November 2026) and Launch page; NASA blog (24 January 2022); ESA (12 July 2022)'],
                ['Who runs it', `A partnership of NASA, ESA and the CSA. The CSA supplied two of the instruments’ parts, NIRISS and the Fine Guidance Sensor. STScI, run by AURA in Baltimore, operates it and receives its data.`, 'CSA (14 December 2023); ESA/Webb FAQ; STScI (18 December 2026); NASA FAQ'],
                ['The mirror', `The primary mirror is ${t.segments} hexagonal segments of beryllium, each about ${t.segmentFlatToFlatM} metres across, with a very thin coating of gold that “improves the mirror’s reflection of infrared light”. Together they work as one mirror 6.5 metres across, with an area of about ${t.clearApertureM2} square metres. (NASA’s Telescope Overview says 6.6 metres and ${t.clearApertureOverviewM2} square metres.)`, 'NASA, Webb’s Mirrors (17 March 2026); Fact Sheet; Telescope Overview (14 January 2026)'],
                ['The light it sees', 'Infrared light, from 0.6 to 28.5 micrometres (a micrometre is a millionth of a metre). NASA’s Telescope Overview says 28.8, and Chapter 0 used 28, from an earlier NASA page. For comparison, visible light is about 0.38 to 0.70 micrometres.', 'NASA, Fact Sheet (20 November 2026); Telescope Overview (14 January 2026)'],
                ['The four instruments', 'NIRCam, NIRSpec and NIRISS sense near-infrared light, from 0.6 to about 5 micrometres; MIRI senses mid-infrared light, from about 5 to 28 micrometres. NASA’s pages differ a little on the ends (NIRSpec 5 or 5.3; MIRI 4.9 to 27.9 or 28.8).', 'NASA’s instrument pages (2 June 2025) and “Webb’s Scientific Instruments” (10 September 2025)'],
                ['The sunshield and the cold', `${t.sunshieldLayers} layers of Kapton, about the size of a tennis court (${t.sunshieldSizeM.long} × ${t.sunshieldSizeM.short} metres). The telescope must be colder than ${t.coldLimitK} kelvin to work; NASA gives the cold side as about ${t.coldSideK} kelvin (−233 °C), and the MIRI instrument is cooled further, to about ${t.miriK} kelvin, by a refrigerator. NASA’s Hubble comparison page gives −220 °C for the telescope.`, 'NASA, Webb’s Sunshield (17 March 2026); “How does Webb stay cold?” (14 January 2026); Cryocooler (12 August 2024)'],
                ['Where it flies', `At L2, about 1.5 million kilometres from Earth, on the side away from the Sun. It does not sit still: it goes round L2 in a loop that takes about ${t.loopMonths} months, and uses small thrusts to stay there.`, 'NASA, Webb’s orbit (30 April 2025)'],
                ['Where it stands', `NASA lists Webb as an active mission. STScI selected ${t.cycle5.programs} programs for its fifth year of observing (Cycle 5) on ${t.cycle5.selected}, with ${t.cycle5.hours.toLocaleString('en-US')} hours of observing time, and proposals for Cycle 6 closed on ${t.cycle6.deadline}. Its fuel is enough for “${t.lifetimeFaq}” (NASA FAQ); STScI says its life is ${t.lifetimeStscI}; NASA’s Fact Sheet still says 5 to 10 years. STScI says that in ${t.extendedMissionFrom} Webb moves from its “prime” mission to an “extended” mission.`, 'NASA FAQ (8 December 2026) and Fact Sheet (20 November 2026); STScI (13 March and 20 July 2026; newsletter of 28 July 2026)'],
              ]}
            />
            <SwipeHint />
            <p style={{ ...paragraph, marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From NASA’s and ESA’s Webb pages, the CSA’s page and STScI’s pages, read on 23 December 2026 through a tool that summarises pages. The pages differ in places: the top of Webb’s range, the mirror’s width, how many times Hubble’s light-gathering area it has, the cold side’s temperature, its expected life and the instruments’ ranges; this page shows both and takes no side. No page read says anything about Webb’s funding, so this page does not either. The numbers that the predictions ask about are left for later in the chapter.
            </p>
          </div>

          <p style={paragraph}>
            <strong>What stretched light is.</strong> Draw a wavy line on a balloon that is not yet blown up, then blow it up. The waves of the line get longer because the rubber under them has stretched. Space is a little like that: it is growing, and a light wave that travels through growing space is stretched too, so its wavelength grows. This comparison is this page’s own, and it is only a comparison; ESA’s page “What is red shift” uses a raisin loaf for the same idea. A long wave looks redder, which is why the stretching is called redshift. The more space has grown while the light travelled, the more the light is stretched, and the number that says how much is the galaxy’s <strong>redshift</strong>. It is not the same thing as the drop in a siren’s pitch as it drives away. This page does not say how a given redshift changes a given colour: that is what Predictions 1 and 2 are about.
          </p>

          <div data-testid="webb-how-it-works">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>How Webb works, step by step.</strong> Follow the labels on NASA’s diagram, from the mirror to the data.
            </p>
            <ol style={{ margin: '0 0 0.75rem', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The primary mirror</strong> collects the light. Its {t.segments} segments are adjusted by small motors so that they work as one big mirror, and the gold coating helps it reflect infrared light. A bigger mirror collects more light, which is how Webb can see very faint, distant galaxies.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The secondary mirror and the instruments.</strong> The small secondary mirror, out on the long arms in front of the primary, sends the light on, and it can be adjusted to focus the telescope. The light ends up in the <strong>Integrated Science Instrument Module</strong>, which holds Webb’s four instruments. They sort the light by wavelength and record it.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The sunshield keeps it cold.</strong> Infrared is heat radiation, so every warm thing, a telescope included, gives out infrared light of its own. To avoid that drowning the faint signals, the telescope and its instruments must be very cold (NASA). The five layers on the hot side keep the heat of the Sun, Earth and Moon off the cold side. The layers do not touch one another, “because that would allow the transfer of heat”.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The spacecraft bus, the solar panel, the antenna and the star trackers.</strong> The bus keeps the observatory running. The solar panel makes the power. The star trackers use guide stars to point the telescope roughly; the high gain antenna sends Webb’s data to Earth, and the momentum trim tab balances the push of sunlight on the sunshield.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The orbit at L2 (not drawn).</strong> At L2 the Sun, Earth and Moon are all on the same side, so one sunshield can block all three. The place is “metastable”, so Webb drifts away unless it gets small, regular thrusts (NASA).
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>From light to pictures (not drawn).</strong> The data go to the Webb Science and Operation Center at STScI in Baltimore, where they are turned into the images and measurements that astronomers use.
              </li>
            </ol>
            <p style={{ ...paragraph, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From the text on NASA’s page for the diagram (updated 28 August 2025), NASA’s Webb’s Sunshield, “How does Webb stay cold?”, Webb’s orbit and FAQ pages, and ESA’s FAQ, read on 23 December 2026 through a tool that summarises pages.
            </p>
          </div>

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Some new words</strong> are in the “Words and formulas” box below: wavelength, nanometre and micrometre, infrared, ultraviolet, redshift, galaxy, cosmic dawn, instrument, sunshield, L2 and log scale. The box also has this chapter’s one rule, which appears after you press Run because it would give away both predictions.
          </p>
          <WebbChapterWordsBox afterRun={done} />

          <p style={paragraph}>
            <strong>Assumptions.</strong> Only the stretching of the waves is worked out. Every colour is treated as a single wavelength, as if the galaxy gave out one pure colour at a time; a real galaxy gives out a spread, and a real measurement is a whole spectrum. The galaxy’s redshift is the one that NASA and ESA give, {MOM_Z14.z}, which has an uncertainty of about {MOM_Z14.zError}. This page works out no age and no distance: when it says “280 million years after the Big Bang” or “13.5 billion years”, those are NASA’s and ESA’s figures.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. The settings in Part 2, once it appears, change two drawings, and nothing else.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was checked as of December 2026. More pages, including ones that give the numbers this chapter asks you to guess, are listed after the run.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://science.nasa.gov/asset/webb/what-is-cosmological-redshift/">NASA: What is cosmological redshift?</ExternalLink>: how the expansion of the universe stretches light (updated 18 September 2025).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/webb/science-overview/science-explainers/infrared-astronomy/">NASA: Infrared astronomy</ExternalLink>: what infrared light is and why Webb looks at it (14 January 2026).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/webb/early-universe/">NASA: Webb and the early universe</ExternalLink>: cosmic dawn, and why Webb was built to see it (16 November 2026).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/universe/galaxies/">NASA: Galaxy basics</ExternalLink>: what a galaxy is (12 August 2026).
            </li>
            <li>
              <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/What_is_red_shift">ESA: What is red shift?</ExternalLink>: a short, older explanation with a raisin-loaf comparison (2003).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/webb/faqs-full/">NASA: Webb’s frequently asked questions</ExternalLink>: plain answers about the launch, L2, the cold and the infrared (8 December 2026).
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You make two guesses, one about where green light from the galaxy arrives and one about where ultraviolet light does, and press Run. The pictures then fill in with the real numbers. They are the same for everyone, and your guesses appear on them in white so that you can see how each compares.
          </p>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 1: where does green light from the galaxy arrive?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              A galaxy in the early universe, MoM-z14, gives out green light with a wavelength of 550 nanometres, which is 0.55 micrometres. The galaxy’s redshift is {MOM_Z14.z}. At what wavelength does the green light arrive at Webb? (1 micrometre is 1,000 nanometres.) You are not graded, and a guess is fine.
            </div>
            <ChoiceRow which={1} label="for green light" guess={greenGuess} onGuess={setGreenGuess} disabled={recorded} />
          </div>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 2: where does ultraviolet light from the galaxy arrive?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              The same galaxy also gives out ultraviolet light, which the eye cannot see, with a wavelength of 121.6 nanometres. This is the light that hydrogen atoms give out and absorb, called Lyman alpha. At what wavelength does it arrive at Webb? This is a separate guess from Prediction 1, so your two answers do not have to agree with each other.
            </div>
            <ChoiceRow which={2} label="for ultraviolet light" guess={ultravioletGuess} onGuess={setUltravioletGuess} disabled={recorded} />
          </div>

          <button type="button" className="action-button" onClick={run} disabled={!bothGuessed || recorded} style={{ padding: '0.6rem 1.5rem' }}>
            Run
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={startOver}
            disabled={status === 'running' || (!recorded && chosen === 0)}
            style={{ marginLeft: '0.75rem', padding: '0.6rem 1.25rem' }}
          >
            Start over
          </button>
          {recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Your prediction is locked while you try other settings. To change it, press Start over.</p>}
          {!bothGuessed && !recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Answer both predictions above to run the experiment.</p>}

          {/* The run's stage, named (CLAUDE.md §14): what the learner is looking at now. */}
          <p style={{ fontSize: '0.875rem', margin: '1.5rem 0 0.75rem', minHeight: '1.5rem' }}>
            {status === 'idle' && <span style={{ color: 'var(--text-muted)' }}>The pictures fill in after you press Run.</span>}
            {status === 'running' && (
              <span>
                <strong>{`Stage ${stage} of ${LAST_STAGE}: ${STAGE_NAMES[stage]}.`}</strong> {STAGE_LINES[stage]}
              </span>
            )}
            {done && (
              <span>
                <strong>Run complete.</strong> Pictures 1 and 2 are drawn. Your predictions are recorded and not marked here.
              </span>
            )}
          </p>

          {recorded && stage >= 1 && (
            <div>
              <PictureGreenLanding guessId={greenGuess} />
              {pictureGreenLandingCaption()}
              {stage >= 2 && (
                <>
                  <PictureUltravioletLanding guessId={ultravioletGuess} />
                  {pictureUltravioletLandingCaption()}
                </>
              )}
            </div>
          )}

          {done && (
            <>
              <p style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <strong>More to read, now that you have made your guesses.</strong> These pages give the numbers and the ideas behind the predictions. Links open in a new tab.
              </p>
              <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
                <li>
                  <ExternalLink href="https://science.nasa.gov/missions/webb/nasa-webb-pushes-boundaries-of-observable-universe-closer-to-big-bang/">NASA: Webb pushes boundaries of the observable universe closer to the Big Bang</ExternalLink>: the confirmation of MoM-z14 (28 January 2026), with <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Webb/Webb_gazes_further_back_in_time">ESA’s release</ExternalLink> and the discovery paper, <ExternalLink href="https://arxiv.org/abs/2505.11263">Naidu and others, arXiv:2505.11263</ExternalLink> (a technical page for astronomers).
                </li>
                <li>
                  <ExternalLink href="https://science.nasa.gov/mission/hubble/observatory/hubble-vs-webb/">NASA: Hubble versus Webb</ExternalLink>: the two telescopes’ ranges side by side (5 August 2026).
                </li>
                <li>
                  <ExternalLink href="https://science.nasa.gov/mission/webb/fact-sheet/">NASA: Webb fact sheet</ExternalLink> and <ExternalLink href="https://science.nasa.gov/mission/webb/webbs-mirrors/">Webb’s mirrors</ExternalLink>: the numbers in the table above.
                </li>
                <li>
                  <ExternalLink href="https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-does-webb-stay-cold/">NASA: How does Webb stay cold?</ExternalLink>, <ExternalLink href="https://science.nasa.gov/mission/webb/webbs-sunshield/">Webb’s sunshield</ExternalLink> and <ExternalLink href="https://science.nasa.gov/mission/webb/orbit/">Webb’s orbit</ExternalLink>.
                </li>
                <li>
                  <ExternalLink href="https://www.esa.int/ESA_Multimedia/Images/2021/06/Why_study_the_Universe_in_infrared">ESA: Why study the Universe in infrared?</ExternalLink>: a short explanation (2021) and <ExternalLink href="https://www.stsci.edu/jwst">STScI’s Webb page</ExternalLink>, the operators’ home page.
                </li>
                <li>
                  <ExternalLink href="http://www.physics.unlv.edu/~jeffery/astro/cosmol/cosmological_redshift.html">David Jeffery, University of Nevada, Las Vegas: Cosmological redshift</ExternalLink>: the one page read that writes the rule down (a university page and not an agency’s, undated, for readers comfortable with a little algebra).
                </li>
              </ul>
              <WebbChapterPartTwo trial={trial} onTrial={setTrial} />
              <WebbChapterResults greenGuess={greenGuess} ultravioletGuess={ultravioletGuess} z={trial.z} emittedNm={trialEmittedNm} />
              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
                <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
                <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor.
                </p>
                <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <li>
                    <strong>Three questions, one at a time.</strong> What you see in Pictures 1 and 2; how your own guesses (the white marks) compare with the real numbers; and one bigger question about why a telescope that looks at the oldest light has to look in the infrared and be kept cold. Type a few words for each. Nothing is graded, and a short answer is fine.
                  </li>
                  <li>
                    <strong>No verdict until you have replied.</strong> The tutor will not say whether your guesses were close until you have answered all three, so you can think it through first.
                  </li>
                  <li>
                    <strong>Then the explanation.</strong> It marks your two guesses, then covers what redshift is, how much light is stretched, where it lands, why infrared and why cold, where Webb flies, the record and how a redshift is found, the answer to the bigger question, and how sure the numbers are. A field guide follows it, with two things to try, three credited pictures, the story of the telescope, what it found, and where it stands today.
                  </li>
                </ul>
                <WebbChapterTutor greenGuess={greenGuess} ultravioletGuess={ultravioletGuess} onExplained={onTutorComplete} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
