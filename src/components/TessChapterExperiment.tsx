import { useEffect, useState, type ReactNode } from 'react'
import { COUNTS, DEPTH_CHOICES, JUPITER_RADIUS_KM, EARTH_RADIUS_KM, SECTOR_DAYS, SUN_RADIUS_KM, TESS_ORBIT_DAYS, TESS_TECH, type DepthChoiceId } from '../physics/tessChapter'
import { EvidenceHookBox } from './EvidenceHookBox'
import { lowerFirst } from './ChandraChapterPictures'
import { TessChapterPartTwo, TRIAL_START, type TrialState } from './TessChapterPartTwo'
import { TessChapterResults } from './TessChapterResults'
import { TessChapterTutor } from './TessChapterTutor'
import { PictureEarthDip, pictureEarthDipCaption, PictureJupiterDip, pictureJupiterDipCaption, TessDrawing } from './TessChapterPictures'
import { TessChapterWordsBox } from './TessChapterWordsBox'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 5: TESS, the dip and the planet (docs/experiments/our-eyes-in-space/chapter-05-tess.md).
// BUILD STEP 7 (2026-12-22): the field guide (TessChapterFieldGuide, shown by the tutor after its explanation). BUILD STEP 6 (2026-12-22): Part 4, the tutor (TessChapterTutor). BUILD STEP 5 (2026-12-22): Part 3, the results (TessChapterResults). BUILD STEP 4 (2026-12-22): Part 2 (the controls and the two drawings, in TessChapterPartTwo). BUILD STEP 3 (2026-12-22): Picture 2 (the Earth-size dip) and the second guess's mark, with a two-stage run. BUILD STEP 2 (2026-12-22): the introduction (the opening fact, the question, "Meet TESS", a labelled drawing, "TESS at a glance", "What a transit is", "How TESS works, step by step", the new words, the assumptions and
// the neutral links), the "Words and formulas" box, and Part 1 (both guesses, Run, Start over, Picture 1 and its caption). Picture 2, Parts 2 to 4 and the field guide come in steps 3 to 7.
// All learner-facing wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1). Nothing before the run gives either answer, because the predictions ask for exactly that (CLAUDE.md §12):
// the introduction gives no dip for any planet, no formula and no area rule; the links and the formula that do are shown only after the run.
// Presentation only: the timer paces the display; no number depends on it (CLAUDE.md §11).

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const t = TESS_TECH
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')

// A wide table scrolls sideways inside its own box on a narrow screen, with nothing to show that it does; this line says so (as in Chapter 0).
function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}
const STAGE_MS = 1600
const LAST_STAGE = 2
const STAGE_NAMES = ['', 'How much a Jupiter-size planet dims its star', 'How much an Earth-size planet dims it']
const STAGE_LINES = [
  '',
  'Picture 1 is being drawn: the star and the planet to the same scale, the two scales, the real dip, and then your guess for Prediction 1.',
  'Picture 2 is being drawn: the Earth-size dip beside Jupiter’s, the two crossings drawn to one scale, and then your guess for Prediction 2.',
]

interface TessChapterExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

