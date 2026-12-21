import { useEffect, useState, type ReactNode } from 'react'
import { ANGLE_CHOICES, bullseyeArcsec, CHANDRA_TECH, CHANDRA_WORKS, electronsFreed, ENERGY_CHOICES, fahrenheitToCelsius, shellById, yearsSinceLaunch, type AngleChoiceId, type EnergyChoiceId } from '../physics/chandraChapter'
import { EvidenceHookBox } from './EvidenceHookBox'
import { lowerFirst, PictureAngle, pictureAngleCaption, PictureEnergy, pictureEnergyCaption } from './ChandraChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'
import { ChandraChapterPartTwo, TRIAL_START, type TrialState } from './ChandraChapterPartTwo'
import { ChandraChapterResults } from './ChandraChapterResults'
import { ChandraChapterTutor } from './ChandraChapterTutor'
import { ChandraChapterWordsBox } from './ChandraChapterWordsBox'

// Our Eyes in Space, Chapter 2: Chandra, hot gas and mirrors like barrels (docs/experiments/our-eyes-in-space/chapter-02-chandra.md).
// BUILD STEP 2 (2026-12-21): the introduction, the neutral "Want to know more?" links, the "Words and formulas" box, Part 1 (both guesses, Run, Start over, Picture 1 and its caption).
// BUILD STEP 3 (2026-12-21): Picture 2 (the angle) and the second guess's mark, with a two-stage run. BUILD STEP 4 (2026-12-21): Part 2 (the controls and the two drawings, in ChandraChapterPartTwo). BUILD STEP 5 (2026-12-21): Part 3, the results (ChandraChapterResults). BUILD STEP 6 (2026-12-21): Part 4, the tutor (ChandraChapterTutor). BUILD STEP 7 (2026-12-21): the field guide (ChandraChapterFieldGuide, shown by the tutor after its explanation); Part 3 (the results) in step 5; Part 4 (the tutor) in step 6; the field guide in step 7.
// All learner-facing wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1). Nothing here gives either answer, because the predictions ask for exactly that (CLAUDE.md §12):
// the introduction gives neither the energy nor the angle, and does not say how large the angle is; the links that do say it are shown only after the run.
// Presentation only: the timer paces the display; no number depends on it (CLAUDE.md §11).

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const t = CHANDRA_TECH
const w = CHANDRA_WORKS
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')

// A wide table scrolls sideways inside its own box on a narrow screen, with nothing to show that it does; this line says so (as in Chapter 0).
function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}
const STAGE_MS = 1600
const LAST_STAGE = 2
const STAGE_NAMES = ['', 'How much energy', 'At what angle']
const STAGE_LINES = [
  '',
  'Picture 1 is being drawn: the scale, the references, the numbers that the rule gives for the gas, and then your guess for Prediction 1.',
  'Picture 2 is being drawn: the scale of angles, the head-on reference, the angle for the outermost mirror and its cross-check, and then your guess for Prediction 2.',
]

interface ChandraChapterExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

