import { useEffect, useState, type ReactNode } from 'react'
import { EUCLID_TECH, FIRST_RELEASE, MOON_CHOICES, SHARE_CHOICES, SURVEY_AREA, SURVEY_YEARS, type MoonChoiceId, type ShareChoiceId } from '../physics/euclidChapter'
import { EvidenceHookBox } from './EvidenceHookBox'
import { lowerFirst } from './ChandraChapterPictures'
import { EuclidDiagram, euclidDiagramCaption, PictureMoonCount, pictureMoonCountCaption, PictureSurveyShare, pictureSurveyShareCaption } from './EuclidChapterPictures'
import { EuclidChapterPartTwo, TRIAL_START, trialAreaDeg2, type TrialState } from './EuclidChapterPartTwo'
import { EuclidChapterResults } from './EuclidChapterResults'
import { EuclidChapterTutor } from './EuclidChapterTutor'
import { EuclidChapterWordsBox } from './EuclidChapterWordsBox'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 7: Euclid, the wide sky and the Moon (docs/experiments/our-eyes-in-space/chapter-07-euclid.md).
// BUILD STEP 2 (2026-12-23): the introduction (the opening fact, the question, "Meet Euclid", ESA's labelled infographic, "Euclid at a glance", "What a survey is", "How Euclid works, step by step", the new words, the
// assumptions and the neutral links), the "Words and formulas" box, and Part 1 (both guesses, Run, Start over, Picture 1 and its caption). Picture 2, Parts 2 to 4 and the field guide come in steps 3 to 7. BUILD STEPS 5, 6 AND 7 (2026-12-23): Part 3 (EuclidChapterResults), Part 4 (EuclidChapterTutor) and the field guide (EuclidChapterFieldGuide, shown by the tutor after its explanation). BUILD STEP 4 (2026-12-23): Part 2 (the controls and the two drawings, in EuclidChapterPartTwo). BUILD STEP 3 (2026-12-23): Picture 2 (the first release in full Moons, with the Moon beside one Euclid picture) and the second guess's marks, with a two-stage run.
// All learner-facing wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Nothing before the run gives either answer, because the predictions ask for exactly that (CLAUDE.md §12):
// the introduction gives no survey area, no share of the sky, no Moon count and no formula, and it links no page that does; the links and the formulas that do are shown only after the run.
// Presentation only: the timer paces the display; no number depends on it (CLAUDE.md §11).

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const t = EUCLID_TECH

// A wide table scrolls sideways inside its own box on a narrow screen, with nothing to show that it does; this line says so (as in Chapter 0).
function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}
const STAGE_MS = 1600
const LAST_STAGE = 2
const STAGE_NAMES = ['', 'The survey’s share of the sky', 'The first release in full Moons']
const STAGE_LINES = [
  '',
  'Picture 1 is being drawn: the whole sky as a box, the survey as a patch in it, its share on a scale, and then your guess for Prediction 1.',
  'Picture 2 is being drawn: the first release as a patch and as a count of full Moons, the Moon beside one Euclid picture, and then your guess for Prediction 2.',
]

interface EuclidChapterExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