export function TessChapterExperiment({ onComplete, onTutorComplete }: TessChapterExperimentProps) {
  const [jupiterGuess, setJupiterGuess] = useState<DepthChoiceId | null>(null)
  const [earthGuess, setEarthGuess] = useState<DepthChoiceId | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const [trial, setTrial] = useState<TrialState>(TRIAL_START)
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const bothGuessed = jupiterGuess !== null && earthGuess !== null
  const chosen = (jupiterGuess !== null ? 1 : 0) + (earthGuess !== null ? 1 : 0)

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
    setJupiterGuess(null)
    setEarthGuess(null)
    setStatus('idle')
    setStage(0)
    setTrial(TRIAL_START)
  }

  return (
    <div>
      <h2>TESS: the Dip and the Planet</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox testId="tess-chapter-hook" title="A shadow too small to see" source="NASA, “Exoplanets” (science.nasa.gov/exoplanets), and NASA, “What’s a transit?” (science.nasa.gov, 8 November 2024).">
            <p style={{ ...paragraph, marginBottom: '0.75rem' }}>
              <em>
                A planet far too small and far too faint to see can still give itself away. If it passes in front of its star, as we look, it blocks a little of the star’s light, and the star dims for a few hours. NASA’s TESS telescope stares at stars and watches for these dips, an event called a transit, “the detection method that gave TESS its name”.
              </em>
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>The question.</strong> How much does a planet dim its star, and what can the dip tell us?
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> You will guess how much a planet as big as Jupiter dims a star as big as the Sun, and how much a planet as big as Earth does. Then you will run the experiment, compare the numbers with your guesses, and try other planet sizes, other star sizes and other orbit times yourself.
          </p>

          <p style={paragraph}>
            <strong>Meet TESS.</strong> TESS, the Transiting Exoplanet Survey Satellite, is a NASA mission led and operated by the Massachusetts Institute of Technology (MIT) and managed by NASA’s Goddard Space Flight Center. It was launched on {t.launchDate} on a {t.rocket} rocket from {t.launchSite} (MIT’s own page says {t.launchDateMit}; NASA’s pages say {t.launchDate}). It goes round Earth in a stretched-out orbit that takes {TESS_ORBIT_DAYS} days, and it carries four cameras that between them watch a strip of sky, for about a month at a time, for the faint dips of passing planets. As of {COUNTS.archive2026.date}, the NASA Exoplanet Archive counted {withCommas(COUNTS.archive2026.confirmed)} planets confirmed with data from TESS.
          </p>

          <figure data-testid="tess-intro-picture" style={{ margin: '1rem 0', padding: 0 }}>
            <TessDrawing />
            <figcaption style={{ marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }}>
              <strong>
                A labelled drawing of TESS, drawn for this page. At the bottom is the body of the spacecraft. Above it are the four identical cameras, fanned out so that the patches of sky they see lie side by side. At the right are a diagram of one camera’s detector, which is made of four chips, and a diagram of the strip of sky that the four cameras see together.
              </strong>{' '}
              <em>
                Drawn by this page from NASA’s and MIT’s descriptions: HEASARC’s “telescope information” page and MIT’s “TESS spacecraft” page. NASA’s own pictures of TESS, such as{' '}
                <ExternalLink href="https://science.nasa.gov/svs/tess-artist-concept-images">“TESS Artist Concept Images” (credit NASA’s Goddard Space Flight Center, Scientific Visualization Studio)</ExternalLink>, have no printed labels and are linked, not copied.
              </em>
              <br />
              <strong>How to read this drawing.</strong>
              <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
                <li>
                  <strong>Each numbered label</strong> names one part. The numbers are the steps of “How TESS works” below, so you can follow the spacecraft from its cameras to its data.
                </li>
                <li>
                  <strong>The grey barrels</strong> are the four cameras. <strong>The orange dashed wedges</strong> are the patch of sky that each one sees; each is {t.fieldPerCameraDegrees} degrees wide, and the four lie side by side.
                </li>
                <li>
                  <strong>The violet chips</strong> in the box on the right are the four CCDs in one camera’s detector. <strong>The four squares</strong> in the lower box are the four patches of sky laid side by side to make one strip, {t.fieldTotalDegrees.short} degrees by {t.fieldTotalDegrees.long} degrees. A degree is 1/360 of a full circle round the sky; the full Moon is about half a degree wide.
                </li>
                <li>
                  <strong>Not to scale.</strong> Shapes and angles are simplified for clarity. Solar panels, antennas and anything else that no page read describes are not drawn.
                </li>
              </ul>
              <strong>Where the real picture comes from.</strong> Drawn for this page from the descriptions above, not a photograph and not NASA’s picture. Nothing in it is calculated, except that four patches of {t.fieldPerCameraDegrees} degrees make {t.fieldTotalDegrees.long} degrees. The number of cameras, the size of their fields and the four chips of a detector are NASA’s and MIT’s. The shapes, the fan and the positions are this page’s own simplification. The half-degree Moon is common knowledge, not a figure from a page read.
            </figcaption>
          </figure>

          <div data-testid="tess-intro-detail">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>TESS at a glance.</strong>
            </p>
            <ResultsTable
              minWidth={620}
              head={['What', 'The facts', 'Where it comes from']}
              rows={[
                ['Launched', `${t.launchDate}, on a ${t.rocket} rocket from ${t.launchSite}. MIT’s page says ${t.launchDateMit}; every NASA page read says ${t.launchDate}.`, 'HEASARC, “What is TESS?” (© 2026); NASA’s reference page (7 March 2023); MIT, “TESS spacecraft”'],
                ['Who runs it', 'A NASA Astrophysics Explorer mission led and operated by MIT and managed by NASA’s Goddard Space Flight Center. Its principal investigator is Dr G. Ricker of MIT.', 'NASA’s reference page; NASA Goddard, “TESS” project page'],
                ['Where it flies', `A stretched-out (elliptical) orbit round Earth, from ${t.perigeeEarthRadii} Earth radii at its closest to ${t.apogeeEarthRadii} Earth radii at its farthest, taking ${TESS_ORBIT_DAYS} days. It goes round twice for every one time the Moon does (“a 2:1 resonance with the moon”), and MIT says the orbit “will remain stable for several decades”.`, 'HEASARC, “What is TESS?”; MIT, “TESS spacecraft” and “science”'],
                ['The cameras', `${t.cameras} identical cameras, each with a ${t.pupilCm} cm opening and a focal ratio of f/${t.focalRatio}, with ${t.lenses} lenses in ${t.barrels} barrels. Each sees ${t.fieldPerCameraDegrees}° × ${t.fieldPerCameraDegrees}°; together they see a strip ${t.fieldTotalDegrees.short}° × ${t.fieldTotalDegrees.long}° (MIT’s pages say ${t.fieldTotalMitDegrees.short}° × ${t.fieldTotalMitDegrees.long}°).`, 'HEASARC, “telescope information”; MIT, “TESS spacecraft” and “mission overview”'],
                ['The detectors', `Each camera’s detector is ${t.ccdsPerCamera} CCDs, each with an imaging area of ${t.ccdPixels} × ${t.ccdPixels} pixels, run at a steady ${t.ccdTemperatureC} °C (${t.cameras * t.ccdsPerCamera} chips in all, which is this page’s own sum).`, 'HEASARC, “telescope information” and “What is TESS?”'],
                ['The light it sees', `Red and near-infrared light, from ${t.bandNm.from} to ${t.bandNm.to} nanometres (a nanometre is a billionth of a metre), “centered on the traditional Cousins I-band”. NASA’s mission page says only “visible light”.`, 'HEASARC, “telescope information”; MIT; NASA’s mission page (15 December 2026)'],
                ['Sectors', `The sky is split into ${t.sectors} sectors, ${t.sectorsPerHemisphere} in each hemisphere, each ${t.fieldTotalDegrees.short}° × ${t.fieldTotalDegrees.long}°, and TESS stares at each for “at least 27 days”: two of its ${TESS_ORBIT_DAYS}-day orbits, which is ${SECTOR_DAYS} days (this page’s own sum). It looked at the southern sky in its first year and the northern in its second. Sectors overlap near the poles of the ecliptic, “for sensitivity to smaller and longer period planets”.`, 'NASA’s reference page; HEASARC; NASA Goddard overview (written before launch)'],
                ['The sky covered', `NASA’s 2018 release and HEASARC say about ${t.skyPercent} percent of the sky; NASA’s 2020 mosaics page says about ${t.skyPercent2020} percent. The pages differ and this page takes no side.`, 'HEASARC, “What is TESS?”; NASA, “TESS Northern and Southern Mosaics” (5 October 2020)'],
                ['How often it looks', `In its first two years it saved small “postage stamp” pictures of chosen stars every ${t.postageStampMinutes} minutes and full-frame pictures every ${t.fullFrameSeconds} seconds (MIT). Later missions added a ${t.fastSeconds}-second mode and full frames every 10 minutes or ${t.fullFrameSeconds} seconds (HEASARC).`, 'MIT, “mission overview”; HEASARC, “What is TESS?”'],
                ['Its stages', `A two-year prime mission to ${t.primaryMissionEnd}, a first extended mission to ${t.firstExtensionEnd}, and a second that added ${t.secondExtensionYears} years. NASA’s page of 15 December 2026 says it is “currently on extended mission”. HEASARC’s live page says it is in Sector ${t.currentSector.number} and that Sector ${t.currentSector.nextNumber} begins on ${t.currentSector.nextStart}. No page read gives the dates of a third extension.`, 'HEASARC (16 April 2020, and the live sector page); NASA’s mission page'],
                ['The data and the counts', `Its pictures are sent to Earth every ${TESS_ORBIT_DAYS} days, when TESS is at the closest point of its orbit, processed by ${t.dataCentre}, and kept at the ${t.archive} archive. As of ${COUNTS.nasa2025.date} NASA counted ${COUNTS.nasa2025.confirmed} confirmed planets and ${withCommas(COUNTS.nasa2025.candidates)} candidates; on ${COUNTS.archive2026.date} the NASA Exoplanet Archive said ${withCommas(COUNTS.archive2026.confirmed)} planets had been discovered with TESS data and counted ${withCommas(COUNTS.archive2026.candidates)} candidates waiting to be confirmed.`, 'HEASARC; NASA, “TESS Reveals Dazzling Night Sky” story (13 May 2026); NASA Exoplanet Archive news (8 October 2026)'],
              ]}
            />
            <SwipeHint />
            <p style={{ ...paragraph, marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From HEASARC’s TESS pages (© 2026), MIT’s TESS pages (undated), NASA’s reference page (7 March 2023), NASA Goddard’s overview (written before launch, undated), NASA’s mission page (15 December 2026) and the NASA Exoplanet Archive, read on 22 December 2026 through a tool that summarises pages. The pages differ in places: the launch date (18 or 20 April 2018), the strip (24° × 96° or 24° × 90°), and the share of the sky (85, about 75 or “over 85” percent); the two counts are 13 months apart and do not conflict. No page read gives why this orbit was chosen, or the spacecraft’s size and mass, so this page does not say. “A stretched-out orbit” is this page’s own wording. The size of the dips and what they tell us are left for later in the chapter.
            </p>
          </div>

          <p style={paragraph}>
            <strong>What a transit is.</strong> Hold a coin between a lamp and the wall and the wall gets a little dimmer, because the coin hides part of the lamp. A bigger coin hides more (this comparison is this page’s own). A planet in front of a star does the same to the star’s light. NASA’s “What’s a transit?” page says the dip tells us about the planet’s size and its orbit. As the planet goes round, the dip comes again and again, once for each trip round, so a telescope that watches the same star for long enough sees a row of dips with the same gap between them. This page does not say how big a dip is for any planet: that is Predictions 1 and 2.
          </p>

          <div data-testid="tess-how-it-works">
            <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
              <strong>How TESS works, step by step.</strong> Follow the numbers on the drawing, from the cameras to the data.
            </p>
            <ol style={{ margin: '0 0 0.75rem', paddingLeft: '1.5rem' }}>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Four cameras.</strong> They are identical, each with a {t.pupilCm} cm opening and {t.lenses} lenses. Each sees a patch {t.fieldPerCameraDegrees} degrees by {t.fieldPerCameraDegrees} degrees. They are set side by side so that together they watch one strip of sky, {t.fieldTotalDegrees.short} by {t.fieldTotalDegrees.long} degrees, and NASA calls that strip a sector.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The detectors.</strong> Behind each camera’s lenses is a detector made of {t.ccdsPerCamera} CCDs, the same kind of light-sensing chip as in a digital camera. They count the light of every star in the patch, in red and near-infrared light, from {t.bandNm.from} to {t.bandNm.to} nanometres, and are kept at a steady {t.ccdTemperatureC} °C.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The body and the downlink.</strong> The spacecraft’s body keeps the pictures until it can send them to Earth, which it does once every {TESS_ORBIT_DAYS} days, when it is at the closest point of its orbit (HEASARC).
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>The orbit (not drawn).</strong> TESS goes round Earth in a stretched-out orbit that takes {TESS_ORBIT_DAYS} days, from {t.perigeeEarthRadii} to {t.apogeeEarthRadii} Earth radii away, twice for every one time the Moon goes round.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>Staring at a sector (not drawn).</strong> TESS points at one sector for about {SECTOR_DAYS} days (two orbits, this page’s own sum; NASA says “at least 27 days”), taking pictures all the time. Then it turns to the next sector. In its first year it did the {t.sectorsPerHemisphere} sectors of the southern sky, and in its second the northern.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                <strong>From pictures to planets (not drawn).</strong> The pictures are processed at NASA Ames. A star that shows a dip worth a closer look becomes a TESS Object of Interest, a TOI. Most TOIs are candidates, not yet confirmed. To turn one into a confirmed planet, astronomers follow it up with other telescopes: NASA names photometry, spectroscopy, high-resolution imaging and precise radial-velocity measurements. Some candidates turn out not to be planets at all, and those are called false positives.
              </li>
            </ol>
            <p style={{ ...paragraph, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              From HEASARC’s “What is TESS?”, “telescope information” and “TESS reaches 1,000 confirmed exoplanets” (8 October 2026), MIT’s “TESS spacecraft”, and the NASA Exoplanet Archive’s TESS pages, read on 22 December 2026 through a tool that summarises pages. No page read says how many dips make a candidate, how long a dip lasts, or how precisely TESS measures a star’s brightness, so this page does not say. “A radial velocity” is a planet’s tug on its star’s speed, and is not worked out in this chapter.
            </p>
          </div>

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Some new words</strong> are in the “Words and formulas” box below: exoplanet, transit, light curve, depth, percent and parts per million, radius, sector, orbit period, TOI, candidate and false positive, CCD and log scale. The box also has this chapter’s one formula, which appears after you press Run because it would give away both predictions.
          </p>
          <TessChapterWordsBox afterRun={done} />

          <p style={paragraph}>
            <strong>Assumptions.</strong> The star is treated as a bright disc with the same brightness all over, and the planet as a dark disc that crosses its middle. Real stars are dimmer at their edges, and a real planet may cross nearer the edge: this page names that and does not model it. The planet’s orbit is assumed to be seen edge-on, so that a transit happens at all. The orbit is assumed to be a circle, so the dips repeat exactly. The length of a dip is not modelled. The dip itself is worked out by this page from NASA’s radii; the Exoplanet Archive and ESA word the rule, and no plain NASA page states it.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. The settings in Part 2, once it appears, change two drawings, and nothing else.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was checked as of December 2026. More pages, including ones that give the numbers this chapter asks you to guess, are listed after the run.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://science.nasa.gov/exoplanets/whats-a-transit">NASA: What’s a transit?</ExternalLink>: a planet crossing its star dims the light, and what that tells us (updated 8 November 2024).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/exoplanets/what-is-an-exoplanet/">NASA: What is an exoplanet?</ExternalLink>: the worlds that orbit other stars (18 May 2026).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/tess/">NASA: the TESS mission page</ExternalLink>: NASA’s home page for the mission (15 December 2026).
            </li>
            <li>
              <ExternalLink href="https://heasarc.gsfc.nasa.gov/docs/tess/what-is-tess.html">NASA’s TESS Science Support Center: What is TESS?</ExternalLink>: the mission’s goals, its cameras, the sectors and the orbit.
            </li>
            <li>
              <ExternalLink href="https://tess.mit.edu/">MIT: the TESS site</ExternalLink>: the team that leads the mission, with its science pages.
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You make two guesses, one about how much a Jupiter-size planet dims a Sun-size star and one about how much an Earth-size planet does, and press Run. The pictures then fill in with the real numbers. They are the same for everyone, and your guesses appear on them in white so that you can see how each compares.
          </p>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 1: how much does a Jupiter-size planet dim a Sun-size star?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              A planet as big as Jupiter crosses in front of a star as big as the Sun, as seen from far away. By what share does the star’s light drop while the planet crosses it? The Sun’s radius is {SUN_RADIUS_KM.toLocaleString('en-US')} km and Jupiter’s is {JUPITER_RADIUS_KM.toLocaleString('en-US')} km. You are not graded, and a guess is fine.
            </div>
            <div>
              {DEPTH_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setJupiterGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${jupiterGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 1: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {jupiterGuess !== null ? `Your prediction: ${lowerFirst(DEPTH_CHOICES.find((c) => c.id === jupiterGuess)!.label)}.` : 'Choose an option to continue'}
            </p>
          </div>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 2: how much does an Earth-size planet dim the same star?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Now a planet as big as Earth (radius {EARTH_RADIUS_KM.toLocaleString('en-US', { maximumFractionDigits: 0 })} km) crosses the same star. By what share does the star’s light drop? This is a separate guess from Prediction 1, so your two answers do not have to agree with each other.
            </div>
            <div>
              {DEPTH_CHOICES.map((choice) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setEarthGuess(choice.id)}
                  disabled={recorded}
                  className={`toggle-button${earthGuess === choice.id ? ' is-selected' : ''}`}
                  style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  aria-label={`Prediction 2: ${choice.label}`}
                >
                  {choice.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem', marginBottom: 0 }}>
              {earthGuess !== null ? `Your prediction: ${lowerFirst(DEPTH_CHOICES.find((c) => c.id === earthGuess)!.label)}.` : 'Choose an option to continue'}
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
              <PictureJupiterDip guessId={jupiterGuess} />
              {pictureJupiterDipCaption()}
              {stage >= 2 && (
                <>
                  <PictureEarthDip guessId={earthGuess} />
                  {pictureEarthDipCaption()}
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
                  <ExternalLink href="https://science.nasa.gov/exoplanets/how-we-find-and-characterize/">NASA: How we find and characterize exoplanets</ExternalLink>: how a dip in starlight reveals a planet, with the orbit worked from the period and the star’s mass (14 September 2026).
                </li>
                <li>
                  <ExternalLink href="https://exoplanetarchive.ipac.caltech.edu/docs/poet_calculations.html">NASA Exoplanet Archive: How predicted observables are calculated</ExternalLink>: the rule for the depth of a transit, in the archive’s words (a technical page, 2016).
                </li>
                <li>
                  <ExternalLink href="https://hackanexoplanet.esa.int/challenges-size/">ESA: Hack an Exoplanet, the size challenge</ExternalLink>: the same rule, with its equation, for learners.
                </li>
                <li>
                  <ExternalLink href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/jupiterfact.html">NASA: the Jupiter fact sheet</ExternalLink> and <ExternalLink href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html">the Earth fact sheet</ExternalLink>: the radii used here, with the Sun’s on <ExternalLink href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html">its own sheet</ExternalLink>.
                </li>
                <li>
                  <ExternalLink href="https://heasarc.gsfc.nasa.gov/docs/tess/sector.html">NASA’s TESS Science Support Center: TESS observations</ExternalLink>: the sectors, one by one, and the current one.
                </li>
                <li>
                  <ExternalLink href="https://arxiv.org/abs/1406.0151">Ricker and others (2015): The Transiting Exoplanet Survey Satellite</ExternalLink>: the TESS paper, on arXiv (a technical page for astronomers).
                </li>
              </ul>
              <TessChapterPartTwo trial={trial} onTrial={setTrial} />
              <TessChapterResults jupiterGuess={jupiterGuess} earthGuess={earthGuess} planetEarthRadii={Math.pow(10, trial.planetLog)} starSunRadii={Math.pow(10, trial.starLog)} periodDays={Math.pow(10, trial.periodLog)} />
              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
                <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
                <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor.
                </p>
                <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <li>
                    <strong>Three questions, one at a time.</strong> What you see in Pictures 1 and 2; how your own guesses (the white marks) compare with the real numbers; and one bigger question about what a dip does and does not tell us. Type a few words for each. Nothing is graded, and a short answer is fine.
                  </li>
                  <li>
                    <strong>No verdict until you have replied.</strong> The tutor will not say whether your guesses were close until you have answered all three, so you can think it through first.
                  </li>
                  <li>
                    <strong>Then the explanation.</strong> It marks your two guesses, then covers what a transit is, how deep the dip is, why a small planet is hard to find, the orbit and the sector, how a dip becomes a planet, the answer to the bigger question, and how sure the numbers are. A field guide follows it, with two things to try, two credited pictures from NASA, the story of the mission, what it found, and where it stands today.
                  </li>
                </ul>
                <TessChapterTutor jupiterGuess={jupiterGuess} earthGuess={earthGuess} onExplained={onTutorComplete} />
              </div>
              <p style={{ marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                <strong>Build note (temporary).</strong> Build step 7 of 8: the introduction, Part 1 with Pictures 1 and 2, Parts 2 to 4 and the field guide. The complete-flow check comes in the next step.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
