import { useEffect, useState, type ReactNode } from 'react'
import {
  HUBBLE_TECH,
  LIGHT_CHOICES,
  MIRRORS,
  MIRROR_SLIDER_M,
  orbitsPerDay,
  PART_TWO_DEFAULTS,
  SEPARATION_SLIDER_ARCSEC,
  SHARPNESS_CHOICES,
  TRIAL_PUPIL_CHOICES_M,
  TRIAL_SEEING_CHOICES_ARCSEC,
  TRIAL_WAVELENGTH_CHOICES_M,
  type LightChoiceId,
  type MirrorId,
  type SharpnessChoiceId,
} from '../physics/hubbleChapter'
import { EvidenceHookBox } from './EvidenceHookBox'
import { DrawingTwoStars, drawingReadout, drawingTwoStarsCaption, lightGatheredText, PictureLight, pictureLightCaption, PictureSharpness, pictureSharpnessCaption, wavelengthText, widthText, withCommas } from './HubbleChapterPictures'
import { HubbleChapterResults } from './HubbleChapterResults'
import { HubbleChapterTutor } from './HubbleChapterTutor'
import { HubbleChapterWordsBox } from './HubbleChapterWordsBox'

// Our Eyes in Space, Chapter 1: Hubble, how much light and how sharp? (docs/experiments/our-eyes-in-space/chapter-01-hubble.md).
// BUILD STEPS 2 TO 7 (2026-12-21): the whole chapter, with the field guide after the tutor's explanation: the introduction, the neutral "Want to know more?" links, the "Words and formulas" box, Part 1 (both guesses, Run, Start over, Picture 1 and Picture 2, each with its white guess mark and caption).
// Part 2 (the controls and Drawing A) in step 4; Part 3 (the results) in step 5; Part 4 (the tutor) in step 6; the field guide in a later step. All learner-facing wording is Claude's DRAFT of 2026-12-21,
// for the owner's approval (CLAUDE.md §28.1). Nothing here gives either answer, because the predictions ask for exactly that (CLAUDE.md §12); the links that do are shown only after the run.
// Deliberate change from the specification's intro draft: the unit "arcsecond" is explained with a button 2 km away, not NASA's coin at 138 km, because that coin is Hubble's own 0.05 arcsecond, the answer to
// Prediction 2. Presentation only: the timer paces the display; no number depends on it (CLAUDE.md §11).

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const STAGE_MS = 1600
const LAST_STAGE = 2
const STAGE_NAMES = ['', 'How much light', 'How fine a detail']
const STAGE_LINES = [
  '',
  'Picture 1 is being drawn: the scale, the number the area rule gives, the number NASA’s page states, and then your guess for Prediction 1.',
  'Picture 2 is being drawn: the ground’s blur, the three numbers for Hubble, and then your guess for Prediction 2.',
]

interface HubbleChapterExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

