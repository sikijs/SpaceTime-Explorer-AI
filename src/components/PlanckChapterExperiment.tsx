import { useEffect, useState, type ReactNode } from 'react'
import { DETECTOR_CHOICES, PLANCK_TECH, SKY_CHOICES, type DetectorChoiceId, type SkyChoiceId } from '../physics/planckChapter'
import { EvidenceHookBox } from './EvidenceHookBox'
import { lowerFirst } from './ChandraChapterPictures'
import { PlanckDrawing, PictureDetector, pictureDetectorCaption, PictureSky, pictureSkyCaption } from './PlanckChapterPictures'
import { PlanckChapterPartTwo, TRIAL_START, type TrialState } from './PlanckChapterPartTwo'
import { PlanckChapterResults } from './PlanckChapterResults'
import { PlanckChapterTutor } from './PlanckChapterTutor'
import { PlanckChapterWordsBox } from './PlanckChapterWordsBox'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 3: Planck, the afterglow and the coldest detectors (docs/experiments/our-eyes-in-space/chapter-03-planck.md).
// BUILD STEP 8 (2026-12-21): the complete-flow check; the temporary build note is removed. BUILD STEP 7 (2026-12-21): the field guide (PlanckChapterFieldGuide, shown by the tutor after its explanation). BUILD STEP 6 (2026-12-21): Part 4, the tutor (PlanckChapterTutor). BUILD STEP 5 (2026-12-21): Part 3, the results (PlanckChapterResults). BUILD STEP 4 (2026-12-21): Part 2 (the controls and the two drawings, in PlanckChapterPartTwo). BUILD STEP 3 (2026-12-21): Picture 2 (the detectors) and the second guess's mark, with a two-stage run. BUILD STEP 2 (2026-12-21): the introduction (the opening fact, the question, "Meet Planck", a labelled drawing, "Planck at a glance", the ideas, "How Planck works, step by step", the new words, the assumptions and
// the neutral links), the "Words and formulas" box, and Part 1 (both guesses, Run, Start over, Picture 1 and its caption). 
// All learner-facing wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1). Nothing before the run gives either answer, because the predictions ask for exactly that (CLAUDE.md §12):
// the introduction gives no temperature for the afterglow or the detectors, no wavelength for the afterglow, no release temperature and no cooling stage; the links that do are shown only after the run.
// Presentation only: the timer paces the display; no number depends on it (CLAUDE.md §11).

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const t = PLANCK_TECH
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')

// A wide table scrolls sideways inside its own box on a narrow screen, with nothing to show that it does; this line says so (as in Chapter 0).
function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}
const STAGE_MS = 1600
const LAST_STAGE = 2
const STAGE_NAMES = ['', 'How cold is the afterglow', 'How cold were the detectors']
const STAGE_LINES = [
  '',
  'Picture 1 is being drawn: the two scales, the references, the real temperature and the waves it gives off, and then your guess for Prediction 1.',
  'Picture 2 is being drawn: the detectors’ temperature beside the sky’s, how bright each cooling stage’s own glow is beside the sky’s, and then your guess for Prediction 2.',
]

interface PlanckChapterExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