export function ChandraChapterExperiment({ onComplete, onTutorComplete }: ChandraChapterExperimentProps) {
  const [energyGuess, setEnergyGuess] = useState<EnergyChoiceId | null>(null)
  const [angleGuess, setAngleGuess] = useState<AngleChoiceId | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const [trial, setTrial] = useState<TrialState>(TRIAL_START)
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const bothGuessed = energyGuess !== null && angleGuess !== null
  const chosen = (energyGuess !== null ? 1 : 0) + (angleGuess !== null ? 1 : 0)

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
    setEnergyGuess(null)
    setAngleGuess(null)
    setStatus('idle')
    setStage(0)
    setTrial(TRIAL_START)
  }

  return (
    <div>
      <h2>Chandra: Hot Gas and Mirrors Like Barrels</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox testId="chandra-chapter-hook" title="The gas that outweighs the galaxies" source="Chandra X-ray Center, “Groups and Clusters of Galaxies” (chandra.harvard.edu).">
            <p style={{ ...paragraph, marginBottom: '0.75rem' }}>
              <em>
                Between the galaxies of a cluster lies a cloud of gas, 30 to 100 million degrees hot, that no optical telescope can see. Together, that gas weighs more than all the cluster’s galaxies. Only an X-ray telescope can see it, and X-rays are so hard to focus that Chandra’s mirrors look like a
                stack of glass barrels.
              </em>
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>The question.</strong> What gives off X-rays, and how do you build a telescope that can catch them?
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> You will guess how much energy a typical X-ray photon from gas at 50 million degrees carries, and the angle at which X-rays must meet Chandra’s mirrors. Then you will run the experiment, compare the numbers with your guesses, and try other temperatures and mirror
            widths yourself.
          </p>

          <p style={paragraph}>
            <strong>Meet Chandra.</strong> The Chandra X-ray Observatory was launched by a space shuttle on 23 July 1999. The Chandra X-ray Center calls it NASA’s flagship mission for X-ray astronomy. Chapter 0 showed that the air absorbs X-rays, so Chandra flies far above it, in a long oval orbit that takes it from about 10,000
            kilometres to about 140,000 kilometres from Earth. For comparison, Hubble stays about 480 kilometres up. At its farthest, Chandra is more than a third of the way to the Moon.
          </p>

          <figure data-testid="chandra-intro-picture" style={{ margin: '1rem 0', padding: 0 }}>
            <img
              src={`${import.meta.env.BASE_URL}images/our-eyes-chandra/chandra-spacecraft-labeled.jpg`}
              alt="A labelled artist's drawing of the Chandra spacecraft. Round mirror housing at the left with a sunshade door above it, two blue solar arrays, a long tube called the optical bench running to the right, and the cameras at its far end. Labels name the mirror assembly, thrusters, low gain antennas, transmission gratings and the two cameras."
              width={765}
              height={417}
              loading="lazy"
              decoding="async"
              style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)', backgroundColor: '#ffffff' }}
            />
            <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }}>
              <strong>
                A labelled drawing of Chandra. The mirrors are at the left, inside the round housing. The long grey tube, the optical bench, is about 10 metres long and carries the X-rays to the cameras at the far end. The two blue panels are the solar arrays.
              </strong>{' '}
              <em>
                Credit: Illustration: NGST &amp; NASA/CXC, via{' '}
                <ExternalLink href="https://chandra.harvard.edu/resources/illustrations/craftIllustrations.html">the Chandra X-ray Center’s “Artist’s Illustrations” page</ExternalLink>. NASA content, used for education under{' '}
                <ExternalLink href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA’s media guidelines</ExternalLink> and the Center’s{' '}
                <ExternalLink href="https://chandra.harvard.edu/photo/image_use.html">image use policy</ExternalLink>, with NASA acknowledged as the source. The original size (765 × 417 pixels), with no change.
              </em>
              <br />
              <strong>Where the real picture comes from.</strong> An artist’s illustration, not a photograph. Nothing in it is calculated by this page. The labels are part of the drawing.
            </figcaption>
          </figure>

          <div data-testid="chandra-intro-detail">
            <p style={paragraph}>
              <strong>Chandra in more detail.</strong>
            </p>
            <p style={paragraph}>
              <strong>The mirrors.</strong> Four pairs of mirrors, nested inside each other like glass barrels, the widest {shellById(1).diameterM} metres across, each about 84 centimetres long, with a focal length of about 10 metres. They are coated with iridium, a rare, very reflective metal. They are
              polished so smoothly that NASA says: imagine making the surface of the Earth so smooth that the highest mountain was less than two metres tall.
            </p>
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>Chandra at a glance.</strong>
            </p>
            <ResultsTable
              minWidth={620}
              head={['What', 'The facts', 'Where it comes from']}
              rows={[
                ['Launched', `${t.launchDate}, on Space Shuttle Columbia, and released from its payload bay a few hours later. Two burns of an upper stage, then five burns of its own engine (24 July to 7 August), took it to its final orbit.`, 'Observatory Guide, chapter 2'],
                ['Length and width', `The optical bench is about ${t.opticalBenchM} m long. With its solar arrays out, Chandra is ${t.widthWithArraysM} m wide. It is the largest satellite a shuttle has ever launched.`, 'Observatory Guide; the Center’s “Chandra Spacecraft” and “Top 10 facts” pages'],
                ['Mass', `About ${withCommas(t.massKg)} kg. The guide’s “dry” mass is 4,790 kg, and the mirror assembly alone is ${t.mirrorAssemblyKg} kg.`, 'Specifications page (2008); Observatory Guide'],
                ['Orbit', `${withCommas(t.perigeeKm)} to ${withCommas(t.apogeeKm)} km up, tilted ${t.inclinationDeg}° to the equator. One lap takes ${t.periodHours} hours.`, 'Specifications page; Observatory Guide, chapter 3'],
                ['Power', `Two solar-array wings give about ${t.powerKilowatts} kilowatts, which NASA compares to a hair dryer. Three batteries carry it through the times when Earth blocks the Sun. (The older specifications page gives the arrays as 2,350 W.)`, 'The Center’s “Chandra Spacecraft” page (revised 3 December 2026); guide'],
                ['Staying steady', `${t.reactionWheels} reaction wheels, gyroscopes, an aspect camera and Earth and Sun sensors. NASA’s comparison: hitting a bull’s-eye ${t.bullseyeKm} km away to within ${t.bullseyeMm} mm, which is about ${bullseyeArcsec().toFixed(1)} arcsecond (worked out for this page).`, 'The Center’s “Chandra Spacecraft” page'],
                ['Talking to Earth', `Two low-gain antennas. Recorded data go to NASA’s Deep Space Network about every ${t.contactEveryHours} hours, in contacts of ${t.contactMinutes.min} to ${t.contactMinutes.max} minutes. The solid-state recorder holds about ${t.recorderHours} hours of data.`, 'Observatory Guide, chapter 2'],
                ['Temperature', `Mostly passive, with heaters holding the mirror assembly near ${t.mirrorAssemblyTempF} °F (about ${Math.round(fahrenheitToCelsius(t.mirrorAssemblyTempF))} °C, converted here). The main camera’s detector is cooled to about ${t.focalPlaneC} °C.`, 'The Center’s “Chandra Spacecraft” page; guide, chapter 6'],
                ['What catches X-rays', `The mirrors’ effective area, the area that actually catches X-rays, is ${t.effectiveAreaCm2At1keV} cm² for X-rays of 1 keV. That is less than one sheet of A4 paper (this page’s comparison).`, 'Specifications page (2008)'],
                ['The main camera, ACIS', `${t.acisChips} chips (CCDs) of ${withCommas(t.acisChipPixels)} × ${withCommas(t.acisChipPixels)} pixels. Each pixel is ${t.acisPixelArcsec} arcsecond wide.`, 'Observatory Guide, chapter 6'],
                ['The fast camera, HRC', `Times each X-ray to ${t.hrcTimeMicroseconds} millionths of a second. Its imaging detector covers about ${t.hrcImagingFieldArcmin} × ${t.hrcImagingFieldArcmin} arcminutes.`, 'Observatory Guide, chapter 7'],
                ['Gratings', 'Two transmission gratings can be slid into the beam to spread the X-rays out by energy, the way a prism spreads light into colours (this page’s comparison).', 'Specifications page'],
                ['How long it has worked', `Designed for a minimum of ${t.designYearsMinimum} years; still working in December 2026, about ${yearsSinceLaunch(2026, 12, 21)} years after launch. The guide says there is fuel for its wheel-balancing thrusters for about ${t.fuelYears} more years at the current rate.`, 'Specifications page; Observatory Guide, chapter 2; NASA, 14 April 2026'],
              ]}
            />
            <SwipeHint />
            <p style={{ ...paragraph, marginTop: '0.75rem' }}>
              <strong>How sharp.</strong> Chandra can tell apart details as small as 0.5 arcsecond. (An arcsecond is 1/3,600 of a degree. As in Chapter 1, a button 1 centimetre across, seen from 2 kilometres away, spans about one arcsecond.)
            </p>
            <p style={{ ...paragraph, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From the Chandra X-ray Center’s “Chandra Specifications” (revised 2008), “Telescope System” (revised 2012) and “Chandra Spacecraft” (revised 3 December 2026) pages, NASA’s Chandra Proposers’ Observatory Guide (chapters 2, 3, 6 and 7) and NASA’s Chandra mission page (updated 14 April 2026), read on 21
              December 2026 through a tool that summarises pages. The pages differ in places: the specifications page gives 1.2 and 10 metres where the guide gives 1.23 and 10.07 (this page uses the guide’s), and 2,350 watts for the arrays where the newer spacecraft page says about two kilowatts (this page
              uses the newer). The comparison with the Moon (140,000 kilometres is more than a third of the Moon’s distance of about 384,000 kilometres), the comparison of the gratings with a prism, the sheet of paper, the conversion to degrees Celsius and the angle that goes with NASA’s bull’s-eye are this
              page’s own. The energy ranges of the cameras and the angles of the mirrors are left for later in the chapter.
            </p>
          </div>

          <p style={paragraph}>
            <strong>Hot gas and light.</strong> Everything gives off light, and the hotter it is, the more energetic the light. Our bodies, at about 37 °C, give off infrared. Things hundreds of degrees below zero give off radio waves and microwaves. Gas at millions of degrees gives off X-rays. The Chandra X-ray
            Center puts the reason this way: the speed of the particles sets a limit on the energy of the photon, and the speed is also a measure of temperature.
          </p>

          <p style={paragraph}>
            <strong>Energy in keV.</strong> A photon is a single particle of light. Photons of different kinds of light carry different amounts of energy, and for X-rays the usual unit is the keV, a thousand electron-volts. An electron-volt (eV) is the energy an electron gains when it moves across a 1-volt battery.
            A photon of green light carries about 2 eV. X-ray photons carry hundreds to thousands of times more.
          </p>

          <p style={paragraph}>
            <strong>Mirrors for X-rays.</strong> Most light bounces off a mirror, but X-rays go into an ordinary mirror the way bullets go into a wall. They bounce only if they skim along the surface at a glancing angle, the way a bullet can ricochet off a wall. That is why Chandra’s mirrors are shaped like
            barrels, lying nearly along the direction the X-rays travel.
          </p>

          <div data-testid="chandra-how-it-works">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>How Chandra works, step by step.</strong> Follow the labels on the drawing above, from left to right.
            </p>
            <ol style={{ margin: '0 0 0.75rem', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The door.</strong> At the front is a sunshade door. It shadows the entrance of the telescope, so that Chandra can point as close as {w.sunshadeDegreesFromSun} degrees to the Sun.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The mirrors catch the X-rays and steer them.</strong> X-rays from a distant source arrive nearly parallel to the barrel and skim along the inside of the nested mirrors. Each pair has a front mirror and a back mirror, each a different curve. Together they bring the X-rays to a focus: a spot{' '}
                {w.focalSpotNote}, about 10 metres away.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The long tube holds everything in line.</strong> The optical bench is a tube about 10 metres long that keeps the mirrors and the cameras exactly in place. If they drifted out of line, the picture would blur.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>A camera at the focus records each X-ray.</strong> A mechanism slides one of two cameras into the focus.
                <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
                  <li>
                    <strong>ACIS</strong> is a set of ten chips (CCDs), a more sophisticated version of the chips in camcorders. An X-ray absorbed in the chip frees electrons, about one for every {w.electronVoltsPerElectron} eV of its energy. For example, an X-ray of {w.exampleXrayKeV} keV frees about{' '}
                    {Math.round(electronsFreed(w.exampleXrayKeV))} electrons, so counting them gives the X-ray’s energy. The chip also records where the X-ray landed.
                  </li>
                  <li>
                    <strong>HRC</strong> is a pair of plates made of {withCommas(w.hrcTubes)} tiny glass tubes each. An X-ray that strikes a tube releases electrons. A high voltage speeds them down the tube, freeing more as they go, until a cloud of {withCommas(w.hrcElectronCloud)} electrons forms. Crossed wires find where the
                    cloud arrived, and the camera notes when, to {t.hrcTimeMicroseconds} millionths of a second.
                  </li>
                  <li>Either way, the cameras report each X-ray’s <strong>position, energy and time of arrival.</strong></li>
                </ul>
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Or the gratings.</strong> Two sets of gold gratings, hundreds of them in each, can be swung in behind the mirrors. They spread the X-rays out by energy, as a prism spreads light into colours, and a camera records where each one lands.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Keeping steady.</strong> A small camera watches guide stars, helped by gyroscopes and Earth and Sun sensors. The detectors count X-rays one at a time, so scientists record exactly where Chandra was pointing at every moment and rebuild the picture afterwards. Chandra is also nudged to and
                fro in a small pattern, called dither, by about {w.ditherAcisArcsec} arcseconds for the main camera, to spread the X-rays over many pixels.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Sending the pictures home.</strong> Observations are stored on a recorder and sent to NASA’s Deep Space Network about every {w.downlinkEveryHours} hours. They go on to the Chandra X-ray Center in Cambridge, Massachusetts, where they are turned into images and spectra for scientists. A year after
                an observation, the processed data go into a public archive.
              </li>
            </ol>
            <p style={{ ...paragraph, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From the Chandra X-ray Center’s “Chandra Spacecraft” (revised 3 December 2026), “Science Instruments” (revised 4 October 2025) and “The Chandra X-ray Center” pages, and NASA’s Chandra Proposers’ Observatory Guide (chapters 5 and 6), read on 21 December 2026 through a tool that summarises pages. No page
              says why each pair has two mirrors, so this page does not; the electron count is from the guide’s chapter 6, which was read in part; the 1 keV example is this page’s own sum (1,000 eV ÷ {w.electronVoltsPerElectron}); and the prism comparison is the Center’s. One page gives the optical bench as 9.2 metres and the
              spacecraft page as 10; this page uses 10. The cameras’ and gratings’ energy ranges are left for later in the chapter.
            </p>
          </div>

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Some new words</strong> are in the “Words and formulas” box below: X-ray, photon, electron-volt, keV, temperature, kelvin, cluster of galaxies, kT, wavelength, grazing angle, nested, focal length, reaction wheel, CCD, effective area, Deep Space Network, grating, optical bench, dither, aspect camera, microchannel plate and log scale. The box also has the two formulas this chapter uses, with an example worked
            for an imagined gas and an imagined mirror.
          </p>
          <ChandraChapterWordsBox afterRun={done} />

          <p style={paragraph}>
            <strong>Assumptions.</strong> A gas at a given temperature gives photons whose typical energy is kT. It is a rule of thumb for one number to compare, not a prediction of the whole spread of X-ray energies. Celsius and kelvin are treated as the same at these temperatures. The angle of a mirror
            shell is worked out from its width and the focal length by the usual rule for this kind of mirror; it is an approximation, not Chandra’s published design value.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. The settings in Part 2, once it appears, change two drawings, and nothing else.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was checked as of December 2026. More pages, including ones that give the numbers this chapter asks you to guess, are listed after the run.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://chandra.harvard.edu/edu/chandra101.html">Chandra X-ray Center: Chandra 101</ExternalLink>: what X-rays are, why X-ray telescopes must fly, and how Chandra works, in plain words.
            </li>
            <li>
              <ExternalLink href="https://chandra.harvard.edu/xray_astro/xrays.html">Chandra X-ray Center: Another Form of Light</ExternalLink>: why very hot things give off X-rays.
            </li>
            <li>
              <ExternalLink href="https://chandra.harvard.edu/about/spacecraft.html">Chandra X-ray Center: Chandra Spacecraft</ExternalLink>: how the spacecraft is powered, pointed, kept at the right temperature and talked to, in plain words.
            </li>
            <li>
              <ExternalLink href="https://chandra.harvard.edu/about/asc.html">Chandra X-ray Center: The Chandra X-ray Center</ExternalLink>: who runs Chandra, where its data go and how they reach scientists and the public archive.
            </li>
            <li>
              <ExternalLink href="https://chandra.harvard.edu/about/hardware.html">Chandra X-ray Center: Chandra Hardware</ExternalLink>: a plain tour of the mirrors, the cameras and the spacecraft (an older page, revised 2012).
            </li>
            <li>
              <ExternalLink href="https://chandra.harvard.edu/about/top_ten.html">Chandra X-ray Center: The Facts Behind the Top 10 Facts</ExternalLink>: ten surprising facts about Chandra, each with its explanation.
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You make two guesses, one about energy and one about an angle, and press Run. The pictures then fill in with the real numbers. They are the same for everyone, and your guesses appear on them in white so that you can see how each compares.
          </p>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 1: how much energy does a typical X-ray photon from gas at 50 million degrees carry?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Gas between the galaxies in a cluster is at about 50 million degrees. A typical X-ray photon from it carries about how much energy? The unit is the keV, a thousand electron-volts. A photon of green light carries about 2 eV, which is 0.002 keV. You are not graded, and a guess is fine.
            </div>
            <div>
              {ENERGY_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setEnergyGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${energyGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 1: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {energyGuess !== null ? `Your prediction: ${lowerFirst(ENERGY_CHOICES.find((c) => c.id === energyGuess)!.label)} per photon.` : 'Choose an option to continue'}
            </p>
          </div>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 2: at what angle do X-rays meet Chandra’s outermost mirror?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              An X-ray travelling along Chandra’s barrel meets the mirror’s surface at a glancing angle, measured from the surface. The outermost mirror is about 1.2 metres wide and the focal length is about 10 metres. What is the angle? A beam hitting head-on is at 90 degrees. This is a separate guess
              from Prediction 1, so your two answers do not have to agree with each other.
            </div>
            <div>
              {ANGLE_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setAngleGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${angleGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 2: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {angleGuess !== null ? `Your prediction: ${lowerFirst(ANGLE_CHOICES.find((c) => c.id === angleGuess)!.label)}.` : 'Choose an option to continue'}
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
              <PictureEnergy guessId={energyGuess} />
              {pictureEnergyCaption()}
              {stage >= 2 && (
                <>
                  <PictureAngle guessId={angleGuess} />
                  {pictureAngleCaption()}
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
                  <ExternalLink href="https://chandra.harvard.edu/xray_sources/galaxy_clusters.html">Chandra X-ray Center: Groups and Clusters of Galaxies</ExternalLink>: the hot gas between the galaxies, at 30 to 100 million degrees, and the mass it holds.
                </li>
                <li>
                  <ExternalLink href="https://chandra.harvard.edu/about/telescope_system.html">Chandra X-ray Center: Telescope System</ExternalLink>: why X-rays ricochet off mirrors at a glancing angle, and how the nested barrels are built.
                </li>
                <li>
                  <ExternalLink href="https://chandra.harvard.edu/about/specs.html">Chandra X-ray Center: Chandra Specifications</ExternalLink>: the mirrors’ widths and lengths, the focal length, the orbit and the energy range of each instrument (an older page, revised 2008).
                </li>
                <li>
                  <ExternalLink href="https://cxc.harvard.edu/proposer/POG/html/chap4.html">Chandra Proposers’ Observatory Guide, chapter 4: the mirror assembly</ExternalLink>: the exact widths of the four mirror pairs and the focal length (a technical page for astronomers).
                </li>
                <li>
                  <ExternalLink href="https://chandra.harvard.edu/about/science_instruments.html">Chandra X-ray Center: Science Instruments</ExternalLink>: how the two cameras and the two gratings work, and the energies each one covers.
                </li>
                <li>
                  <ExternalLink href="https://cxc.harvard.edu/proposer/POG/html/chap5.html">Chandra Proposers’ Observatory Guide, chapter 5: pointing and aspect</ExternalLink>: how Chandra’s pointing is tracked, and why it is dithered (a technical page for astronomers).
                </li>
                <li>
                  <ExternalLink href="https://chandra.harvard.edu/xray_astro/absorption.html">Chandra X-ray Center: X-ray Absorption</ExternalLink>: how much air an X-ray meets on its way down, and why Chandra must fly.
                </li>
                <li>
                  <ExternalLink href="https://physics.nist.gov/cgi-bin/cuu/Value?kev">NIST: Boltzmann constant in eV/K</ExternalLink>: the exact value of k used in the rule E ≈ kT.
                </li>
              </ul>
              <ChandraChapterPartTwo trial={trial} onTrial={setTrial} />
              <ChandraChapterResults energyGuess={energyGuess} angleGuess={angleGuess} temperatureK={Math.pow(10, trial.temperatureLog)} widthM={trial.widthM} />

              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
                <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
                <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor.
                </p>
                <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <li>
                    <strong>Three questions, one at a time.</strong> What you see in Pictures 1 and 2; how your own guesses (the white arrows) compare with the real numbers; and one bigger question about why Chandra’s mirrors are not a dish. Type a few words for each. Nothing is graded, and a short answer is fine.
                  </li>
                  <li>
                    <strong>No verdict until you have replied.</strong> The tutor will not say whether your guesses were close until you have answered all three, so you can think it through first.
                  </li>
                  <li>
                    <strong>Then the explanation.</strong> It marks your two guesses, says what gives off X-rays, why the mirrors are barrels, how the angle is worked out, answers the bigger question, and says how sure the numbers are. A field guide follows it, with two things to try, four credited pictures from NASA’s Chandra X-ray Center, the story of the mission, what it has found, and where it stands today.
                  </li>
                </ul>
                <ChandraChapterTutor energyGuess={energyGuess} angleGuess={angleGuess} onExplained={onTutorComplete} />
              </div>

              {/* Temporary build note, removed when the chapter is finished. */}
              <p data-testid="chandra-build-note" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <em>Build note (to be removed): Only the chapter’s final checks remain.</em>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