export function HubbleChapterExperiment({ onComplete, onTutorComplete }: HubbleChapterExperimentProps) {
  const [lightGuess, setLightGuess] = useState<LightChoiceId | null>(null)
  const [sharpGuess, setSharpGuess] = useState<SharpnessChoiceId | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  // Part 2's own trial values (the learner's settings; they change Drawing A and nothing else).
  const [diameterLog, setDiameterLog] = useState(Math.log10(PART_TWO_DEFAULTS.diameterM))
  const [mirror, setMirror] = useState<MirrorId | null>('hubble')
  const [pupilM, setPupilM] = useState<number>(PART_TWO_DEFAULTS.pupilM)
  const [seeing, setSeeing] = useState<number>(PART_TWO_DEFAULTS.seeingArcsec)
  const [wavelengthM, setWavelengthM] = useState<number>(PART_TWO_DEFAULTS.wavelengthM)
  const [separationLog, setSeparationLog] = useState(Math.log10(PART_TWO_DEFAULTS.separationArcsec))
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const bothGuessed = lightGuess !== null && sharpGuess !== null
  const chosen = (lightGuess !== null ? 1 : 0) + (sharpGuess !== null ? 1 : 0)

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
    setLightGuess(null)
    setSharpGuess(null)
    setStatus('idle')
    setStage(0)
    setDiameterLog(Math.log10(PART_TWO_DEFAULTS.diameterM))
    setMirror('hubble')
    setPupilM(PART_TWO_DEFAULTS.pupilM)
    setSeeing(PART_TWO_DEFAULTS.seeingArcsec)
    setWavelengthM(PART_TWO_DEFAULTS.wavelengthM)
    setSeparationLog(Math.log10(PART_TWO_DEFAULTS.separationArcsec))
  }
  const chooseMirror = (id: MirrorId) => {
    setMirror(id)
    setDiameterLog(Math.log10(MIRRORS.find((m) => m.id === id)!.diameterM))
  }
  const moveMirror = (log: number) => {
    setMirror(null)
    setDiameterLog(log)
  }

  return (
    <div>
      <h2>Hubble: How Much Light, How Sharp?</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox testId="hubble-chapter-hook" title="Ten days of staring at nothing" source="NASA, “Hubble Deep Fields” (science.nasa.gov).">
            <p style={{ ...paragraph, marginBottom: '0.75rem' }}>
              <em>
                Astronomers pointed Hubble at one small patch of sky that looked empty, and left it there. For about ten days in December 1995 it took 342 separate pictures. When they were added together, about 3,000 galaxies appeared, some of them four billion times fainter than the
                human eye can see. Each smudge is a whole galaxy of stars. How can one mirror do that?
              </em>
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>Meet Hubble.</strong> The Hubble Space Telescope was launched on 24 April 1990 aboard the space shuttle Discovery. It circles Earth about 480 kilometres up, above the air that Chapter 0 showed blurs and blocks light. Its main mirror is 2.4 metres across: about as wide as
            a small car is long.
          </p>
          <figure data-testid="hubble-intro-photo" style={{ margin: '1rem 0', padding: 0 }}>
            <img
              src={`${import.meta.env.BASE_URL}images/our-eyes-hubble/hubble-in-orbit.jpg`}
              alt="The Hubble Space Telescope in orbit, seen from the side against black space: a long silver tube with two flat solar panels and a small dish antenna on a mast. The bright curved edge of Earth fills the lower right."
              width={1400}
              height={930}
              loading="lazy"
              decoding="async"
              style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }}
            />
            <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }}>
              <strong>
                Hubble in orbit, photographed from the space shuttle Atlantis on 19 May 2009, after the last repair visit. The long silver tube is the telescope; the two flat panels make its electricity from sunlight; the small dish on a mast is its antenna. The bright curve is Earth.
              </strong>{' '}
              <em>
                Credit: Image Credit: NASA, via{' '}
                <ExternalLink href="https://science.nasa.gov/image-detail/hubble-space-telescope-hst-7/">NASA Science, “Hubble Space Telescope (HST)”</ExternalLink>. NASA content, used for education under{' '}
                <ExternalLink href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA’s media guidelines</ExternalLink>, with NASA acknowledged as the source. A resized copy (1400 × 930 pixels), with no other change.
              </em>
              <br />
              <strong>Where the real picture comes from.</strong> A real photograph taken by a shuttle crew member. Nothing in it is calculated or imagined.
            </figcaption>
          </figure>

          <p style={paragraph}>
            <strong>What a mirror does.</strong> A telescope’s mirror is a light collector, like a satellite dish for light. The wide curved mirror catches light from far away and bends it to a point, where cameras record it. Two things decide how good the picture is: how much light the mirror
            collects, and how fine a detail it can separate. This chapter asks you to guess both.
          </p>

          <p style={paragraph}>
            <strong>Astronauts have repaired Hubble five times.</strong> The last visit, in May 2009, is when this photograph was taken. Hubble was still working as of December 2026.
          </p>

          <p style={paragraph}>
            <strong>The question.</strong> What does it take to see something that faint and that small? Two things: gathering enough light, and keeping the picture sharp. How good is Hubble’s mirror at each?
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> You will guess how many times more light Hubble’s mirror gathers than a human eye, and how much finer a detail Hubble can separate than a telescope on the ground. Then you will run the experiment, compare the numbers with your guesses, and try other
            mirror sizes yourself.
          </p>

          <p style={paragraph}>
            <strong>A light bucket.</strong> Rain falls on a wide bucket and on a narrow one. The wide bucket collects more rain, in proportion to the area of its opening. A mirror is a bucket for light: the wider its opening, the more light it collects. The question is how much more.
          </p>

          <p style={paragraph}>
            <strong>Sharpness.</strong> Two stars close together look like a single blur if a telescope is not sharp enough to tell them apart. Astronomers measure how close two points can be, and still be told apart, as an angle. The unit is the <strong>arcsecond</strong>: a degree is divided into
            60 arcminutes and each arcminute into 60 arcseconds, so an arcsecond is 1/3,600 of a degree. A button 1 centimetre across, seen from 2 kilometres away, spans about one arcsecond. Two things limit sharpness: the spreading of light waves as they pass through the mirror’s opening, and, for a
            telescope on the ground, the shimmer of moving air.
          </p>

          <div data-testid="hubble-intro-detail">
            <p style={paragraph}>
              <strong>Hubble in more detail.</strong>
            </p>
            <p style={paragraph}>
              <strong>Size.</strong> Hubble is {HUBBLE_TECH.lengthM} metres long and weighs about {withCommas(HUBBLE_TECH.massKg)} kilograms (about 27,000 pounds). NASA compares it to a school bus.
            </p>
            <p style={paragraph}>
              <strong>Speed.</strong> It travels at about {withCommas(HUBBLE_TECH.speedKmPerHour)} kilometres an hour and goes once round Earth in about {HUBBLE_TECH.orbitMinutes} minutes. That is about {Math.round(orbitsPerDay())} trips round Earth every day (1,440 minutes in a day ÷{' '}
              {HUBBLE_TECH.orbitMinutes}, worked out for this page).
            </p>
            <p style={paragraph}>
              <strong>How the light travels.</strong> Light from a star first hits the big main mirror, {HUBBLE_TECH.primaryMirrorM} metres across, made of a special glass that hardly changes size when it warms or cools. The main mirror bounces the light to a much smaller second mirror,{' '}
              {HUBBLE_TECH.secondaryMirrorM} metres across. That mirror sends it back through a hole in the middle of the main mirror, into the cameras. The main mirror is polished so smoothly that, if it were as wide as Earth, it would have no bump taller than{' '}
              {HUBBLE_TECH.polishBumpOnEarthCm} centimetres (NASA).
            </p>
            <p style={paragraph}>
              <strong>The cameras.</strong> The wide-field camera is the main one. It records visible and ultraviolet light, and a second camera in it records infrared. Another camera, for broad surveys, takes wide pictures. Two instruments are <strong>spectrographs</strong>: they spread light
              into its colours, like a rainbow, to read what the light is made of. One of them looks only at ultraviolet. Three <strong>fine guidance sensors</strong> lock onto guide stars to point the telescope.
            </p>
            <p style={paragraph}>
              <strong>Colours it sees.</strong> From ultraviolet to near-infrared, {HUBBLE_TECH.wavelengthRangeNm.min} to {withCommas(HUBBLE_TECH.wavelengthRangeNm.max)} nanometres, the same range as in Chapter 0’s table.
            </p>
            <p style={paragraph}>
              <strong>Power.</strong> Two solar panels make about {withCommas(HUBBLE_TECH.solarPowerWatts)} watts in sunlight, and six batteries carry the telescope through the part of each orbit when Earth blocks the Sun.
            </p>
            <p style={paragraph}>
              <strong>Staying steady.</strong> Hubble holds on a target to within {HUBBLE_TECH.pointingArcsec} of an arcsecond (7 thousandths). NASA compares that to aiming a laser at a human hair a mile away. It turns using four <strong>reaction wheels</strong>: spin a wheel one way and the
              telescope turns the other way. Push off a wall on roller skates and you roll backwards, for the same reason.
            </p>
            <p style={paragraph}>
              <strong>Sending pictures home.</strong> Hubble’s two dish antennas send data to NASA’s relay satellites, and from there it goes on to the Space Telescope Science Institute in Baltimore, where astronomers study it.
            </p>
            <p style={{ ...paragraph, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From NASA Science, “About Hubble” (updated 11 September 2026) and “Hubble Space Telescope Design” (updated 25 November 2024), read on 21 December 2026 through a tool that summarises pages. The trips-a-day sum and the roller-skates comparison are this page’s own.
            </p>
          </div>

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Some new words</strong> are in the “Words and formulas” box below: diameter, area, mirror, pupil, light gathered, arcsecond, resolution, diffraction, diffraction limit, seeing, wavelength, spectrograph, fine guidance sensor, reaction wheel and log scale. The box also has the formulas this chapter uses, with an example worked
            for two imagined mirrors, and one for Hubble’s trips round Earth.
          </p>
          <HubbleChapterWordsBox afterRun={done} />

          <p style={paragraph}>
            <strong>Assumptions.</strong> Every opening is a perfect circle and every mirror is perfect. Light gathered goes with the area of the opening, and nothing is lost on the way. The sharpest detail a mirror can separate is set by the spreading of the light waves, and a telescope on the ground is
            held back further by the blur of the air, a number that you can change later. Everything is for visible light of 550 nanometres unless the page says otherwise.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. The settings in Part 2, once it appears, change one drawing, and nothing else.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was checked as of December 2026. More pages, including ones that give the numbers this chapter asks you to guess, are listed after the run.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-the-hubble-space-telescope/">NASA: What Is the Hubble Space Telescope?</ExternalLink>: a short introduction for students, from its launch to what it has seen.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/hubble/overview/">NASA Science: Hubble Space Telescope overview</ExternalLink>: the telescope’s key facts, the instruments and the wavelengths it sees.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/hubble/observatory/design/">NASA Science: Hubble Space Telescope Design</ExternalLink>: how the mirrors, cameras, power and pointing work, with NASA’s own comparisons.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubble-deep-fields/">NASA Science: Hubble Deep Fields</ExternalLink>: the 1995 Deep Field behind this page’s opening, and the deeper fields that followed.
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You make two guesses, one about light and one about sharpness, and press Run. The pictures then fill in with the real numbers. They are the same for everyone, and your guesses appear on them in white so that you can see how each compares.
          </p>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 1: how many times more light does Hubble’s mirror gather than a human eye?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Hubble’s mirror is 2.4 metres across. A human eye’s pupil, when it has had time to adjust to the dark, is about 7 millimetres across. Light gathered goes with the area of the opening. You are not graded, and a guess is fine.
            </div>
            <div>
              {LIGHT_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setLightGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${lightGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 1: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {lightGuess !== null ? `Your prediction: ${LIGHT_CHOICES.find((c) => c.id === lightGuess)?.label.toLowerCase()} more light than an eye.` : 'Choose an option to continue'}
            </p>
          </div>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 2: how much finer a detail can Hubble separate than a telescope on the ground?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Even a very good telescope on the ground sees no detail finer than about 0.8 arcseconds, because the air blurs the view. How much finer a detail can Hubble, above the air, tell apart? This is a separate guess from Prediction 1, so your two answers do not have to agree
              with each other.
            </div>
            <div>
              {SHARPNESS_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setSharpGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${sharpGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 2: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {sharpGuess !== null ? `Your prediction: ${SHARPNESS_CHOICES.find((c) => c.id === sharpGuess)?.label.toLowerCase()}.` : 'Choose an option to continue'}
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
              <PictureLight guessId={lightGuess} />
              {pictureLightCaption()}
              {stage >= 2 && (
                <>
                  <PictureSharpness guessId={sharpGuess} />
                  {pictureSharpnessCaption()}
                </>
              )}
            </div>
          )}

          {done && (
            <>
              <p style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <strong>More to read, now that you have made your guesses.</strong> These pages give the numbers behind the two predictions. Links open in a new tab.
              </p>
              <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
                <li>
                  <ExternalLink href="https://science.nasa.gov/mission/hubble/observatory/design/optics/">NASA Science: Hubble Optics</ExternalLink>: the mirror’s size, how much light it collects compared with an eye, and how fine a detail Hubble can tell apart, as NASA states them.
                </li>
                <li>
                  <ExternalLink href="https://science.nasa.gov/asset/hubble/comparison-of-imaging-from-the-ground-and-space/">NASA Science: Comparison of Imaging from the Ground and Space</ExternalLink>: a ground telescope’s “seeing” beside Hubble’s sharpness (a 2004 page).
                </li>
                <li>
                  <ExternalLink href="https://science.nasa.gov/mission/hubble/overview/why-have-a-telescope-in-space/">NASA Science: Why Have a Telescope in Space?</ExternalLink>: the reasons NASA gives for putting Hubble above the air, including sharper pictures.
                </li>
                <li>
                  <ExternalLink href="https://courses.lumenlearning.com/suny-physics/chapter/27-6-limits-of-resolution-the-rayleigh-criterion/">OpenStax College Physics: Limits of Resolution, the Rayleigh Criterion</ExternalLink> (a university textbook): the formula for the smallest detail a telescope can tell apart, worked for Hubble.
                </li>
              </ul>
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.875rem' }}>
                We found no NASA, ESA, NOIRLab or ESO page that states the formula for the smallest detail a mirror can tell apart (the textbook above is used and named as a textbook), none that confirms how blurry the air typically is (NASA’s 2004 page gives 0.8 arcseconds for one telescope), and no NIH
                or NEI page on the pupil’s width (a University of Virginia lecture gives about 7 millimetres). Searched on 21 December 2026.
              </p>
            </>
          )}

          {done && (
            <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }}>
              <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>What we are about to do.</strong> In the pictures above the mirror was Hubble’s and the ground’s blur was NASA’s 0.8 arcsecond. Here you can try other numbers. You choose the width of the mirror, the width of the pupil it is compared with, the blur of the air, the colour of
                the light and how far apart two imagined stars are. Two things then change for your choices:
              </p>
              <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <li>
                  <strong>The light gathered,</strong> compared with the pupil you chose, in the line below the controls.
                </li>
                <li>
                  <strong>Drawing A,</strong> which shows the same two stars from space and from the ground, and whether each view tells them apart.
                </li>
              </ul>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>Your guesses do not change the drawing or any table, but these settings do.</strong> The real pictures above do not change. These are your own trial values: they do not say that any real telescope or site is like this.
              </p>

              <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                <label htmlFor="hubble-chapter-mirror-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  Mirror width: {widthText(Math.pow(10, diameterLog))}
                </label>
                <input
                  id="hubble-chapter-mirror-slider"
                  type="range"
                  min={Math.log10(MIRROR_SLIDER_M.min)}
                  max={Math.log10(MIRROR_SLIDER_M.max)}
                  step={0.01}
                  value={diameterLog}
                  onChange={(event) => moveMirror(Number(event.target.value))}
                  aria-label="Mirror width, from 7 millimetres to 10 metres, on a log scale"
                  style={{ width: '100%', maxWidth: '640px' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>7 mm (an eye’s pupil)</span>
                  <span>10 m</span>
                </div>
              </div>
              <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to a real opening:</div>
              <div style={{ marginBottom: '1rem' }}>
                {MIRRORS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => chooseMirror(m.id)}
                    className={`toggle-button${mirror === m.id ? ' is-selected' : ''}`}
                    style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  >
                    {m.name} ({widthText(m.diameterM)})
                  </button>
                ))}
              </div>

              {(
                [
                  { title: 'How wide is the pupil that the mirror is compared with?', choices: TRIAL_PUPIL_CHOICES_M.map((v) => ({ value: v, label: widthText(v) })), value: pupilM, set: setPupilM },
                  { title: 'How much does the air blur the view from the ground (the “seeing”)?', choices: TRIAL_SEEING_CHOICES_ARCSEC.map((v) => ({ value: v, label: `${v} arcsecond${v === 1 ? '' : 's'}` })), value: seeing, set: setSeeing },
                  { title: 'What colour of light?', choices: TRIAL_WAVELENGTH_CHOICES_M.map((v) => ({ value: v, label: v < 1e-6 ? `${wavelengthText(v)} (visible)` : `${wavelengthText(v)} (infrared)` })), value: wavelengthM, set: setWavelengthM },
                ] as const
              ).map((control) => (
                <div key={control.title} style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>{control.title}</label>
                  <div>
                    {control.choices.map((choice) => (
                      <button
                        key={choice.value}
                        type="button"
                        onClick={() => (control.set as (v: number) => void)(choice.value)}
                        className={`toggle-button${control.value === choice.value ? ' is-selected' : ''}`}
                        style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}

              <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                <label htmlFor="hubble-chapter-separation-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  How far apart are the two stars? {Number(Math.pow(10, separationLog).toPrecision(2))} arcsecond{Math.abs(Math.pow(10, separationLog) - 1) < 0.005 ? '' : 's'}
                </label>
                <input
                  id="hubble-chapter-separation-slider"
                  type="range"
                  min={Math.log10(SEPARATION_SLIDER_ARCSEC.min)}
                  max={Math.log10(SEPARATION_SLIDER_ARCSEC.max)}
                  step={0.01}
                  value={separationLog}
                  onChange={(event) => setSeparationLog(Number(event.target.value))}
                  aria-label="Distance between the two stars, from 0.02 to 2 arcseconds, on a log scale"
                  style={{ width: '100%', maxWidth: '640px' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>0.02 (very close)</span>
                  <span>2 (far apart)</span>
                </div>
              </div>

              {(() => {
                const diameterM = Math.pow(10, diameterLog)
                const separation = Math.pow(10, separationLog)
                const readout = drawingReadout(separation, diameterM, wavelengthM, seeing)
                return (
                  <>
                    <p style={{ fontSize: '0.875rem', margin: '0 0 0.5rem' }} data-testid="hubble-chapter-readout">
                      <strong>Light gathered:</strong> a {widthText(diameterM)} opening gathers <strong>{lightGatheredText(diameterM, pupilM)}</strong>. <strong>Sharpest detail from space:</strong> {readout.diffraction}.
                    </p>
                    <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }}>
                      <strong>From space,</strong> {readout.space}. <strong>From the ground,</strong> {readout.ground}.
                    </p>
                    <DrawingTwoStars separationArcsec={separation} diameterM={diameterM} wavelengthM={wavelengthM} seeingArcsec={seeing} />
                    {drawingTwoStarsCaption()}
                  </>
                )
              })()}
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0 }}>
                These are trial values. The drawing shows what a perfect mirror of the width you chose would do, with the blur you chose. It does not say what any real telescope or site is like.
              </p>
            </div>
          )}


          {done && <HubbleChapterResults lightGuess={lightGuess} sharpGuess={sharpGuess} />}

          {done && (
            <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
              <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor.
              </p>
              <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <li>
                  <strong>Three questions, one at a time.</strong> What you see in Pictures 1 and 2; how your own guesses (the white arrows) compare with the real numbers; and one bigger question about a wider mirror on the ground. Type a few words for each. Nothing is graded, and a short answer is
                  fine.
                </li>
                <li>
                  <strong>No verdict until you have replied.</strong> The tutor will not say whether your guesses were close until you have answered all three, so you can think it through first.
                </li>
                <li>
                  <strong>Then the explanation.</strong> It marks your two guesses, says what a mirror gathers and what limits its sharpness, why there are two numbers for the light, answers the bigger question, tells the story of Hubble’s first mirror, and says how sure the numbers are. A field guide follows it, with two things to try, Hubble’s story, what it found, and where it stands today.
                </li>
              </ul>
              <HubbleChapterTutor lightGuess={lightGuess} sharpGuess={sharpGuess} onExplained={onTutorComplete} />
            </div>
          )}

        </div>
      </div>
    </div>
  )
}
