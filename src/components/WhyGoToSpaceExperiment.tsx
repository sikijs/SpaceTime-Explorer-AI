import { useEffect, useState, type ReactNode } from 'react'
import { guessesComplete, LAGRANGE_POINTS, LIGHT_BANDS, TELESCOPE_BANDS, TELESCOPE_INTRO_ROWS, telescopeMiddleWavelengthM, VERDICT_LABELS, VERDICT_LANES, type Guesses, type LightBandId, type TelescopeId, type Verdict } from '../physics/whyGoToSpace'
import { EvidenceHookBox } from './EvidenceHookBox'
import { ResultsTable } from './WideBinariesExperiment'
import { LAST_STAGE, PictureOne, PictureTwo, SLIDER_DEFAULT_LOG, SLIDER_LOG_MAX, SLIDER_LOG_MIN, bandRangeText, pictureOneCaption, pictureTwoCaption, readoutLines, telescopeLine, wavelengthText } from './WhyGoToSpacePictures'
import { WhyGoToSpaceResults } from './WhyGoToSpaceResults'
import { WhyGoToSpaceTutor } from './WhyGoToSpaceTutor'
import { WhyGoToSpaceWordsBox } from './WhyGoToSpaceWordsBox'

// Our Eyes in Space, Chapter 0: Why go to space? (docs/experiments/our-eyes-in-space/chapter-00-why-go-to-space.md).
// BUILD STEP 2 (2026-12-20): the introduction, the "Want to know more?" links, the "Words and formulas" box, Part 1 (seven guesses, Run, Start over, Picture 1 and its caption). Parts 2 (the wavelength
// slider), 3 (the results) and 4 (the tutor) are built in the next steps. All learner-facing wording is Claude's DRAFT of 2026-12-20, for the owner's approval (CLAUDE.md §28.1).
// Nothing here says which kinds of light the air lets through or blocks, because the prediction asks for exactly that (CLAUDE.md §12). The links that do say it are shown only after the run.
// Presentation only: the timer paces the display; no verdict depends on it (CLAUDE.md §11).

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const

// A wide table scrolls sideways inside its own box on a narrow screen, with nothing to show that it does; this line says so (added 2026-12-21 after the browser check).
function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}
const STAGE_MS = 1150

const CHOICE_LABELS: Record<Verdict, string> = {
  mostlyReaches: 'Mostly reaches the ground',
  partly: 'Partly',
  mostlyBlocked: 'Mostly blocked',
}

interface WhyGoToSpaceExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