export function PlanckChapterExperiment({ onComplete, onTutorComplete }: PlanckChapterExperimentProps) {
  const [skyGuess, setSkyGuess] = useState<SkyChoiceId | null>(null)
  const [detectorGuess, setDetectorGuess] = useState<DetectorChoiceId | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const [trial, setTrial] = useState<TrialState>(TRIAL_START)
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const bothGuessed = skyGuess !== null && detectorGuess !== null
  const chosen = (skyGuess !== null ? 1 : 0) + (detectorGuess !== null ? 1 : 0)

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
    setSkyGuess(null)
    setDetectorGuess(null)
    setStatus('idle')
    setStage(0)
    setTrial(TRIAL_START)
  }

  return (
    <div>
      <h2>Planck: the Afterglow and the Coldest Detectors</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox testId="planck-chapter-hook" title="The oldest light in the sky" source="ESA, “Planck and the cosmic microwave background” (esa.int), and NASA, “the oldest light we can observe in the universe” (science.nasa.gov).">
            <p style={{ ...paragraph, marginBottom: '0.75rem' }}>
              <em>
                Point a microwave telescope at any dark gap in the sky, and the gap is not dark. A faint glow of microwaves comes from every direction at once. It is the oldest light we can see: it was set free when the universe was about 380,000 years old. ESA’s Planck telescope mapped it.
              </em>
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>The question.</strong> How cold is that glow, and how cold must a telescope’s detectors be to see it?
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> You will guess the temperature of the sky’s glow and the temperature of the detectors in one of Planck’s two instruments. Then you will run the experiment, compare the numbers with your guesses, and try other temperatures yourself.
          </p>

          <p style={paragraph}>
            <strong>Meet Planck.</strong> Planck was a telescope of the European Space Agency (ESA), named after the German physicist Max Planck. It was launched on {t.launchDate} on an {t.rocket} rocket from {t.launchSite}, together with another ESA telescope, Herschel. It flew to L2, the spot about {t.distanceToL2MillionKm} million kilometres from Earth, on the side away from the Sun, that Chapter 0
            introduced, and looped slowly round it. Its mirror was {t.primaryMirrorM.long} by {t.primaryMirrorM.short} metres. It spun once a minute and swept the whole sky. ESA’s target was two sweeps of the sky; in the end it completed {t.surveysBothInstruments} with both of its instruments. ESA says its nine bands of light run “from microwaves to the very-far-infrared”, so Planck is a telescope for the sky’s faint
            glow, not only for microwaves.
          </p>

          <figure data-testid="planck-intro-picture" style={{ margin: '1rem 0', padding: 0 }}>
            <PlanckDrawing />
            <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }}>
              <strong>
                A labelled drawing of Planck, drawn for this page. At the bottom is the solar panel, facing the Sun. Above it are the service module and three silver shields, and above those the telescope: two mirrors, the focal plane with its two instruments, and a large open shield called a baffle. The orange line is the path of the light.
              </strong>{' '}
              <em>
                Drawn by this page from ESA’s descriptions: the fact sheet, the Planck Legacy Archive wiki’s “The spacecraft”, ESA’s “Sophisticated spacecraft” and the caption of ESA’s own artist’s drawing,{' '}
                <ExternalLink href="https://sci.esa.int/web/planck/-/40388-planck-spacecraft-with-light-path">“Planck spacecraft with light path” (credit ESA/AOES Medialab)</ExternalLink>, which has no printed labels and is linked, not copied.
              </em>
              <br />
              <strong>How to read this drawing.</strong>
              <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
                <li>
                  <strong>Each numbered label</strong> names one part. The numbers are the steps of “How Planck works” below, so you can follow the spacecraft from the Sun side to the sky side.
                </li>
                <li>
                  <strong>The yellow arrows</strong> are sunlight. <strong>The orange line with arrowheads</strong> is the path of light from the sky: it falls on the large primary mirror, is reflected to the smaller secondary mirror, and from there to the focal plane. ESA says the focal plane sits directly below the primary mirror.
                </li>
                <li>
                  <strong>Violet and green</strong> in the focal plane are the two instruments: the High Frequency Instrument (HFI) at the centre and the Low Frequency Instrument (LFI) in a ring round it. <strong>The dashed vertical lines</strong> are wave guides. <strong>The dashed outline</strong> is the baffle.
                </li>
                <li>
                  <strong>Not to scale.</strong> Shapes are simplified, and the angles and sizes are only for clarity.
                </li>
              </ul>
              <strong>Where the real picture comes from.</strong> Drawn for this page from ESA’s descriptions, not a photograph and not ESA’s picture. Nothing in it is calculated. The positions of the parts follow ESA’s words (the solar panel at the bottom, the three shields between the base and the telescope, the focal plane below the primary mirror, wave guides to the service module). The mirror shapes, sizes and
              angles, and the baffle’s outline, are this page’s own simplification.
            </figcaption>
          </figure>

          <div data-testid="planck-intro-detail">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>Planck at a glance.</strong>
            </p>
            <ResultsTable
              minWidth={620}
              head={['What', 'The facts', 'Where it comes from']}
              rows={[
                ['Launched', `${t.launchDate}, at 13:12 UT, on an ${t.rocket} rocket from ${t.launchSite}, with ESA’s Herschel infrared telescope.`, 'ESA Planck fact sheet (updated 1 September 2019); Planck Legacy Archive wiki, “The Planck mission”'],
                ['Where it flew', `Around L2, about ${t.distanceToL2MillionKm} million km from Earth, in a Lissajous orbit (a slow looping path) with an average size of about ${withCommas(t.orbitAmplitudeKm)} km.`, 'ESA fact sheet; “Planck in a nutshell”'],
                ['Size and mass', `About ${t.heightM} m high and ${t.widthM} m across. About ${withCommas(t.massKg)} kg at launch (the wiki gives ${withCommas(t.massKgPla)} kg, the same figure to more places).`, 'ESA fact sheet; Planck Legacy Archive wiki, “The spacecraft”'],
                ['The telescope', `A primary mirror ${t.primaryMirrorM.long} m by ${t.primaryMirrorM.short} m, which gives an effective opening of ${t.apertureM} m. Two mirrors, set off to one side so that the instruments are not in the way (“off-axis”).`, 'ESA fact sheet; wiki'],
                ['LFI, the Low Frequency Instrument', `Waves of ${t.lfi.fromGHz} to ${t.lfi.toGHz} GHz, which is ${t.lfi.fromMm} to ${t.lfi.toMm} mm long. ${t.lfi.receivers} radio receivers.`, 'ESA, “Instruments” (8 May 2008); fact sheet'],
                ['HFI, the High Frequency Instrument', `Waves of ${t.hfi.fromGHz} GHz to 1 THz, which is ${t.hfi.fromMm} to ${t.hfi.toMm} mm long. ${t.hfi.bolometers} bolometers, detectors that sense heat. (The fact sheet gives ${t.hfi.factSheetFromGHz} GHz for the lower end.)`, 'ESA, “Instruments”; fact sheet'],
                ['Nine bands', `Three for LFI, centred on ${t.lfi.bandsGHz.join(', ')} GHz, and six for HFI, centred on ${t.hfi.bandsGHz.join(', ')} GHz. ESA: “from microwaves to the very-far-infrared”.`, 'Planck Legacy Archive wiki, “Frequency Maps”; “Planck in a nutshell”'],
                ['Spinning and scanning', `It spun once a minute (${t.spinRpm} rpm) and stepped its pointing by ${t.stepArcmin} arcminutes about every ${t.stepEveryMinutes} minutes, so that it drew paths across the sky.`, 'Wiki, “The spacecraft” and “The Planck mission”'],
                ['Sweeps of the sky', `The target was ${t.surveysTarget} full sweeps. Planck completed ${t.surveysBothInstruments} with both instruments, and LFI completed ${t.surveysLfi}.`, 'ESA, “Last command sent to ESA’s Planck space telescope”'],
                ['How sensitive', 'ESA: it “could measure temperature variations in the sky of millionths of a degree”.', 'ESA, “Instruments”'],
                ['Sun and shade', 'The solar panel is at one end and always faces the Sun, shadowing the rest of the spacecraft. Three reflective shields separate the base from the telescope, and a large baffle surrounds the telescope.', 'Wiki, “The spacecraft”; ESA, “Sophisticated spacecraft” (8 May 2008)'],
                ['Working and ending', `The first sweep began on ${t.firstSurveyDate}. HFI used up its coolant in ${t.hfiCoolantOut}, “just as expected”. LFI went on observing until ${t.lfiLastObservation}, was switched off on ${t.lfiSwitchedOff}, and the final command was sent on ${t.finalCommand}. Planck was moved to a parking orbit round the Sun.`, 'ESA, “Last command sent to ESA’s Planck space telescope”; wiki'],
              ]}
            />
            <SwipeHint />
            <p style={{ ...paragraph, marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From ESA’s Planck fact sheet, “Planck in a nutshell” (written before launch, in the future tense, so this page takes the launch facts from the fact sheet and uses the nutshell only for the nine bands), “Instruments”, “Sophisticated spacecraft” and “Last command”, and the Planck Legacy Archive wiki, read on 21 December 2026 through a tool that summarises pages. The pages differ in places: the fact sheet gives HFI’s lower edge as {t.hfi.factSheetFromGHz} GHz and the Instruments page {t.hfi.fromGHz} GHz (this page
              uses the Instruments page, which also gives the wavelengths), and the mass as about {withCommas(t.massKg)} kg or {withCommas(t.massKgPla)} kg. The words “a slow looping path”, the explanation of “off-axis” and “1 THz is 1,000 GHz” are this page’s own. The instruments’ temperatures and how they were kept cool are left for later in the chapter.
            </p>
          </div>

          <p style={paragraph}>
            <strong>Everything glows.</strong> Anything warm gives off light, and the hotter it is, the shorter the waves of its light. A stove ring glows dull red, then orange, then white as it gets hotter. A person, much cooler than a stove ring, glows too, but in infrared, which we cannot see and cameras can. ESA’s education page puts it this way: “the hotter an object, the shorter the wavelength of its peak emission”; hot stars glow mostly in ultraviolet, the Sun mostly in
            visible light and cool stars mostly in infrared. The colder a thing is, the longer the waves it gives off. Wien’s law, in the “Words and formulas” box, turns this into a number. This page does not say how cold the sky’s glow is, or what its waves are like, because that is Prediction 1.
          </p>

          <p style={paragraph}>
            <strong>Microwaves.</strong> Microwaves are light with waves longer than infrared and shorter than radio waves, like those in a microwave oven (NASA’s page gives an oven wave of about 12 centimetres). They are invisible to us, and a telescope has to be built to see them. No official page was found that sets a range for microwaves, so this page gives none. It uses only ESA’s figures for Planck: nine bands running from about a centimetre to a third of a millimetre.
          </p>

          <p style={paragraph}>
            <strong>Detectors that sense heat.</strong> A bolometer senses light by the heat it brings, “much like feeling the warmth of sunlight with your hand” (the Planck US Data Center). A detector that is itself warm would feel its own heat as well. This page does not say how cold Planck’s detectors were: that is Prediction 2.
          </p>

          <div data-testid="planck-how-it-works">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>How Planck works, step by step.</strong> Follow the numbers on the drawing, from the Sun side to the sky side.
            </p>
            <ol style={{ margin: '0 0 0.75rem', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The solar panel and sunshield.</strong> The solar panel is at the bottom and always faces the Sun. It makes power, and it also shadows everything above it, so that sunlight does not fall on the telescope.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The service module.</strong> The base of the spacecraft, under the shields. The wave guides bring the instruments’ signals down into it.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Three V-groove shields.</strong> Between the base and the telescope are {t.threeShields} reflective shields. They keep the warm base’s heat from reaching the telescope, by sending it out into space.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The baffle.</strong> A large open shield round the telescope, which keeps stray light off the mirrors.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Two mirrors.</strong> Light from the sky falls on the large primary mirror ({t.primaryMirrorM.long} by {t.primaryMirrorM.short} m, an off-axis paraboloid), is reflected onto the smaller secondary mirror (an off-axis ellipsoid), and from there falls onto the focal plane, which is directly below the primary mirror.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The focal plane and the two instruments.</strong>
                <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
                  <li>
                    <strong>HFI</strong> is at the centre, with {t.hfi.bolometers} bolometers. Each senses the heat of the light that falls on it.
                  </li>
                  <li>
                    <strong>LFI</strong> is in a ring round it, with {t.lfi.receivers} radio receivers, like very small radio sets tuned to microwaves.
                  </li>
                </ul>
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Wave guides.</strong> Narrow tubes that carry the signals from the back of the focal plane down into the service module.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Spinning and scanning (not drawn).</strong> Planck spun once a minute and stepped its pointing by {t.stepArcmin} arcminutes about every {t.stepEveryMinutes} minutes, so that it swept paths across the whole sky. Five sweeps made the maps.
              </li>
            </ol>
            <p style={{ ...paragraph, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From ESA’s “Sophisticated spacecraft” (8 May 2008), the Planck Legacy Archive wiki’s “The spacecraft” and “The Planck mission”, the caption of ESA’s “Planck spacecraft with light path” and the Planck US Data Center’s page on HFI, read on 21 December 2026 through a tool that summarises pages. No page read gives the mirror’s material or how the signals reach Earth, so this page does not say. “Like very small radio sets” is this page’s own comparison. The temperatures of the instruments and the cooling are
              left for later in the chapter.
            </p>
          </div>

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Some new words</strong> are in the “Words and formulas” box below: afterglow, microwave, wavelength, frequency, GHz, millimetre, micrometre, kelvin, absolute zero, blackbody, Wien’s law, Planck’s law, bolometer, L2, Lissajous orbit, baffle, V-groove shield, focal plane, micro-kelvin and log scale. The box also has the two formulas this chapter uses, with an example worked for an imagined glow.
          </p>
          <PlanckChapterWordsBox afterRun={done} />

          <p style={paragraph}>
            <strong>Assumptions.</strong> The sky’s glow is treated as the glow of one object at one temperature, which ESA calls “pure thermal radiation”; the tiny differences from place to place are named, not drawn. Planck’s law and Wien’s law are standard physics, worked out here with NIST’s constants; no official page states the afterglow’s brightest wavelength in these terms.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. The settings in Part 2, once it appears, change two drawings, and nothing else.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was checked as of December 2026. More pages, including ones that give the numbers this chapter asks you to guess, are listed after the run.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://asd.gsfc.nasa.gov/archive/mwmw/mmw_bbody.html">NASA Goddard: Radiation Laws</ExternalLink>: how the brightest wavelength of a glow moves with temperature, with three curves (an older page, last updated 8 February 2018).
            </li>
            <li>
              <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Planck/Max_Planck_Originator_of_quantum_theory">ESA: Max Planck, originator of quantum theory</ExternalLink>: a short biography of the physicist the telescope is named after (12 August 2012).
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You make two guesses, one about the temperature of the sky’s glow and one about the temperature of Planck’s detectors, and press Run. The pictures then fill in with the real numbers. They are the same for everyone, and your guesses appear on them in white so that you can see how each compares.
          </p>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 1: how cold is the sky’s afterglow?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Planck looked at a faint glow that comes from every direction in the sky and is made of microwaves. What temperature is an object that glows like that? A person is at about 310 K. Water freezes at 273 K. 0 K is the coldest anything can be. You are not graded, and a guess is fine.
            </div>
            <div>
              {SKY_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setSkyGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${skyGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 1: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {skyGuess !== null ? `Your prediction: ${lowerFirst(SKY_CHOICES.find((c) => c.id === skyGuess)!.label)}.` : 'Choose an option to continue'}
            </p>
          </div>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 2: how cold were the detectors of the High Frequency Instrument?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Planck’s High Frequency Instrument (HFI) senses light by the heat it brings. How cold were its detectors kept when it was observing? Use the same reference temperatures as before: a person is at about 310 K, water freezes at 273 K, and 0 K is the coldest anything can be. This is a separate guess from Prediction 1,
              so your two answers do not have to agree with each other.
            </div>
            <div>
              {DETECTOR_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setDetectorGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${detectorGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 2: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {detectorGuess !== null ? `Your prediction: ${lowerFirst(DETECTOR_CHOICES.find((c) => c.id === detectorGuess)!.label)}.` : 'Choose an option to continue'}
            </p>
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
            {status === 'idle' && <span style={{ color: 'var(--text-muted)' }}>The pictures fill in, one at a time, after you press Run.</span>}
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
              <PictureSky guessId={skyGuess} />
              {pictureSkyCaption()}
              {stage >= 2 && (
                <>
                  <PictureDetector guessId={detectorGuess} />
                  {pictureDetectorCaption()}
                </>
              )}
            </div>
          )}

          {done && (
            <>
              <p style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <strong>More to read, now that you have made your guesses.</strong> These pages give the numbers and the ideas behind the two predictions. Links open in a new tab.
              </p>
              <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
                <li>
                  <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background">ESA: Planck and the cosmic microwave background</ExternalLink>: what the afterglow is, its temperature and when it was set free (21 March 2013).
                </li>
                <li>
                  <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Planck_in_a_nutshell">ESA: Planck in a nutshell</ExternalLink>: the launch, the orbit, the telescope and the nine bands, in a page written before launch.
                </li>
                <li>
                  <ExternalLink href="https://sci.esa.int/web/education/-/48986-blackbody-radiation">ESA Education: Blackbody radiation</ExternalLink>: why hotter things glow at shorter wavelengths, with the afterglow as an example (updated 1 September 2019).
                </li>
                <li>
                  <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Planck/Sophisticated_spacecraft">ESA: Sophisticated spacecraft</ExternalLink>: how Planck was kept cold, and why its detectors needed it (8 May 2008).
                </li>
                <li>
                  <ExternalLink href="https://planck.ipac.caltech.edu/page/high_frequency_instrument">Planck US Data Center: the High Frequency Instrument</ExternalLink>: what a bolometer is and what temperature the HFI ran at.
                </li>
                <li>
                  <ExternalLink href="https://arxiv.org/abs/0911.1955">Fixsen (2009): The Temperature of the Cosmic Microwave Background</ExternalLink>: the measurement from COBE, on arXiv (a technical page for astronomers).
                </li>
                <li>
                  <ExternalLink href="https://physics.nist.gov/cgi-bin/cuu/Value?bwien">NIST: Wien wavelength displacement law constant</ExternalLink>: the exact value of the constant used in Wien’s law.
                </li>
              </ul>
              <PlanckChapterPartTwo trial={trial} onTrial={setTrial} />
              <PlanckChapterResults skyGuess={skyGuess} detectorGuess={detectorGuess} glowK={Math.pow(10, trial.glowLog)} detectorK={Math.pow(10, trial.detectorLog)} />
              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
                <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
                <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor.
                </p>
                <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <li>
                    <strong>Three questions, one at a time.</strong> What you see in Pictures 1 and 2; how your own guesses (the white marks) compare with the real numbers; and one bigger question about why Planck’s detectors needed special cooling. Type a few words for each. Nothing is graded, and a short answer is fine.
                  </li>
                  <li>
                    <strong>No verdict until you have replied.</strong> The tutor will not say whether your guesses were close until you have answered all three, so you can think it through first.
                  </li>
                  <li>
                    <strong>Then the explanation.</strong> It marks your two guesses, says what the afterglow is and how cold, why its waves are microwaves, why it is so cold, why a detector that senses heat must be colder than the signal, how Planck got so cold, answers the bigger question, and says how sure the numbers are. A field guide follows it, with two things to try, two credited pictures from ESA, the story of the mission, what it found, and where it stands today.
                  </li>
                </ul>
                <PlanckChapterTutor skyGuess={skyGuess} detectorGuess={detectorGuess} onExplained={onTutorComplete} />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
