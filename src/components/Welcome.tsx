import { TwoTheoriesGuide } from './TwoTheoriesGuide'
import { caseFileStartsFor, journeyTotals, journeysFor } from '../welcomeJourneys'
import type { CaseFileId } from '../welcomeJourneys'
// The 1383 x 778 image with the black corner blocks at its left and right edges cropped away (100 px off the left, 99 px off the right; the original file is
// kept beside it as invisible-universe.avif). The page crops the top and bottom a little more, in CSS, to give the banner a wider shape.
import welcomeBanner from '../assets/invisible-universe-cropped.webp'

// The Welcome page, to draw the learner in. Wording approved by the owner on 2026-12-08 ("all defaults"): docs/audit/welcome-page-draft-wording.md, Revision 3
// (it replaces Revision 2's GPS prologue and its twin case file). The prologue is built on the banner and on NASA's own pages for Roman's first images (science.nasa.gov,
// read 2026-12-08): about 7,500 light-years away; 9 hours against "over a month"; "most of which had never been observed in high resolution before"; the quotation
// "Even as you read this sentence, stars in Carina are dying" (under 15 words, NASA); and the Roman scientist's remark that studying stellar evolution gives clues to how
// black holes form. The three case files: the star M31-2014-DS1 (the Cosmic Horizons summary: brightened a little in infrared from 2014, faded in visible light, no bright
// supernova, the discovery team's black hole against two 2026 papers' merger); the two expansion-rate measurements that disagree (the Cosmic Horizons overview); and the
// quasar J0529-4351 (ESO eso2402, 19 February 2024; Wolf et al., Nature Astronomy 2024: "over 500 trillion times more luminous than the Sun", "eats just over a Sun per day",
// from src/physics/quasarBrightness.ts). Each case ends on a question and states no result (CLAUDE.md §12). Our own wording, not from a page: "the light left about 7,500
// years ago" and "its light takes about 7,500 years to reach us" (our arithmetic from NASA's distance of about 7,500 light-years), "Have we ever seen one begin?", "in silence", "tens of thousands of galaxies like ours" (500 trillion divided by the Milky
// Way's 2 to 3 x 10^10 Suns, tested), "name your suspect". The journey cards' counts, first experiments and teasers, and the case-file buttons' targets (each found by its
// exact title), come from src/welcomeJourneys.ts, so the interface counts and looks up nothing itself (§9).

interface WelcomeChapter {
  title: string
  group: string
}

interface WelcomeProps {
  chapters: WelcomeChapter[]
  // The sidebar's order of the groups.
  groupOrder: string[]
  onSelectChapter: (index: number) => void
}

const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const

const CASE_FILE_TEXT: Record<CaseFileId, { title: string; story: string; question: string }> = {
  star: {
    title: 'The star that vanished.',
    story:
      'In 2014, a star in the Andromeda galaxy brightened a little in infrared light. Then it faded from sight, and no great explosion followed. The team that found it thinks its core collapsed into a black hole, in silence. Two other papers read the same clues as two stars that merged.',
    question: 'Who is right?',
  },
  expansion: {
    title: 'Two rulers, two answers.',
    story: 'In recent years, two careful ways of measuring how fast the universe is expanding have given answers that do not match.',
    question: 'Is one of them wrong, or is something missing from our picture of the universe?',
  },
  quasar: {
    title: 'The monster that eats a Sun a day.',
    story:
      'In 2024, astronomers at ESO announced a quasar called J0529-4351. It shines over 500 trillion times brighter than the Sun, as bright as tens of thousands of galaxies like ours, and the team says it eats just over one Sun\u2019s worth of gas every day.',
    question: 'What could shine like that?',
  },
}

