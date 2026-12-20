import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { MuonLifetimeCloudChamberFigure, MuonLifetimeMountWashingtonFigure } from './MuonLifetimeImages'
import { MuonLifetimeResults } from './MuonLifetimeResults'
import { MuonLifetimeWordsBox } from './MuonLifetimeWordsBox'
import { MuonLifetimeTutor } from './MuonLifetimeTutor'
import { PictureOne, PictureThree, PictureTwo, TrialDrawing, pictureOneCaption, pictureThreeCaption, pictureTwoCaption, trialCaption } from './MuonLifetimePictures'
import {
  LIFETIME_ANSWER_CHOICES,
  MOUNT_BETA,
  HEIGHT_CHOICES,
  MOUNT_HEIGHT_M,
  PRESET_HEIGHT_ID,
  PRESET_SPEED_ID,
  REST_LIFETIME_US,
  SHARE_ANSWER_CHOICES,
  SPEED_CHOICES,
  heightInLightDistances,
  lightDistanceInOneLifetimeM,
  ringBeta,
  shareAfterLifetimes,
  trialTrip,
} from '../physics/muonLifetime'
import { EvidenceHookBox } from './EvidenceHookBox'

// Evidence and Imagination, Experiment 4 (docs/experiments/evidence-and-imagination/04-do-fast-muons-live-longer.md).
// The title, the status line, the introduction, the "Want to know more?" links, the two predictions, the run with Pictures 1 to 3, the "Now try it yourself" part with its two controls and Drawing A,
// the results (`MuonLifetimeResults.tsx`) and the tutor as Part 4 (`MuonLifetimeTutor.tsx`). Wording approved by the owner on 2026-10-31; the Gravity 7 pass of 2026-12-05 is recorded in
// docs/audit/evidence-and-imagination/04-draft-wording.md. Nothing here says whether a moving muon lasts longer or shorter than a muon at rest, gives the factor by which a moving clock is slowed,
// or gives either test's result, because the two predictions and the results ask for them (CLAUDE.md §12). The papers are listed only after the run.
// Every number comes from the physics module (CLAUDE.md §9).
// Re-audit (Step 7d, 2026-12-13, run end to end at the owner's instruction and left uncommitted; docs/audit/evidence-and-imagination/04-reaudit-draft-wording.md): an opening hook, 'as of December 2026',
// the 15 km credited to the Particle Data Group's cosmic-ray review, the links re-checked and the rule 3(c) note re-dated.

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const list = { margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' } as const

const STAGE_MS = 2600
const LAST_STAGE = 5
const STAGE_NAMES = ['', 'The decay clock at rest', 'The fall, with the lifetime unchanged', 'The count at the two stations', 'The ring', 'The same fall in a muon’s own view']
const STAGE_LINES = [
  '',
  'Picture 1, panel A, shows how the share of muons still alive falls as time passes, for muons at rest.',
  'Panel B shows the fall from the top of Mount Washington, and the share left at sea level if every muon lasted only its rest lifetime. Your first guess is drawn on it.',
  'The measured count from 1962 and a second calculation are added to the same ruler, so that you can see all three marks and your guess together.',
  'Picture 2 shows the average lifetime of muons at rest, and of muons going round the storage ring at CERN, by calculation and by measurement. Your second guess is drawn on it.',
  'Picture 3 describes the same mountain fall twice: as the ground describes it, and as a muon with its own ruler and clock would describe it. The sources are listed with the results.',
]

interface MuonLifetimeExperimentProps {
  onComplete?: () => void
  onTutorComplete?: () => void
}

export function MuonLifetimeExperiment({ onComplete, onTutorComplete }: MuonLifetimeExperimentProps) {
  const [shareGuess, setShareGuess] = useState<string | null>(null)
  const [lifetimeGuess, setLifetimeGuess] = useState<string | null>(null)
  const oneLifetime = shareAfterLifetimes(1) * 100
  const twoLifetimes = shareAfterLifetimes(2) * 100
  const threeLifetimes = shareAfterLifetimes(3) * 100
  const lightMetres = lightDistanceInOneLifetimeM()
  const [speedId, setSpeedId] = useState<string>(PRESET_SPEED_ID)
  const [heightId, setHeightId] = useState<string>(PRESET_HEIGHT_ID)
  const trialSpeed = SPEED_CHOICES.find((c) => c.id === speedId) ?? SPEED_CHOICES[0]
  const trialHeight = HEIGHT_CHOICES.find((c) => c.id === heightId) ?? HEIGHT_CHOICES[0]
  const trial = trialTrip(trialSpeed.beta, trialHeight.heightM)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const bothPredicted = shareGuess !== null && lifetimeGuess !== null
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
    setLifetimeGuess(null)
    setSpeedId(PRESET_SPEED_ID)
    setHeightId(PRESET_HEIGHT_ID)
    setStatus('idle')
    setStage(0)
  }
  // Start over is always visible (owner's rule of 2026-11-07); it is greyed out until there is something to clear and while a run plays.
  const somethingToClear = shareGuess !== null || lifetimeGuess !== null || recorded
  const questions = [
    {
      title: 'Prediction 1: how many muons are still alive at sea level?',
      text: (
        <>
          Muons move straight down at {MOUNT_BETA} c ({(MOUNT_BETA * 100).toFixed(1)} percent of the speed of light) relative to the ground. They pass the top of Mount Washington, which is {MOUNT_HEIGHT_M.toLocaleString('en-US')} metres above sea level, and
          fall to a detector at sea level. At rest, a muon lasts {REST_LIFETIME_US.toFixed(1)} millionths of a second on average. Out of every 100 muons that pass the mountain top, about how many are still alive when they reach sea level?
        </>
      ),
      choices: SHARE_ANSWER_CHOICES.map((c) => ({ value: c.id as string, label: c.label })),
      value: shareGuess,
      set: setShareGuess,
    },
    {
      title: 'Prediction 2: how long do muons in the ring last?',
      text: (
        <>
          At CERN, muons were stored in a ring, held on a circular track by magnets. They went round at {ringBeta().toFixed(5)} c, which is {(ringBeta() * 100).toFixed(2)} percent of the speed of light, relative to the laboratory. At rest they last{' '}
          {REST_LIFETIME_US.toFixed(1)} millionths of a second on average. On average, how long did the muons in the ring last, as the laboratory’s clocks measured it? This is a separate guess from Prediction 1, so your two answers do not have to agree with each
          other.
        </>
      ),
      choices: LIFETIME_ANSWER_CHOICES.map((c) => ({ value: c.id as string, label: c.label })),
      value: lifetimeGuess,
      set: setLifetimeGuess,
    },
  ]
  return (
    <div>
      <h2>Experiment 4 — How Long Does a Muon Live?</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <p style={{ marginTop: 0, marginBottom: '1.5rem', fontSize: '0.875rem' }}>
          <strong>
            Status as of December 2026: Settled. “Settled” means that it has been tested by real measurements and scientists no longer doubt it. The two tests used on this page are old ones, from 1962 and 1977. Nothing here is a new result. The page
            shows how the idea has been tested, not a discovery.
          </strong>
        </p>

        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox testId="muon-hook" title="A stopwatch inside a particle" source="the Particle Data Group&rsquo;s listing of the muon&rsquo;s mean life at rest (2.197 millionths of a second) and HyperPhysics&rsquo; note that most muons are made at about 15,000 metres. The distance light travels in that time is our own arithmetic.">
            <p style={paragraph}>
              <strong>A stopwatch that nobody can see.</strong> Every muon carries one. A muon is made in a collision high in the air, typically about 15 kilometres up, and about two millionths of a second later, on average, it falls apart. In that time even light
              travels only about {lightMetres.toFixed(0)} metres, less than half a mile.
            </p>
            <p style={{ ...paragraph, marginBottom: 0 }}>
              So here is a puzzle that real experiments have tested. A muon made 15 kilometres up has to cover more than twenty times that distance. By the everyday way of counting, almost none should get far. How many are still alive when they reach the ground? And
              what happens to a muon’s stopwatch when the muon moves very fast? Before the page tells you what was found, you will make a guess of your own.
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>The question.</strong> Some particles do not last. They fall apart after a short time, and the time is always about the same for every particle of that kind. That makes the falling apart useful: it can be used as a clock. This
            experiment is about one such particle, the muon. A muon at rest lasts, on average, only about {REST_LIFETIME_US.toFixed(1)} millionths of a second. The question is how long a muon really lasts when it is moving, and what has actually been measured.
          </p>

          <MuonLifetimeMountWashingtonFigure />

          <p style={paragraph}>
            <strong>How a muon is made.</strong> Space is full of fast particles, called cosmic rays, that come from far away. When one hits the air, it smashes into an air molecule, a bit like a fast snooker ball scattering a tight rack of balls. Many new particles fly out.
            Some of these are unstable and fall apart almost at once, and when they do, a muon is one of the things they turn into. This can happen anywhere in the air. But a cosmic ray usually hits something soon after it reaches the top of the air, so most muons are made
            high up, and 15 km is a typical height. The muons then travel on downwards.
          </p>

          <MuonLifetimeCloudChamberFigure />

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Why muons look like a puzzle.</strong> Here are the numbers, in steps.
          </p>
          <ol style={list}>
            <li>
              <strong>How far can a muon go before it falls apart?</strong> Nothing travels faster than light, which moves about 300,000 km every second. A muon lasts about {REST_LIFETIME_US.toFixed(1)} millionths of a second (0.0000022 s). Distance = speed × time, so
              300,000 km/s × 0.0000022 s = about {(lightMetres / 1000).toFixed(2)} km, or {lightMetres.toFixed(0)} metres. Even at nearly the speed of light, a muon could go only about this far. That is roughly 7 football pitches laid end to end.
            </li>
            <li>
              <strong>How far did the muons actually travel?</strong> Cosmic rays make muons high in the air. A typical height is about 15 km, which is about as high as a jet airliner flies, or a little higher. That is far more than {(lightMetres / 1000).toFixed(2)} km:
              it is about {heightInLightDistances(15000).toFixed(0)} times as far. Muons are in fact made over a range of heights, so 15 km is a typical figure (the Particle Data Group’s cosmic-ray review, in its October 2021 edition, says most muons are made “typically” 15 km up, and HyperPhysics says the same; it is not a measurement made on this page). The puzzle does not depend on it: even for muons
              made as low as 5 km, that is still about {heightInLightDistances(5000).toFixed(1)} times as far.
            </li>
            <li>
              <strong>Why that is a puzzle.</strong> Imagine a candle that burns for 10 minutes. Someone carries it along a road that takes 4 hours to walk. You would expect it to be out long before the end of the road. Muons are like that candle: by the
              {' '}{lightMetres.toFixed(0)} metre mark you would expect most of them to have fallen apart. So how many are still alive when they get down? That is what you will be asked to predict. “Average” matters here. A few muons live longer than average, but lasting{' '}
              {heightInLightDistances(15000).toFixed(0)} times the average is extremely rare.
            </li>
            <li>
              <strong>A second test, in a laboratory.</strong> Scientists have also tested muons in a laboratory, without waiting for them to fall from the sky. In 1977, at CERN (the European particle-physics laboratory near Geneva), they used magnets to steer muons round and round a circular track called a
              <em> storage ring</em>, so that the muons could be timed for as long as they lasted. The muons went round at {(ringBeta() * 100).toFixed(2)} percent of the speed of light. It asks the same question as the muons from the sky: how long does a
              moving muon last?
            </li>
          </ol>

          <p style={paragraph}>
            <strong>An everyday picture.</strong> Imagine a crowd of people who each flip a coin every second and leave the game the first time it comes up heads. Nobody can say when one particular person will leave, but the crowd shrinks in a regular
            way: in any stretch of time, the same fraction of the people who are still there leave. A muon’s falling apart works like this. Each muon has the same chance of falling apart in each moment, whatever has happened to it before. That regular
            shrinking is what makes the falling apart a clock.
          </p>

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Words you will need.</strong>
          </p>
          <ul style={list}>
            <li>
              <strong>Muon:</strong> a tiny particle, a heavy cousin of the electron. Fermilab, the American particle-physics laboratory, describes muons as heavy cousins of the electron that live for only about two millionths of a second before
              they decay.
            </li>
            <li>
              <strong>Cosmic ray:</strong> a fast particle or atomic nucleus that comes from space and hits the air. “How a muon is made”, above, says what happens next.
            </li>
            <li>
              <strong>Decay:</strong> a particle falling apart into other, lighter particles. A muon decays into an electron and other particles.
            </li>
            <li>
              <strong>Microsecond (µs):</strong> one millionth of a second. So a muon lasts about 2.2 µs, which is 2.2 millionths of a second.
            </li>
            <li>
              <strong>Average lifetime:</strong> the average time a muon lasts before it decays. For a muon at rest it is {REST_LIFETIME_US.toFixed(3)} µs (a value measured very precisely, to about one part in a million). It is not the time at which
              half of them are gone: half are gone sooner than that.
            </li>
            <li>
              <strong>Share still alive:</strong> out of every 100 muons that start together, how many have not yet decayed. After one average lifetime, about {oneLifetime.toFixed(1)} of every 100 are left. In each following lifetime, the number left is
              multiplied by the same {(oneLifetime / 100).toFixed(3)} again. Worked out: 100 × {(oneLifetime / 100).toFixed(3)} = {oneLifetime.toFixed(1)}; then {oneLifetime.toFixed(1)} × {(oneLifetime / 100).toFixed(3)} ={' '}
              {twoLifetimes.toFixed(1)}; then {twoLifetimes.toFixed(1)} × {(oneLifetime / 100).toFixed(3)} = {threeLifetimes.toFixed(1)}. So after two lifetimes about {twoLifetimes.toFixed(0)} of every 100 are left, and after three about{' '}
              {threeLifetimes.toFixed(0)}.
            </li>
            <li>
              <strong>Relative to the lab, and reference frame:</strong> a speed or a time is always measured by someone. “Relative to the lab” means measured by someone at rest in the laboratory, or on the ground. A <strong>reference frame</strong> is
              that observer’s point of view, with the rulers and clocks the observer carries (Experiment 2 of the first chapter). A muon moving down through the air has a frame of its own too, the one that moves along with it.
            </li>
            <li>
              <strong>c:</strong> the speed of light in empty space, about 300,000 kilometres per second. “0.5 c” means half of that.
            </li>
          </ul>

          <p style={{ ...paragraph, fontSize: '0.875rem' }}>
            <strong>Some new words</strong> are explained in the list above and in the “Words and formulas” box below: half-life, background, give-or-take and storage ring. More words, and the formulas that would give away your predictions, appear in the box after the run.
          </p>

          <p style={paragraph}>
            <strong>A puzzle in the numbers.</strong> Light is the fastest thing there is. In one average muon lifetime, even light goes only about {(lightMetres / 1000).toFixed(2)} kilometres, less than a mile. A muon can go no faster than light. Yet muons are
            made around 15 kilometres up. This page asks how many of them are still alive when they get down, and checks the answer against two real experiments.
          </p>

          <p style={paragraph}>
            <strong>Where the question comes from.</strong> The first chapter of this site looked at how a moving clock and a moving ruler behave, and it was careful to say whose clock and whose ruler. A decaying particle is a clock that nature supplies,
            and muons made by cosmic rays have been used to test those ideas. The two tests on this page are an experiment on a mountain in New Hampshire in the 1960s that counted muons high up and at sea level, and an experiment at
            CERN, the European particle-physics laboratory, in 1977. Neither is a new result. They are here so that you can set your own expectation beside what was measured. This page does not give the results until you have made your predictions.
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> Make two predictions: one about muons that fall from a mountain top to sea level, and one about muons in a ring at CERN (the ring is explained when you get to it). Then run the experiment in five stages: the
            decay clock at rest; the everyday expectation for the fall; the real count at the two stations; the ring; and the same fall as the muon itself would describe it. Then read the results and talk them through with the tutor. Under “Now
            try it yourself” you can change two settings: the muon’s speed and the height it starts from.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. Only the two controls under “Now try it yourself” change a drawing, and only Drawing A.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Assumptions.</strong> The page uses a simple model: a muon falls straight down at one steady speed, from one chosen height, and loses no energy on the way. A muon’s decay is the same chance in each moment. Real muons are made over a range
            of heights and speeds and slow down as they fall, and the real experiments dealt with such details more carefully, so the page’s numbers show the idea, not the papers’ full analysis. Each time or length is measured by the observer named, with that
            observer’s own clock or ruler. The muon’s own point of view is imagined for the question, because no one can ride along with a muon.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages are listed here. Links open in a new tab. This page was written as of December 2026 and its links were opened and read between 31 October and 13 December 2026. The papers behind the tests, and the pages that say
            how cosmic rays make muons and what muons do on the way down, are listed after the run, because they give away the answers to the predictions.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://www.fnal.gov/pub/science/particle-physics/experiments/muons.html">Fermilab: Muons</ExternalLink>: a short, plain account of what muons are and why physicists use them. It says muons are “heavy, ephemeral cousins of the electron, living for two millionths of a second before decaying”. (Fermilab’s site shows a check page to automated tools; it opens in an ordinary browser.)
            </li>
            <li>
              <ExternalLink href="https://auger.org/index.php/outreach/cosmic-rays/cosmic-ray-mystery">Pierre Auger Observatory: The Mystery of High-Energy Cosmic Rays</ExternalLink>: what cosmic rays are, where they may come from, and what an “air shower” is: one fast particle hits an air molecule high up and the pieces fly out and hit more air molecules.
            </li>
            <li>
              <ExternalLink href="https://abc.lbl.gov/wallchart/chapters/03/0.html">Berkeley Lab: Radioactivity (Nuclear Science Wall Chart)</ExternalLink>: why a crowd of unstable particles shrinks in a regular way, and how the half-life and the average lifetime are related (half-life = 0.693 × average lifetime). The page is dated 2000.
            </li>
          </ul>
          <p style={{ marginTop: 0, marginBottom: '0.5rem', fontSize: '0.875rem' }}>
            <strong>Searched again on 13 December 2026.</strong> No plain page from NASA, ESA, CERN, Fermilab or another official source was found that explains a decaying particle as a clock, or that explains a storage ring. Where a page was found but would give away an answer, it is held back until
            after the run. The introduction explains the decaying clock and the storage ring in its own words. (A few pages turned up and were not linked: NASA’s “Stargaze”, an archival page from 2008 with one sentence on muons; a Brookhaven technical note; and a Fermilab high-school laboratory write-up. None was read in full.)
          </p>
          <MuonLifetimeWordsBox afterRun={done} />
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> This part is the experiment itself. You make your two predictions and then run the experiment. The pictures that the run will draw show fixed things: numbers calculated here, set beside what was
            measured in the two real tests. They are the same for everyone. When they are drawn, your guesses appear on them in white, so you can see how each guess compares. The real pictures stay the same whatever you guess.
          </p>

          {questions.map((question) => (
            <div key={question.title} style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>{question.title}</label>
              <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>{question.text} You are not graded, and a guess is fine.</div>
              <div>
                {question.choices.map((choice) => (
                  <button
                    key={choice.value}
                    type="button"
                    onClick={() => question.set(choice.value)}
                    disabled={recorded}
                    className={`toggle-button${question.value === choice.value ? ' is-selected' : ''}`}
                    style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                  >
                    {choice.label}
                  </button>
                ))}
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }}>
                {question.value !== null ? `Your prediction: ${question.choices.find((c) => c.value === question.value)?.label}.` : 'Choose an option to continue'}
              </p>
            </div>
          ))}

          <button type="button" className="action-button" onClick={run} disabled={!bothPredicted || recorded} style={{ padding: '0.6rem 1.5rem' }}>
            Run
          </button>
          <button type="button" className="secondary-button" onClick={startOver} disabled={!somethingToClear || status === 'running'} style={{ marginLeft: '0.75rem', padding: '0.6rem 1.25rem' }}>
            Start over
          </button>
          {recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Your prediction is locked while you try other settings. To change it, press Start over.</p>}
          {!bothPredicted && !recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Answer both predictions above to run the experiment.</p>}
          {/* The run's stage, named (CLAUDE.md §14): what the learner is looking at now. */}
          <p style={{ fontSize: '0.875rem', margin: '1.5rem 0 0.75rem', minHeight: '1.5rem' }}>
            {status === 'idle' && <span style={{ color: 'var(--text-muted)' }}>The pictures fill in, one stage at a time, after you press Run.</span>}
            {status !== 'idle' && (
              <span>
                <strong>{done ? 'Run complete.' : `Stage ${stage} of ${LAST_STAGE}: ${STAGE_NAMES[stage]}.`}</strong> {done ? 'Pictures 1 to 3 are drawn. Your predictions are recorded and not marked here.' : STAGE_LINES[stage]}
              </span>
            )}
          </p>

          {recorded && stage >= 1 && (
            <div>
              <PictureOne stage={stage} shareGuessId={shareGuess} />
              {pictureOneCaption(stage)}
              {stage >= 4 && (
                <>
                  <PictureTwo lifetimeGuessId={lifetimeGuess} />
                  {pictureTwoCaption()}
                </>
              )}
              {stage >= 5 && (
                <>
                  <PictureThree />
                  {pictureThreeCaption()}
                </>
              )}
            </div>
          )}
          {done && (
            <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #be185d' }}>
              <h3 style={{ margin: '0 0 0.5rem', color: '#be185d' }}>Part 2: Now try it yourself</h3>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>What we are about to do.</strong> In the pictures above, the muons fell {MOUNT_HEIGHT_M.toLocaleString('en-US')} metres at {MOUNT_BETA} c. Here you can try other numbers. You choose two things:
              </p>
              <ol style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <li>
                  <strong>The muon’s speed</strong>, relative to the ground, as a fraction of c.
                </li>
                <li>
                  <strong>The height it starts from</strong>, above the detector. Muons can be made at any height, because cosmic rays can hit the air anywhere on the way down. Most are made high up, and 15 km is a typical height. Real muons start from a whole range of heights. Here you pick one height at a time, to see how the answer changes with the length of the fall.
                </li>
              </ol>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>One drawing then shows, for your choices:</p>
              <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <li>
                  <strong>How many muons are still alive</strong> at the end of the fall, out of every 100, calculated two ways, as two bars on one ruler.
                </li>
                <li>
                  <strong>The trip time</strong> and how many average lifetimes it is.
                </li>
                <li>
                  <strong>The same fall as a muon would describe it</strong>: its road and its trip time.
                </li>
              </ul>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                The real pictures above do not change, and your two guesses do not change this drawing. Only the two settings below do.
              </p>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>These are your own trial values, not new measurements.</strong> For example, if you choose {trialSpeed.label} and {trialHeight.label}, the drawing works out what the same simple model gives for that fall. The muon is imagined for the question. This does not say what real muons did.
              </p>
              {(
                [
                  { title: 'How fast does the muon move, relative to the ground?', choices: SPEED_CHOICES.map((c) => ({ value: c.id as string, label: c.label })), value: speedId, set: setSpeedId },
                  { title: 'How high above the detector does it start?', choices: HEIGHT_CHOICES.map((c) => ({ value: c.id as string, label: c.label })), value: heightId, set: setHeightId },
                ] as const
              ).map((control) => (
                <div key={control.title} style={{ marginTop: '1rem', marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>{control.title}</label>
                  <div>
                    {control.choices.map((choice) => (
                      <button
                        key={choice.value}
                        type="button"
                        onClick={() => (control.set as (v: string) => void)(choice.value)}
                        className={`toggle-button${control.value === choice.value ? ' is-selected' : ''}`}
                        style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                      >
                        {choice.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <TrialDrawing trial={trial} />
              {trialCaption(trial)}
            </div>
          )}
          {done && <MuonLifetimeResults shareGuess={shareGuess} lifetimeGuess={lifetimeGuess} />}

          {done && shareGuess !== null && lifetimeGuess !== null && (
            <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
              <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
              <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor. It will ask what you noticed, ask you to set your guesses beside the real results, and ask one more question. Then it explains what the numbers show, and tells you how your two guesses compare.
              </p>
              <MuonLifetimeTutor shareGuess={shareGuess} lifetimeGuess={lifetimeGuess} onExplained={onTutorComplete} />
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