function ChoiceRow<T extends string>({ which, label, choices, guess, onGuess, disabled }: { which: 1 | 2; label: string; choices: readonly { id: T; label: string }[]; guess: T | null; onGuess: (id: T) => void; disabled: boolean }) {
  return (
    <>
      <div>
        {choices.map((choice) => (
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
        {guess !== null ? `Your prediction: ${lowerFirst(choices.find((c) => c.id === guess)!.label)}${label}.` : 'Choose an option to continue'}
      </p>
    </>
  )
}

export function EuclidChapterExperiment({ onComplete, onTutorComplete }: EuclidChapterExperimentProps) {
  const [shareGuess, setShareGuess] = useState<ShareChoiceId | null>(null)
  const [moonGuess, setMoonGuess] = useState<MoonChoiceId | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const [trial, setTrial] = useState<TrialState>(TRIAL_START)
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const bothGuessed = shareGuess !== null && moonGuess !== null
  const chosen = (shareGuess !== null ? 1 : 0) + (moonGuess !== null ? 1 : 0)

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
    setShareGuess(null)
    setMoonGuess(null)
    setStatus('idle')
    setStage(0)
    setTrial(TRIAL_START)
  }

  return (
    <div>
      <h2>Euclid: the Wide Sky and the Moon</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox
            testId="euclid-chapter-hook"
            title="A map of the dark universe"
            source="ESA, the Euclid mission page (esa.int/missions/about-us/directorates/science/euclid), and ESA, “The dark Universe” (2 February 2023)."
          >
            <p style={{ ...paragraph, marginBottom: '0.75rem' }}>
              <em>
                ESA says that “95% of the Universe is made up of dark matter and dark energy”, which no telescope can see directly. Its Euclid mission “is designed to explore the composition and evolution of the dark Universe” by photographing “billions of galaxies out to 10 billion light-years”. On 12 November 2026 it released the first big batch of its data: more than 900 million galaxies in a single release. To map that many galaxies, Euclid does not take one close-up. It takes picture after picture, side by side, for years.
              </em>
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>The question.</strong> How much of the sky can one telescope map, and why would anyone choose width over detail?
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> You will guess what share of the whole sky Euclid’s six-year survey covers, and how many full Moons the area of its first big release would take to cover. Then you will run the experiment, compare the numbers with your guesses, and try other areas and compare Euclid’s picture with Hubble’s yourself.
          </p>

          <p style={paragraph}>
            <strong>Meet Euclid.</strong> Euclid is a space telescope of the European Space Agency (ESA), launched on {t.launchDate} on a {t.rocket} rocket from {t.launchSite}. It flies at L2, about {t.distanceMillionKm} million kilometres from Earth, the same kind of place as Webb. It took its first test pictures on {t.firstTestImages}, its first full-colour pictures were released on {t.firstColourImages}, and its survey began on {t.surveyStart} and is planned to last {SURVEY_YEARS} years. NASA supplied the detectors of one of its two cameras. As of December 2026 ESA’s pages describe it as surveying, and its first big data release came out on {FIRST_RELEASE.date}.
          </p>

          <figure data-testid="euclid-intro-picture" style={{ margin: '1rem 0', padding: 0 }}>
            <EuclidDiagram />
            <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }}>{euclidDiagramCaption()}</figcaption>
          </figure>

          <div data-testid="euclid-intro-detail">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>Euclid at a glance.</strong>
            </p>
            <ResultsTable
              minWidth={620}
              head={['What', 'The facts', 'Where it comes from']}
              rows={[
                ['Launched', `${t.launchDate}, on a ${t.rocket} rocket from ${t.launchSite}. (ESA’s old pre-launch page names a Soyuz rocket and Kourou; it is out of date.) It reached L2 in late July 2023, and its first test pictures came on ${t.firstTestImages}.`, 'ESA’s Euclid mission page (news to 24 November 2026); ESA’s “Follow Euclid’s first months in space”; ESA’s test-images page (31 July 2023)'],
                ['Who runs it', 'ESA runs the mission, with the Euclid Consortium of scientists. NASA’s Jet Propulsion Laboratory “led the procurement and delivery” of the detectors of the near-infrared camera, which were tested at NASA’s Goddard Space Flight Center.', 'ESA; NASA, “ESA previews Euclid mission’s deep view of dark universe” (19 March 2025)'],
                ['The telescope', `A mirror ${t.mirrorM} metres across, of a “three-mirror Korsch” design made of silicon carbide. The spacecraft weighs about 2 tonnes in orbit; ESA’s pages give 4.5 m by 3.1 m or 4.7 m by 3.7 m for its size.`, 'ESA’s factsheet and spacecraft pages; ESA’s infographic'],
                ['The two cameras', `VIS, the visible camera, sees light from ${t.visBandNm.from} to ${t.visBandNm.to} nanometres with ${t.visCcds} chips of about 4,000 × 4,000 pixels (about ${t.visMegapixels} megapixels), each pixel ${t.visPixelArcsec} arcsecond wide. NISP, the near-infrared camera, sees from ${t.nispBandNm.from} to ${t.nispBandNm.to} nanometres with ${t.nispDetectors} detectors of ${t.nispPixels} × ${t.nispPixels} pixels, and ESA calls its view “the largest field of view ever flown in space for an infrared instrument”.`, 'ESA, “Euclid’s instruments” (2 February 2023); ESA’s VIS and NISP pages (2019)'],
                ['The sunshield and the cold', 'A sunshield keeps the telescope and the cameras in the shade; ESA’s infographic says that VIS works at −33 °C and NISP at −180 °C. Water ice that forms on the optics has to be cleared by warming the mirror from time to time; ESA’s paper of November 2026 says the ice affects both cameras and needs “continued monitoring”.', 'ESA’s infographic; ESA, “Euclid’s sight restored” (26 March 2024); arXiv:2611.16548'],
                ['Where it flies', `A halo orbit round L2, about ${t.distanceMillionKm} million kilometres from Earth, “about four times further away than our Moon”. ESA’s pages differ on how big the orbit is (a “radius” of 400,000 to 800,000 kilometres, or a large orbit about a million kilometres across).`, 'ESA, “Euclid’s large halo around an indefinitely small point”; ESA’s factsheet'],
                ['The survey', `Euclid’s survey began on ${t.surveyStart} and is planned to take ${SURVEY_YEARS} years, to photograph more than ${t.galaxiesBillion} billion galaxies “out to ${t.reachBillionLightYears} billion light-years”. The size of the area is the question of Prediction 1, and is left for later in the chapter.`, 'ESA’s FAQ (26 May 2023); ESA’s Euclid mission page'],
                ['The releases', `A first quick release on ${t.quickReleaseDate}, a second on ${t.secondQuickReleaseDate} and the first big release, “DR1-Foundation”, on ${FIRST_RELEASE.date}, with more than ${FIRST_RELEASE.galaxiesMillion} million galaxies and ${FIRST_RELEASE.gigabytesMillion} million gigabytes of data. A complete first release is due in ${FIRST_RELEASE.fullReleaseDate}. The area of that first big release is the question of Prediction 2.`, 'cosmos.esa.int/web/euclid (the release and timeline pages)'],
                ['Where it stands', `ESA’s pages describe the survey as under way. No page read gives how much of it is done in December 2026; the last figure read is from NASA’s and Caltech’s Euclid page, “5,000 square degrees” surveyed on ${t.progress.date}. The old ESA factsheet says the nominal mission is six years, “ending 2028”, with a possible five-year extension.`, 'Caltech, Euclid page (30 April 2026); ESA’s factsheet'],
              ]}
            />
            <SwipeHint />
            <p style={{ ...paragraph, marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From ESA’s Euclid pages, the Euclid papers, NASA’s pages and Caltech’s Euclid page, read on 23 December 2026 through a tool that summarises pages. The pages differ in places: the size and mass of the spacecraft, the size of its orbit, the end of the mission, and the cameras’ fields of view; this page shows both and takes no side. No page read says anything about Euclid’s funding, so this page does not either. The numbers that the predictions ask about are left for later in the chapter.
            </p>
          </div>

          <p style={paragraph}>
            <strong>What a survey is.</strong> Think of tiling a floor. One tile is one picture, and a big floor needs many tiles laid side by side, so the number of tiles is the area of the floor divided by the area of one tile (this comparison is this page’s own). A telescope’s survey works the same way, with the sky as the floor and each picture as a tile. A telescope whose pictures cover more sky needs fewer of them to map the same area. But a camera that covers a wide patch cannot, at the same time, show every patch in fine detail: ESA says that Euclid’s mirror is smaller than Hubble’s, so “it will resolve fewer fine details, but the image quality will be outstanding”. This page does not say how wide Euclid’s pictures are, or how much sky it covers: those are Predictions 1 and 2.
          </p>

          <div data-testid="euclid-how-it-works">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>How Euclid works, step by step.</strong> Follow the labels on ESA’s infographic, from the mirror to the data.
            </p>
            <ol style={{ margin: '0 0 0.75rem', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The telescope</strong> collects the light with a {t.mirrorM} m mirror. It is the opening you see in the middle of the infographic, pointing out of the shade.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The instruments, VIS and NISP.</strong> VIS takes sharp pictures in visible light. NISP takes pictures and spreads the light into spectra, in the near-infrared. Together they photograph the same patch of sky, so that every galaxy is seen in more than one kind of light.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The sunshield and the solar panels.</strong> The sunshield keeps the telescope and the cameras in the shade so that their temperature stays steady; the solar panels, on the sunny side, make the power.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The service module</strong> keeps the spacecraft running: power, pointing, propulsion, radio and data handling. It points the telescope at one patch, and then at the next.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The orbit at L2 (not drawn).</strong> Euclid flies round L2, far from Earth, so that Earth’s glare and heat are always on the same side and its conditions stay steady (ESA’s pages; a plain ESA page on why L2 was not found).
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>From pictures to data (not drawn).</strong> The pictures are sent to Earth, processed by the Euclid Consortium and published by ESA in data releases, such as the one of {FIRST_RELEASE.date}.
              </li>
            </ol>
            <p style={{ ...paragraph, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From ESA’s infographic and Euclid pages, read on 23 December 2026 through a tool that summarises pages. The sentence on why Euclid flies at L2 is this page’s own reading of ESA’s pages, which were not found to say it in these words.
            </p>
          </div>

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Some new words</strong> are in the “Words and formulas” box below: degree and square degree, arcsecond, field of view, survey, galaxy, dark matter and dark energy, weak lensing, the cosmic web, data release, L2 and log scale. The box also has this chapter’s formulas, which appear after you press Run because they would give away both predictions.
          </p>
          <EuclidChapterWordsBox afterRun={done} />

          <p style={paragraph}>
            <strong>Assumptions.</strong> Areas are added up as if the pictures fitted side by side without overlap or gaps. The real survey overlaps its pictures and repeats some of them, and this page does not model that. The full Moon is treated as a disc half a degree across (NASA), as a yardstick. This page works out no distance and no age: “10 billion light-years” is ESA’s figure. The shape of the survey’s patch in the pictures is only a rectangle of the right area, and not the survey’s real footprint on the sky.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. The settings in Part 2, once it appears, change two drawings, and nothing else.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was checked as of December 2026. More pages, including ones that give the numbers this chapter asks you to guess, are listed after the run.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://www.esa.int/articles/about-us/directorates/science/euclid/the-dark-universe">ESA: The dark Universe</ExternalLink>: what dark matter and dark energy are, and why Euclid was built (2 February 2023).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/universe/overview/building-blocks/">NASA: Building blocks of the universe</ExternalLink>: the shares of normal matter, dark matter and dark energy (12 August 2026).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/universe/galaxies/">NASA: Galaxy basics</ExternalLink>: what a galaxy is (12 August 2026).
            </li>
            <li>
              <ExternalLink href="https://nightsky.jpl.nasa.gov/news/236/">NASA Night Sky Network: Measure the night sky</ExternalLink>: how to measure sizes in the sky in degrees, with the full Moon as an example.
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You make two guesses, one about the share of the whole sky that Euclid’s survey covers and one about how many full Moons its first big release would take to cover, and press Run. The pictures then fill in with the real numbers. They are the same for everyone, and your guesses appear on them in white so that you can see how each compares.
          </p>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 1: what share of the whole sky does Euclid’s survey cover?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Euclid is planned to photograph about {SURVEY_AREA.paper.toLocaleString('en-US')} square degrees of sky over six years. The whole sky, all the way round, is about 41,253 square degrees. (A square degree is a patch of sky one degree by one degree; the full Moon is about half a degree across.) What share of the whole sky is {SURVEY_AREA.paper.toLocaleString('en-US')} square degrees? You are not graded, and a guess is fine.
            </div>
            <ChoiceRow which={1} label=" of the whole sky" choices={SHARE_CHOICES} guess={shareGuess} onGuess={setShareGuess} disabled={recorded} />
          </div>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 2: how many full Moons would cover Euclid’s first big release?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              In November 2026 ESA released Euclid’s first big batch of data, covering about {FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} square degrees of sky. How many full Moons, side by side, would it take to cover that area? This is a separate guess from Prediction 1, so your two answers do not have to agree with each other.
            </div>
            <ChoiceRow which={2} label="" choices={MOON_CHOICES} guess={moonGuess} onGuess={setMoonGuess} disabled={recorded} />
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
              <PictureSurveyShare guessId={shareGuess} />
              {pictureSurveyShareCaption()}
              {stage >= 2 && (
                <>
                  <PictureMoonCount guessId={moonGuess} />
                  {pictureMoonCountCaption()}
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
                  <ExternalLink href="https://www.esa.int/missions/about-us/directorates/science/euclid">ESA: the Euclid mission page</ExternalLink> and <ExternalLink href="https://www.esa.int/articles/about-us/directorates/science/euclid/frequently-asked-questions-about-euclid">ESA’s Euclid FAQ</ExternalLink>: the survey, in ESA’s words (the FAQ is of 26 May 2023).
                </li>
                <li>
                  <ExternalLink href="https://www.esa.int/articles/about-us/directorates/science/euclid/euclid-s-instruments">ESA: Euclid’s instruments</ExternalLink>: the two cameras and the size of their pictures (2 February 2023).
                </li>
                <li>
                  <ExternalLink href="https://www.cosmos.esa.int/web/euclid/euclid-dr1">ESA’s Euclid science pages: the first big release</ExternalLink>: what is in the data of 12 November 2026, with <ExternalLink href="https://www.cosmos.esa.int/web/euclid/timeline">the timeline of releases</ExternalLink>.
                </li>
                <li>
                  <ExternalLink href="https://arxiv.org/abs/2405.13491">Euclid Collaboration (Mellier and others): the overview of the mission</ExternalLink> (arXiv:2405.13491, a technical page for astronomers), with <ExternalLink href="https://arxiv.org/abs/2611.16510">the paper on the first big release</ExternalLink> (arXiv:2611.16510).
                </li>
              </ul>
              <EuclidChapterPartTwo trial={trial} onTrial={setTrial} />
              <EuclidChapterResults shareGuess={shareGuess} moonGuess={moonGuess} areaDeg2={trialAreaDeg2(trial)} camera={trial.camera} />
              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
                <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
                <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor.
                </p>
                <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <li>
                    <strong>Three questions, one at a time.</strong> What you see in Pictures 1 and 2; how your own guesses (the white marks) compare with the real numbers; and one bigger question about why anyone would build a telescope that sees less detail. Type a few words for each. Nothing is graded, and a short answer is fine.
                  </li>
                  <li>
                    <strong>No verdict until you have replied.</strong> The tutor will not say whether your guesses were close until you have answered all three, so you can think it through first.
                  </li>
                  <li>
                    <strong>Then the explanation.</strong> It marks your two guesses, then covers what a survey is, how much of the sky Euclid covers, the Moon as a yardstick, width against detail, why wide, the answer to the bigger question, where Euclid stands, and how sure the numbers are. A field guide follows it, with two things to try, three credited pictures from ESA, the story of the telescope, what it found, and where it stands today.
                  </li>
                </ul>
                <EuclidChapterTutor shareGuess={shareGuess} moonGuess={moonGuess} onExplained={onTutorComplete} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