export function Welcome({ chapters, groupOrder, onSelectChapter }: WelcomeProps) {
  const journeys = journeysFor(chapters, groupOrder)
  const totals = journeyTotals(journeys)
  const caseStarts = caseFileStartsFor(chapters)

  return (
    <div style={{ padding: '2rem', maxWidth: '720px', margin: '0 auto' }}>
      <div className="welcome-banner-wrap">
        <h2>Welcome</h2>

        <img
          src={welcomeBanner}
          alt="NASA's Roman Space Telescope image of part of the Carina Nebula Complex: glowing clouds of blue, orange and red gas around a bright, pale-blue hollow, scattered with thousands of stars"
          className="welcome-banner"
          style={{ width: '100%', aspectRatio: '2 / 1', objectFit: 'cover', display: 'block', marginTop: '1.5rem' }}
        />
        {/* Credit as printed on NASA's asset page (read 2026-12-08): science.nasa.gov/asset/roman/carina-nebula-complex/, release date 7 December 2026. */}
        <p style={{ marginTop: '0.5rem', marginBottom: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          NASA&rsquo;s Nancy Grace Roman Space Telescope: part of the Carina Nebula Complex, released 7 December 2026. Image: NASA, STScI, Caltech/IPAC. Image
          processing: Joseph DePasquale (STScI), Alyssa Pagan (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC).{' '}
          <a href="https://science.nasa.gov/asset/roman/carina-nebula-complex/" target="_blank" rel="noopener noreferrer">
            NASA Science page
          </a>
          .
        </p>
      </div>

      <div className="mystery-prologue">
        <p className="mystery-label">Prologue</p>
        <p className="mystery-title">The light in this picture left about 7,500 years ago.</p>
        <p>
          Carina is about 7,500 light-years away, which means its light takes about 7,500 years to reach us. A new telescope took this picture: NASA&rsquo;s Roman, which released its first images in December 2026. Roman covered this much sky, in this much detail, in nine hours.
          Previous telescopes would have needed more than a month, and most of this region had never been seen in high resolution before.
        </p>
        <p>
          <strong>Now read NASA&rsquo;s own words:</strong> &ldquo;Even as you read this sentence, stars in Carina are dying.&rdquo; But the light you are looking at is thousands
          of years old. <em>What has happened to those stars since?</em>
        </p>
        <p>
          <strong>Somewhere in this picture, a star is dying.</strong> NASA&rsquo;s scientists say they study how stars live and die because it gives them clues to many things,
          including how black holes form. A black hole is a place where gravity is so strong that not even light gets out. And some black holes begin as stars.{' '}
          <em>Have we ever seen one begin?</em>
        </p>
        <p style={{ marginBottom: 0 }}>That is the first thing that does not add up. It is not the last.</p>
      </div>

      <p className="mystery-label" style={{ marginTop: '2rem', marginBottom: '0.5rem' }}>
        The case files
      </p>
      <div className="case-file-grid">
        {(['star', 'expansion', 'quasar'] as const).map((id, position) => {
          const text = CASE_FILE_TEXT[id]
          const start = caseStarts.find((c) => c.id === id)
          return (
            <div key={id} className="case-file">
              <p className="case-file-tab">File {position + 1}</p>
              <p className="case-file-title">{text.title}</p>
              <p style={{ margin: '0 0 0.5rem' }}>{text.story}</p>
              <p className="case-file-question">{text.question}</p>
              {start && (
                <button
                  type="button"
                  className="case-file-button"
                  onClick={() => onSelectChapter(start.index)}
                  aria-label={`Open file ${position + 1}, ${text.title} Opens the experiment ${start.title}, in ${start.group}.`}
                >
                  Open the file &rarr;
                </button>
              )}
            </div>
          )
        })}
      </div>

      <div className="mystery-investigator">
        <p className="mystery-label">You are the investigator</p>
        <p style={{ margin: 0 }}>
          Before every experiment, you will be asked to name your suspect: a guess, made first. Guesses are never scored. Only then is the evidence shown. Then an AI tutor asks what you noticed, before
          it explains anything.
        </p>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <p style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
          <strong>Choose where to begin the investigation.</strong>
        </p>
        <div className="journey-grid">
          {journeys.map((journey, position) => (
            <button
              key={journey.group}
              type="button"
              onClick={() => onSelectChapter(journey.firstIndex)}
              className={`preview-button journey-card badge-edge-${position % 4}`}
              aria-label={`${journey.group}, ${journey.count} ${journey.count === 1 ? 'experiment' : 'experiments'}. Start here: ${journey.firstTitle}.`}
            >
              <span className="journey-name">{journey.group}</span>
              <span className="journey-count">
                {journey.count} {journey.count === 1 ? 'experiment' : 'experiments'}
              </span>
              {journey.teaser !== '' && <span className="journey-teaser">{journey.teaser}</span>}
              <span className="journey-start">Start here &rarr;</span>
            </button>
          ))}
        </div>
        <p style={{ marginTop: '0.75rem', marginBottom: 0, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          {totals.experiments} experiments in {totals.journeys} journeys. You&rsquo;re free to start anywhere. Experiments within a journey build on each other, so the first
          experiment of a journey is the best place to begin.
        </p>
      </div>


      <div className="welcome-card" style={{ marginTop: '1.5rem', padding: '1.5rem' }}>
        <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          <p style={paragraph}>
            <strong>The goal.</strong> This app is an interactive laboratory for building an intuitive understanding of <strong>space, time and gravity</strong>: why moving
            clocks tick differently, why &ldquo;at the same time&rdquo; is not the same for everyone, why gravity bends light, what a black hole is, how the universe has grown
            and what it may become. You build that understanding by running experiments yourself rather than reading about them.
          </p>
          <p style={paragraph}>
            <strong>Why it&rsquo;s worth exploring.</strong> You may have heard that astronauts&rsquo; clocks run at a very slightly different rate than clocks on Earth, or that
            GPS satellites need constant correction to stay accurate. Claims like these can sound like science fiction. This app doesn&rsquo;t just tell you they&rsquo;re true
            &mdash; it lets you run the actual experiments that show why, starting from a single clock and building up, one small step at a time, to why motion changes time,
            length, and even the order of events.
          </p>
          <p style={paragraph}>
            <strong>How this works.</strong> Every experiment follows the same four steps: <strong>predict, run, observe, explain.</strong> You make a guess first. You run the
            experiment. You look at what happened. Then an AI tutor helps you work out why.
          </p>
          <p style={paragraph}>
            <strong>The AI tutor</strong> asks what you noticed and what you think it means <em>before</em> explaining anything. It does not lecture. Only after you have answered
            does it walk through why the result came out the way it did.
          </p>
          <p style={{ ...paragraph, marginBottom: 0 }}>
            <strong>Some of this is settled and some is not.</strong> Several experiments here are about recent results, where scientists still disagree. Each one tells you how
            settled its result is, so you always know whether you are looking at something well tested or something still being argued about.
          </p>
        </div>
      </div>

      <TwoTheoriesGuide />

      <p style={{ textAlign: 'center', marginTop: '2rem' }}>
        <span className="cta-pill" style={{ padding: '0.625rem 1.25rem', fontSize: '0.875rem' }}>
          Press &ldquo;Next&rdquo; below, or choose a journey above, when you&rsquo;re ready to begin.
        </span>
      </p>
    </div>
  )
}