export function WhyGoToSpaceExperiment({ onComplete, onTutorComplete }: WhyGoToSpaceExperimentProps) {
  const [guesses, setGuesses] = useState<Guesses>({})
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const [sliderLog, setSliderLog] = useState(SLIDER_DEFAULT_LOG)
  const [telescope, setTelescope] = useState<TelescopeId | null>(null)
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const complete = guessesComplete(guesses)
  const chosenCount = LIGHT_BANDS.filter((b) => guesses[b.id] !== undefined).length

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

  const choose = (id: LightBandId, verdict: Verdict) => setGuesses((previous) => ({ ...previous, [id]: verdict }))
  const run = () => {
    setStage(1)
    setStatus('running')
  }
  const startOver = () => {
    setGuesses({})
    setStatus('idle')
    setStage(0)
    setSliderLog(SLIDER_DEFAULT_LOG)
    setTelescope(null)
  }
  const chooseTelescope = (id: TelescopeId) => {
    setTelescope(id)
    setSliderLog(Math.log10(telescopeMiddleWavelengthM(id)))
  }
  const moveSlider = (log: number) => {
    setTelescope(null)
    setSliderLog(log)
  }
  const stageBand = stage >= 1 && stage <= LAST_STAGE ? LIGHT_BANDS[stage - 1] : null

  return (
    <div>
      <h2>Why Go to Space?</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox testId="why-go-to-space-hook" title="Why put a telescope above the sky?" source="NASA, “Why Have a Telescope in Space?” (science.nasa.gov).">
            <p style={{ ...paragraph, marginBottom: '0.75rem' }}>
              <em>The most famous telescope ever built was sent above the sky for a reason a bigger mirror cannot fix.</em>
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>The question.</strong> Telescopes on mountains are cheaper to build and easier to repair. Why did astronomers spend billions of dollars to put some of them in space?
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> You will guess which kinds of light reach the ground. Then you will run the experiment, which draws NASA’s picture of how the air treats each kind of light, and compare it with your guesses. Later parts of this page let you slide along
            the whole spectrum to check any kind of light for yourself.
          </p>

          <p style={paragraph} data-testid="toolbox-pointer">
            <strong>Where this group goes.</strong> The telescopes in the chapters that follow use many techniques, such as gravitational lensing, coronagraphs and splitting light into spectra. They are explained, with the telescopes that use each, in the last chapter of this group, “The Toolbox”.
          </p>

          <p style={paragraph}>
            <strong>Light comes in more kinds than we can see.</strong> Light travels as waves. The <strong>wavelength</strong> is the distance from the top of one wave to the top of the next. Your eyes can see only wavelengths from about 380 to 700 nanometres (a nanometre is a
            billionth of a metre): violet at the short end, red at the long end. Longer than red is <strong>infrared</strong> (you feel it as warmth), then <strong>microwaves</strong> (the kind a microwave oven uses) and <strong>radio waves</strong>. Shorter than violet is{' '}
            <strong>ultraviolet</strong> (the light that tans skin), then <strong>X-rays</strong> (the kind used to see bones) and <strong>gamma rays</strong>. The Sun and the stars send out all of them.
          </p>

          <p style={paragraph}>
            <strong>A layer can treat different colours differently.</strong> Tinted window glass lets sunlight in while blocking much of the heat and ultraviolet. A layer does not have to treat every kind of light the same way. Earth’s atmosphere, the layer of air around the planet,
            is a layer too.
          </p>

          <p style={paragraph}>
            <strong>Meet the eight space telescopes.</strong> The chapters after this one take eight space telescopes one at a time, and this page uses them as examples. They are listed in the order they were launched. The second column names the kinds of light each one looks at, mostly.
          </p>
          <ResultsTable
            minWidth={560}
            head={['Telescope', 'Looks mostly at', 'Where it is']}
            rows={TELESCOPE_INTRO_ROWS.map((row) => [TELESCOPE_BANDS.find((b) => b.id === row.id)!.name, row.looksAt, row.where])}
          />
          <SwipeHint />
          <p style={{ ...paragraph, marginTop: '0.75rem' }}>
            <strong>What is L2?</strong> L2 is a spot about 1.5 million kilometres from Earth, directly behind Earth as seen from the Sun. That is about four times as far as the Moon. There, the pull of the Sun and Earth together balances so that a spacecraft goes round the Sun in step
            with Earth, and stays the same distance behind us all year. A craft there never passes into Earth’s shadow, and the Sun, Earth and Moon all lie in the same direction, so one shield can block all three. It is not perfectly steady, so telescopes there use small thrusts to stay in
            place. Five of the eight telescopes are at L2.
          </p>
          <p style={paragraph}>
            L2 is one of five such spots, called <strong>Lagrange points</strong>. L1 lies between Earth and the Sun and is used for watching the Sun. Our telescopes use L2. Here are all five:
          </p>
          <ResultsTable
            minWidth={640}
            head={['Point', 'Where', 'Used for', 'Where this comes from']}
            rows={LAGRANGE_POINTS.map((p) => [p.id, p.where, p.usedFor, p.source])}
          />
          <SwipeHint />
          <p style={{ ...paragraph, fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            Read on 21 December 2026. Neither agency page explains step by step why the balance of pulls matches Earth’s year; both only say that it does. Webb goes round L2 and does not sit exactly on it.
          </p>

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Some new words</strong> are in the “Words and formulas” box below: L2, Lagrange point, wavelength, band, atmosphere, absorb, opacity (how much of the light a layer blocks), infrared, ultraviolet, X-ray, gamma ray, microwave, radio wave, spectrum, nanometre, micrometre and “the share that
            gets through”.
          </p>
          <WhyGoToSpaceWordsBox />

          <p style={paragraph}>
            <strong>Assumptions.</strong> One picture is used for the whole atmosphere, at sea level, on a clear day. NASA’s picture is an illustration and its numbers are approximate. Only the blocking of light by the air is shown, not blur or city lights.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. A control later on this page will change one drawing, and nothing else.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was checked as of December 2026. More pages, including ones that say what the air does to each kind of light, are listed after the run, because they would give
            away the answers to your predictions.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://science.nasa.gov/ems/02_anatomy/">NASA Science: Anatomy of an Electromagnetic Wave</ExternalLink>: what a wavelength is, and why different kinds of light are described by wavelength, by frequency or by energy.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/ems/09_visiblelight/">NASA Science: Visible Light</ExternalLink>: the part of the spectrum your eyes can see, from about 380 to 700 nanometres.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/webb/orbit/">NASA Science: Webb’s Orbit</ExternalLink>: why Webb sits at L2, with a sunshield, steady communication and no Earth shadow.
            </li>
            <li>
              <ExternalLink href="https://www.esa.int/Science_Exploration/Space_Science/Herschel/L2_the_second_Lagrangian_Point">ESA: L2, the second Lagrangian Point</ExternalLink>: where L2 is and why a telescope can stay there. An older page (2003); its facts have not changed.
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You make seven guesses, one for each kind of light, and press Run. Picture 1 then fills in, one kind of light at a time, with NASA’s picture of how the air treats it. It is the same for everyone. When each kind is drawn, your
            guess for it appears beside it in white, so you can see how the two compare.
          </p>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction: how much of each kind of light do you think gets through the air to the ground?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Think of a clear day at sea level. For each kind of light, choose whether most of it reaches the ground, only part of it does, or most of it is blocked. You are not graded, and a guess is fine.
            </div>
            {LIGHT_BANDS.map((band) => (
              <div key={band.id} style={{ marginBottom: '0.75rem' }}>
                <div style={{ fontWeight: 'bold', fontSize: '0.875rem', marginBottom: '0.25rem' }}>
                  {band.name} <span style={{ fontWeight: 'normal', color: 'var(--text-muted)' }}>({bandRangeText(band.id)})</span>
                </div>
                <div>
                  {VERDICT_LANES.map((verdict) => (
                    <button
                      key={verdict}
                      type="button"
                      onClick={() => choose(band.id, verdict)}
                      disabled={recorded}
                      className={`toggle-button${guesses[band.id] === verdict ? ' is-selected' : ''}`}
                      style={{ marginRight: '0.5rem', marginBottom: '0.25rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}
                      aria-label={`${band.name}: ${CHOICE_LABELS[verdict]}`}
                    >
                      {VERDICT_LABELS[verdict]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }}>
              {complete ? 'All seven guesses are chosen.' : `${chosenCount} of 7 chosen. Choose an option for each kind of light to continue.`}
            </p>
          </div>

          <button type="button" className="action-button" onClick={run} disabled={!complete || recorded} style={{ padding: '0.6rem 1.5rem' }}>
            Run
          </button>
          <button
            type="button"
            className="secondary-button"
            onClick={startOver}
            disabled={status === 'running' || (!recorded && chosenCount === 0)}
            style={{ marginLeft: '0.75rem', padding: '0.6rem 1.25rem' }}
          >
            Start over
          </button>
          {recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Your prediction is locked while you try other settings. To change it, press Start over.</p>}
          {!complete && !recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Make all seven guesses above to run the experiment.</p>}

          {/* The run's stage, named (CLAUDE.md §14): what the learner is looking at now. */}
          <p style={{ fontSize: '0.875rem', margin: '1.5rem 0 0.75rem', minHeight: '1.5rem' }}>
            {status === 'idle' && <span style={{ color: 'var(--text-muted)' }}>Picture 1 fills in, one kind of light at a time, after you press Run.</span>}
            {status !== 'idle' && (
              <span>
                <strong>{done ? 'Run complete.' : `Stage ${stage} of ${LAST_STAGE}: ${stageBand?.name}.`}</strong>{' '}
                {done ? 'Picture 1 is drawn. Your predictions are recorded and not marked here.' : `Picture 1 now shows ${stageBand?.name.toLowerCase()} light, with your guess for it beside it.`}
              </span>
            )}
          </p>

          {recorded && stage >= 1 && (
            <div>
              <PictureOne stage={stage} guesses={guesses} />
              {pictureOneCaption(stage)}
            </div>
          )}

          {done && (
            <>
              <p style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <strong>More to read, now that you have made your guesses.</strong> These pages say what the air does to light. Links open in a new tab.
              </p>
              <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
                <li>
                  <ExternalLink href="https://science.nasa.gov/mission/hubble/overview/why-have-a-telescope-in-space/">NASA Science: Why Have a Telescope in Space?</ExternalLink>: the reasons NASA gives for putting Hubble above the air.
                </li>
                <li>
                  <ExternalLink href="https://science.nasa.gov/earth/earth-observatory/remote-sensing">NASA Earth Observatory: Remote Sensing</ExternalLink>: absorption bands and “windows” in the atmosphere. Its section on them has the figure that this page’s picture is based on a version of.
                </li>
                <li>
                  <ExternalLink href="https://imagine.gsfc.nasa.gov/science/toolbox/emspectrum_observatories1.html">NASA Imagine the Universe: Observatories across the spectrum</ExternalLink>: which kinds of light each telescope can look at, and why some must fly. An older page (updated 2014).
                </li>
                <li>
                  <ExternalLink href="https://science.nasa.gov/ems/">NASA Science: The Electromagnetic Spectrum</ExternalLink>: the whole spectrum, kind by kind.
                </li>
                <li>
                  <ExternalLink href="https://chandra.harvard.edu/edu/chandra101.html">Chandra X-ray Center: Chandra 101</ExternalLink>: what X-rays are and why X-ray telescopes must be placed in space.
                </li>
                <li>
                  <ExternalLink href="https://chandra.harvard.edu/xray_astro/absorption.html">Chandra X-ray Center: Absorption of X-rays</ExternalLink>: how the air takes in X-rays (a short, plain page).
                </li>
              </ul>
              <p style={{ margin: '0 0 0.75rem', fontSize: '0.875rem' }}>
                We found no plain official page that says why the air absorbs infrared light (which gases do it), so this page does not claim it. (Searched on 20 December 2026. NASA’s Earth Observatory page names water vapour, carbon dioxide and ozone as causes of absorption in general, but does not
                tie each gas to each kind of light.)
              </p>
            </>
          )}

          {done && (
            <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }}>
              <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>What we are about to do.</strong> Picture 1 gave one verdict for each of seven kinds of light. Here you can look at any single wavelength, from a tenth of a nanometre to a kilometre. You choose a wavelength with the slider, or press a telescope’s button to jump to the
                wavelengths that telescope looks at. Picture 2 then shows, for that wavelength:
              </p>
              <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <li>
                  <strong>How much of the light the air blocks</strong> on the way to the ground, from NASA’s picture of the air.
                </li>
                <li>
                  <strong>The same wavelength above the atmosphere</strong>, where nothing is in the way.
                </li>
              </ul>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>Your guesses do not change the drawing or any table, but this setting does.</strong> The real picture does not change; only the pink marker moves. The slider and the buttons give your own trial values: they show NASA’s picture at the wavelength you choose, and they do not say
                what the air is like on any particular day.
              </p>
              <div style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                <label htmlFor="why-go-to-space-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                  Choose a wavelength: {wavelengthText(Math.pow(10, sliderLog))}
                </label>
                <input
                  id="why-go-to-space-slider"
                  type="range"
                  min={SLIDER_LOG_MIN}
                  max={SLIDER_LOG_MAX}
                  step={0.01}
                  value={sliderLog}
                  onChange={(event) => moveSlider(Number(event.target.value))}
                  aria-label="Wavelength, from a tenth of a nanometre to a kilometre, on a log scale"
                  style={{ width: '100%', maxWidth: '640px' }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', maxWidth: '640px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  <span>0.1 nm (shorter)</span>
                  <span>1 km (longer)</span>
                </div>
              </div>
              <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Or jump to what a telescope looks at:</div>
              <div style={{ marginBottom: '1rem' }}>
                {TELESCOPE_BANDS.map((tele) => (
                  <button
                    key={tele.id}
                    type="button"
                    onClick={() => chooseTelescope(tele.id)}
                    className={`toggle-button${telescope === tele.id ? ' is-selected' : ''}`}
                    style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  >
                    {tele.name}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: '0.875rem', margin: '0 0 0.75rem' }} data-testid="why-go-to-space-readout">
                <strong>
                  {wavelengthText(Math.pow(10, sliderLog))}: {readoutLines(sliderLog).band}.
                </strong>{' '}
                At the ground, {readoutLines(sliderLog).blocked} of the light is blocked. {readoutLines(sliderLog).verdict} Above the atmosphere, none is blocked.
                {telescope !== null && <> {telescopeLine(telescope)}</>}
              </p>
              <PictureTwo log={sliderLog} telescope={telescope} />
              {pictureTwoCaption()}
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0 }}>
                These are trial values. The slider shows NASA’s picture at the wavelength you choose. It does not say what the air is like on any particular day.
              </p>
            </div>
          )}

          {done && <WhyGoToSpaceResults guesses={guesses} />}

          {done && (
            <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
              <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor.
              </p>
              <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <li>
                  <strong>Three questions, one at a time.</strong> What you see in Pictures 1 and 2; how your own guesses (the white rings) compare with the real results; and one bigger question about a bigger telescope. Type a few words for each. Nothing is graded, and a short answer is fine.
                </li>
                <li>
                  <strong>No verdict until you have replied.</strong> The tutor will not say which of your guesses were close until you have answered all three, so you can think it through first.
                </li>
                <li>
                  <strong>Then the explanation.</strong> It marks your seven guesses, says what takes light in as it passes down through the air, answers the bigger question, says what that means for each telescope in Table 2, and how sure the numbers are. A field guide follows it, with the spectrum from end to end, what the ground can still do, where the eight telescopes look, and the facts of each.
                </li>
              </ul>
              <WhyGoToSpaceTutor guesses={guesses} onExplained={onTutorComplete} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
