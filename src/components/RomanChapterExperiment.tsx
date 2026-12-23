import { useEffect, useState, type ReactNode } from 'react'
import { DATES, DR_ROMAN, FIELD_CHOICES, HUBBLE_IR, PIXEL_CHOICES, WFI, hubbleIrFieldDeg2, type FieldChoiceId, type PixelChoiceId } from '../physics/romanChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { PictureField, pictureFieldCaption, PicturePixels, picturePixelsCaption } from './RomanChapterPictures'
import { RomanChapterWordsBox } from './RomanChapterWordsBox'
import { RomanChapterResults } from './RomanChapterResults'
import { RomanChapterTutor } from './RomanChapterTutor'
import { TelescopeMap } from './TelescopeMap'
import { ROMAN_TRIAL_START, RomanChapterPartTwo, type RomanTrialState } from './RomanChapterPartTwo'
import { EvidenceHookBox } from './EvidenceHookBox'
import { RomanPicture } from './RomanChapterPicture'
import { ResultsTable } from './WideBinariesExperiment'
import { RomanChapterIntroMore } from './RomanChapterIntroMore'

// Our Eyes in Space, Chapter 8: Roman, Hubble's sharpness over a much wider view (docs/experiments/our-eyes-in-space/chapter-08-roman.md).
// BUILD STEP 2a (2026-12-23): the first part of the introduction: the opening (the first pictures), the question, what you will do, Dr. Nancy Grace Roman, Roman's road to space (a dated table and five photographs),
// and the telescope that a spy agency gave away. The rest of the introduction (the observatory, the Wide Field Instrument, the coronagraph, the surveys, the science, the data, the status, the facts at a glance, the
// Words box, the links) and Part 1 come in step 2b; Picture 2, Parts 2 to 4 and the field guide in steps 3 to 7.
// All learner-facing wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1). Nothing before the run gives either answer, because the predictions ask for exactly that (CLAUDE.md §12): the
// introduction gives no field ratio, no pixel ratio, no Hubble pixel count, none of NASA's "at least 100 times", "1,000 times faster" or "432 pointings" statements, and no Hubble–Roman comparison picture.
// Presentation only: no timer in this step; no number depends on any (CLAUDE.md §11).

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const partHeading = { margin: '1.75rem 0 0.5rem', fontSize: '1.15rem' } as const

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

// A wide table scrolls sideways inside its own box on a narrow screen, with nothing to show that it does; this line says so (as in Chapter 0).
function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}

interface RomanChapterExperimentProps {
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

const STAGE_MS = 1600
const LAST_STAGE = 2
const STAGE_NAMES = ['', 'How many Hubble pictures fit in one Roman picture', 'How many times more pixels']
const STAGE_LINES = [
  '',
  'Picture 1 is being drawn: Roman’s picture as a box, Hubble’s picture to the same scale, the full Moon, the count on a scale, and then your guess for Prediction 1.',
  'Picture 2 is being drawn: a block of squares for each camera’s pixels, the ratio on a scale, one pixel of each camera, and then your guess for Prediction 2.',
]

export function RomanChapterExperiment({ onComplete, onTutorComplete }: RomanChapterExperimentProps) {
  const [fieldGuess, setFieldGuess] = useState<FieldChoiceId | null>(null)
  const [pixelGuess, setPixelGuess] = useState<PixelChoiceId | null>(null)
  const [status, setStatus] = useState<'idle' | 'running' | 'complete'>('idle')
  const [stage, setStage] = useState(0)
  const [trial, setTrial] = useState<RomanTrialState>(ROMAN_TRIAL_START)
  // The closing recap (the telescope map) appears only once the tutor's explanation is reached.
  const [explained, setExplained] = useState(false)
  const recorded = status !== 'idle'
  const done = status === 'complete'
  const bothGuessed = fieldGuess !== null && pixelGuess !== null
  const chosen = (fieldGuess !== null ? 1 : 0) + (pixelGuess !== null ? 1 : 0)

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
    setFieldGuess(null)
    setPixelGuess(null)
    setStatus('idle')
    setStage(0)
    setTrial(ROMAN_TRIAL_START)
    setExplained(false)
  }

  return (
    <div>
      <h2>Roman: Hubble’s Sharpness over a Much Wider View</h2>
      <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <div style={{ marginBottom: '1.5rem' }}>
          <EvidenceHookBox
            testId="roman-chapter-hook"
            title="The newest eye in space opens"
            source="NASA, “NASA Releases First Images from Nancy Grace Roman Space Telescope” (7 December 2026), and NASA’s Roman “first images” page."
          >
            <p style={{ ...paragraph, marginBottom: '0.75rem' }}>
              <em>
                On {DATES.firstImages}, three months after its launch, NASA showed the world the first seven pictures from its newest space telescope, the Nancy Grace Roman Space Telescope. One of them, of the heart of our own galaxy, the Milky Way, holds about 300 million stars (NASA) and was made by laying 28 of Roman’s pictures side by side. Another is of the Orion Nebula, a cloud of gas where stars are being born. This telescope is the latest to be placed in the sky, and it is named for a woman who spent her career making sure that telescopes in space could happen at all.
              </em>
            </p>
          </EvidenceHookBox>

          <p style={paragraph}>
            <strong>The question.</strong> What is different about Roman, and what can it do that the telescopes before it could not?
          </p>

          <p style={paragraph}>
            <strong>What you will do.</strong> This is the longest introduction of the group, because Roman is the newest of the eight telescopes and has the most to tell. It runs from the woman it is named for, through how it was built and launched, to the camera, the surveys and the science. At the end you will guess two numbers about Roman’s camera: how many of the Hubble Space Telescope’s infrared pictures would fit inside one of Roman’s, and how many times more pixels (the tiny squares that a digital picture is made of) Roman’s camera has. Then you will run the experiment, compare the numbers with your guesses, and design a camera of your own.
          </p>

          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>In this introduction (so far):</strong> <a href="#roman-first-pictures">the first pictures</a> · <a href="#roman-who">who was Nancy Grace Roman?</a> · <a href="#roman-road">Roman’s road to space</a> · <a href="#roman-gift">the telescope a spy agency gave away</a> · <a href="#roman-observatory">the observatory part by part</a> · <a href="#roman-wfi">the Wide Field Instrument</a> · <a href="#roman-coronagraph">the coronagraph</a> · <a href="#roman-surveys">the surveys</a> · <a href="#roman-for">what Roman is for</a> · <a href="#roman-data">the data</a> · <a href="#roman-stands">where Roman stands</a>.
          </p>

          <h4 id="roman-first-pictures" style={partHeading}>
            1. The first pictures
          </h4>
          <p style={paragraph}>
            Before the story of how it was built, here is what Roman has already seen. These are real pictures, taken by Roman in its first months in space and released on {DATES.firstImages}. NASA’s first batch has seven: the Orion Nebula, the core of the Milky Way, the galaxy cluster Abell 3128, the galaxies Fornax A and NGC 1317, the Carina Nebula complex, the Large Magellanic Cloud (a small galaxy beside ours), and a picture from Roman’s coronagraph, a second instrument that you will meet later. All of them are in the field guide at the end of this chapter. Three are here to start with.
          </p>

          <RomanPicture
            file="roman-first-images-2000.jpg"
            width={2000}
            height={1125}
            alt="A collage of six tall strips cut from six of Roman's first pictures, in blue, orange and white, showing nebulae, galaxies and crowds of stars, with a round blue picture at the top centre."
            title="Roman First 7"
            credit="NASA, Caltech/IPAC, STScI; Processing by Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Joseph DePasquale (STScI), Dario Fadda (STScI), Vihang Mehta (Caltech/IPAC), Maxime Rizzo (NASA Goddard), Garreth Ruane (JPL), Joon Seo (JPL)"
            date="7 December 2026"
            pageUrl="https://science.nasa.gov/mission/roman-space-telescope/first-images/"
            pageLabel="NASA’s Roman first-images page"
            change={{ kind: 'reduced', from: '3,840 × 2,160', to: '2,000 × 1,125', savedAsJpeg: false }}
            kind="observation"
            look={[
              {
                look: 'the six tall strips, each cut from a different picture.',
                means: 'the strips come from six of Roman’s seven first pictures: clouds of gas and dust where stars are born, a crowd of stars in the middle of our own galaxy, a cluster of galaxies, and the soft glow of two galaxies. The round picture at the top is from the coronagraph, which is for finding planets.',
                matters: 'one telescope has made pictures of very different things, from stars in our own neighbourhood to galaxies very far away, in its first weeks of work.',
              },
            ]}
          >
            A collage of strips from six of Roman’s first pictures, with a round picture from its coronagraph on top. The colours are chosen to show infrared light, which the eye cannot see, in colours that we can (this page’s own reading; NASA’s page was read for its credit, date and numbers only).
          </RomanPicture>

          <RomanPicture
            file="roman-milky-way-core-1600.jpg"
            width={1447}
            height={1600}
            maxWidth={640}
            alt="A tall picture of the crowded centre of the Milky Way, with a glowing orange centre, black dust clouds in curling shapes, and a blue haze of stars above, with black notches along the edges."
            title="Core of the Milky Way"
            credit="NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)"
            date="7 December 2026"
            pageUrl="https://science.nasa.gov/asset/roman/galactic-center/"
            change={{ kind: 'reduced', from: '1,809 × 2,000', to: '1,447 × 1,600' }}
            kind="observation"
            look={[
              {
                look: 'the dark curling clouds against the glowing orange middle.',
                means: 'the dark shapes are clouds of dust that block the light of the stars behind them. Infrared light passes through dust more easily than the light we see, which is one reason that Roman looks in the infrared (NASA’s infrared page says longer waves “slip past dust more easily”).',
                matters: 'it shows what Roman can see in the middle of the Milky Way, where dust hides much of the view from ordinary telescopes. NASA says the picture holds about 300 million stars.',
              },
            ]}
          >
            The crowded middle of our galaxy. NASA says the picture holds “300 million stars” and was made from 28 of Roman’s pictures laid side by side; the black notches along its edges are where the pictures do not reach (this page’s own reading).
          </RomanPicture>

          <RomanPicture
            file="roman-orion-nebula-1600.jpg"
            width={1530}
            height={1600}
            maxWidth={640}
            alt="A tall picture of a glowing nebula of gas in blue, white, orange and purple, with swirling filaments and many stars, with black notches along its edges."
            title="Orion Nebula"
            credit="NASA, STScI, Caltech/IPAC; Image Processing: Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)"
            date="7 December 2026"
            pageUrl="https://science.nasa.gov/asset/roman/orion-nebula/"
            change={{ kind: 'reduced', from: '1,913 × 2,000', to: '1,530 × 1,600' }}
            kind="observation"
          >
            A cloud of gas and dust in which stars are being born, about 1,500 light-years away (NASA’s caption, as read through a tool that summarises pages). NASA says it took 8 of Roman’s pictures, laid side by side, and about 10 hours.
          </RomanPicture>

          <h4 id="roman-who" style={partHeading}>
            2. Who was Nancy Grace Roman?
          </h4>
          <p style={paragraph}>
            The telescope is named for <strong>Dr. Nancy Grace Roman</strong>. She was born in {DR_ROMAN.bornAt} on {DR_ROMAN.born}, and died on {DR_ROMAN.died}, aged {DR_ROMAN.diedAged}. NASA’s pages tell her story this way.
          </p>
          <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li style={{ marginBottom: '0.4rem' }}>
              <strong>A scientist at a time when women were told they could not be.</strong> She studied astronomy at Swarthmore College (a degree in 1946) and at the University of Chicago (a doctorate in 1949). In her own words: “I was told from the beginning that women could not be scientists.” She taught and did research at the Yerkes Observatory, and then moved to radio astronomy at the Naval Research Laboratory.
            </li>
            <li style={{ marginBottom: '0.4rem' }}>
              <strong>NASA’s first Chief of Astronomy.</strong> She joined NASA within six months of its start, in 1959, and by 1960 she was its Chief of Astronomy, in charge of the programme that put telescopes into space. One NASA page calls her the first woman to hold an executive position there.
            </li>
            <li style={{ marginBottom: '0.4rem' }}>
              <strong>Twenty years to build a telescope in space.</strong> She spent about two decades winning approval and money from Congress for what became the Hubble Space Telescope, then called the Large Space Telescope. She helped to decide where it would fly and what instruments it would carry, and she was an early champion of charge-coupled devices (CCDs), the light-sensing chips that you met in Chapter 4. To Congress she is said to have put it this way: “for the price of one night at the movies each year, each American would receive 15 years of exciting discoveries.” Hubble was launched on the space shuttle Discovery on {DATES.hubbleLaunch}. She also worked on the first Orbiting Astronomical Observatory (1966) and on COBE.
            </li>
            <li style={{ marginBottom: '0.4rem' }}>
              <strong>“The mother of Hubble”.</strong> She is known by that name. Her own words about it: “Hubble has brought astronomy into everyday life in a much more general way than it was before. The fact that it exists is something I’m proud of.” After she retired in 1979 she returned to NASA’s Goddard Space Flight Center in 1981, became director of its Astronomical Data Center in 1995, and retired for good in 1997. Later she taught science to junior-high students and recorded audiobooks for people who cannot see.
            </li>
          </ul>

          <RomanPicture
            file="nancy-grace-roman-hubble-model-1920.jpeg"
            width={1920}
            height={1080}
            maxWidth={900}
            alt="Dr. Nancy Grace Roman, an elderly woman with white hair and glasses in a blue dress, smiling and pointing to a large silver scale model of the Hubble Space Telescope."
            title="Nancy Grace Roman at a model of Hubble"
            credit="NASA"
            date="from NASA’s page “Who is Nancy Grace Roman?” (page updated 17 December 2026; the picture is undated)"
            pageUrl="https://science.nasa.gov/mission/roman-space-telescope/who-is-nancy-grace-roman"
            pageLabel="NASA’s page about her"
            change={{ kind: 'unchanged', offered: '1,920 × 1,080 pixels' }}
          >
            Dr. Roman stands next to a scale model of the Hubble Space Telescope outside the Hubble control center at NASA’s Goddard Space Flight Center, in Greenbelt, Maryland. NASA’s caption: “Roman is known as the ‘Mother of Hubble.’” She was about 90 years old in this clip (the agent’s reading of the clip; NASA does not give its date). NASA’s media rules say that for a person no longer living “their estates may retain rights”, and that the rule on people concerns commercial use; this page is an educational one, and the picture is used as NASA shows it on its own page about her.
          </RomanPicture>

          <div className="exp-card" style={{ padding: '0.75rem 1rem', margin: '0 0 1rem', fontSize: '0.8125rem' }}>
            <strong>Where NASA’s pages differ.</strong> One page says that Dr. Roman was called “mother” of Hubble “by her colleagues”, and two others say that Ed Weiler, later Hubble’s chief scientist, gave her the name; the announcement that named the telescope gives no one. One NASA page of 2026 calls her the “driving force behind NASA’s entire Great Observatories program”, which the pages about her life do not say, so this page does not repeat it. This page also does not say that Roman is the first NASA telescope named for a woman, because no page read says so.
          </div>

          <p style={paragraph}>
            <strong>The naming.</strong> NASA announced on {DR_ROMAN.nameAnnounced} that its next big space telescope, until then called the Wide Field Infrared Survey Telescope, or WFIRST, would be named for her. NASA’s announcement said: “in honor of Nancy Grace Roman, NASA’s first chief astronomer, who paved the way for space telescopes focused on the broader universe.” The NASA Administrator of the day said: “It is because of Nancy Grace Roman’s leadership and vision that NASA became a pioneer in astrophysics and launched Hubble.”
          </p>

          <h4 id="roman-road" style={partHeading}>
            3. Roman’s road to space
          </h4>
          <p style={paragraph}>
            A big space telescope takes many years. This is Roman’s road, from an idea to a launch, with the dates that NASA’s pages give.
          </p>
          <ResultsTable
            minWidth={680}
            head={['When', 'What happened', 'Where it comes from']}
            rows={[
              ['2010', 'A report by US astronomers, the Decadal Survey “New Worlds, New Horizons in Astronomy and Astrophysics”, ranked the telescope, then called WFIRST, “the top-ranked priority for a large space mission”.', 'NASA’s Roman timeline (updated 7 December 2026); STScI'],
              ['June 2012', 'The National Reconnaissance Office, a US government agency, “unexpectedly transferred ownership of two space-qualified Hubble-quality telescopes to NASA” (see the next part).', 'NASA’s Astronomy Picture of the Day, 10 June 2012 (page updated 29 July 2026)'],
              ['18 February 2016', 'The “formulation phase” of the mission began: the planning that comes before building.', 'NASA’s Roman timeline'],
              ['23 May 2018', 'NASA gave a contract to Ball Aerospace for parts of the main instrument.', 'NASA’s Roman timeline'],
              ['28 August 2019', 'The design passed its preliminary design review.', 'NASA’s Roman timeline'],
              ['2 March 2020', 'NASA gave “the official green light to begin hardware development”.', 'NASA, 2 March 2020'],
              ['20 May 2020', 'The telescope was named for Dr. Nancy Grace Roman.', 'NASA, 20 May 2020'],
              ['3 September 2020', 'The primary mirror was completed.', 'NASA’s Roman timeline'],
              ['29 September 2021', 'The design passed its critical design review: “all design and developmental engineering work is now complete”.', 'NASA’s Roman timeline'],
              ['2023 and 2024', 'The Wide Field Instrument, the main camera, was finished (September 2023); the telescope was delivered to NASA’s Goddard Space Flight Center (7 November 2024); the “payload”, the telescope with its two instruments, was complete (12 December 2024).', 'NASA’s Roman timeline'],
              ['8 January 2025', 'The payload was joined to the spacecraft.', 'NASA’s Roman timeline'],
              ['25 November or 4 December 2025', 'Construction of the whole observatory was complete. NASA’s timeline says 4 December; a JPL page and NASA’s “building Roman” page say 25 November. This page shows both.', 'NASA’s Roman timeline; JPL; NASA’s “building Roman”'],
              ['21 June 2026', 'Roman arrived at Kennedy Space Center in Florida, by barge.', 'NASA, 21 June 2026'],
              [DATES.launch, `Launch, on a ${DATES.rocket} rocket, “eight months ahead of schedule”. NASA’s first commitment was a launch “no later than May 2027”.`, 'NASA’s launch release; NASA’s Roman launch page'],
              [DATES.firstImages, 'NASA showed the first seven pictures.', 'NASA’s first-images release'],
              [DATES.arrivalAtL2, `Roman reached its working place at L2, after a journey of ${DATES.journeyDays} days (NASA says “a three-month journey”).`, 'NASA’s Roman blog, 11 December 2026'],
            ]}
          />
          <SwipeHint />
          <p style={{ ...paragraph, marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            Read on 23 December 2026 through a tool that summarises pages, so exact wording should be checked on the pages. The first pictures (7 December) came the day before the arrival at L2 (8 December); the blog that reports the arrival is dated 11 December, and NASA’s page on commissioning is dated 30 November yet already says that Roman “has completed” its journey: the pages are not in step, and this page takes no side. No page read gives Roman’s cost as an official current figure, so this page does not give one. No page read says that Roman is the “next great observatory”, so this page does not say so.
          </p>

          <RomanPicture
            file="roman-cleanroom-lift-2000.jpg"
            width={2000}
            height={1333}
            alt="The Roman spacecraft and its telescope, wrapped in silver and black material, hanging from a crane in a huge cleanroom with a pale blue wall behind it, with three technicians in white suits standing at the bottom left."
            title="Spacecraft and payload lifted in the Goddard cleanroom"
            credit="NASA/Mike Guinto"
            date="12 June 2025"
            pageUrl="https://images.nasa.gov/details/GSFC_20250612_RST_034435"
            pageLabel="NASA’s Image and Video Library page"
            change={{ kind: 'reduced', from: '5,305 × 3,536', to: '2,000 × 1,333', savedAsJpeg: true }}
          >
            The spacecraft (the lower box, wrapped in silver and grey blankets) and the payload, the telescope with its instruments (the white-covered cone on top), being lifted by a crane in a cleanroom at NASA’s Goddard Space Flight Center. A cleanroom is a room with filtered air, in which technicians wear white suits, so that no dust or hair gets onto a delicate instrument. The three people at the bottom left show how big it is. This is the observatory’s inner half, before its outer barrel and sunshade were joined to it (this page’s own reading).
          </RomanPicture>

          <RomanPicture
            file="roman-barge-kennedy-2000.jpg"
            width={2000}
            height={1333}
            alt="A large grey barge carrying a long white covered container, pushed by a small tug named Termite, in front of the enormous Vehicle Assembly Building at Kennedy Space Center, which has a big American flag and the NASA logo."
            title="Roman arrives at Kennedy"
            credit="NASA/Amber Jean Notvest"
            date="21 June 2026"
            pageUrl="https://www.nasa.gov/image-article/roman-telescope-comes-to-kennedy/"
            change={{ kind: 'reduced', from: '6,720 × 4,480', to: '2,000 × 1,333', savedAsJpeg: true }}
          >
            NASA’s Pegasus barge brings Roman’s shipping container to Kennedy Space Center in Florida, in front of the Vehicle Assembly Building. The telescope itself is inside the container and cannot be seen.
          </RomanPicture>

          <RomanPicture
            file="roman-fairing-encapsulation-2000.jpg"
            width={2000}
            height={1499}
            alt="Looking up at the Roman spacecraft, with a gold-brown solar array on top, standing between the two open halves of a rocket's nose fairing, which are black and white, inside a high white building."
            title="Roman is enclosed in the rocket’s nose cone"
            credit="NASA/Sydney Rohde (Rocz)"
            date="21 August 2026"
            pageUrl="https://images.nasa.gov/details/KSC-20260821-PH-SER01_0004"
            pageLabel="NASA’s Image and Video Library page"
            change={{ kind: 'reduced', from: '8,272 × 6,200', to: '2,000 × 1,499', savedAsJpeg: true }}
          >
            Roman stands between the two halves of the fairing, the nose cone of the Falcon Heavy rocket, which will close around it to protect it during the launch. The brown surface is the solar array, folded for launch. A few days later it was on its way to the launch pad.
          </RomanPicture>

          <RomanPicture
            file="roman-falcon-heavy-pad-1800.jpg"
            width={1284}
            height={1800}
            maxWidth={560}
            alt="A tall white rocket nose cone with the NASA logo and the words Roman Space Telescope above a logo of a grid of dark squares, with two yellow panels sticking out at its sides, at sunrise."
            title="Falcon Heavy on the pad"
            credit="NASA/Joel Kowsky"
            date="29 August 2026"
            pageUrl="https://images.nasa.gov/details/NHQ202608290005"
            pageLabel="NASA’s Image and Video Library page"
            change={{ kind: 'reduced', from: '3,385 × 4,746', to: '1,284 × 1,800', savedAsJpeg: true }}
          >
            The top of the Falcon Heavy rocket the evening before launch, with Roman inside the nose cone. The mission’s logo shows a grid of squares: the detectors of Roman’s main camera (this page’s own reading; NASA’s page for the picture was read for its credit, date and size only).
          </RomanPicture>

          <RomanPicture
            file="roman-launch-2000.jpg"
            width={2000}
            height={1094}
            alt="A white rocket with three boosters rises from a huge billowing cloud of smoke into a blue sky, above bare winter trees, in warm morning light."
            title="Roman launches"
            credit="NASA/Joel Kowsky"
            date="30 August 2026"
            pageUrl="https://images.nasa.gov/details/NHQ202608300013"
            pageLabel="NASA’s Image and Video Library page"
            change={{ kind: 'reduced', from: '3,234 × 1,769', to: '2,000 × 1,094', savedAsJpeg: true }}
          >
            The Falcon Heavy rises from Launch Complex 39A at Kennedy Space Center at 7:26 a.m. EDT on {DATES.launch}, with the NASA logo on its nose cone. NASA says that the rocket’s 27 engines made “more than 5 million pounds of thrust”. The solar array and the lower sunshade unfolded “an hour and 23 minutes after launch”.
          </RomanPicture>

          <h4 id="roman-gift" style={partHeading}>
            4. The telescope a spy agency gave away
          </h4>
          <p style={paragraph}>
            Roman’s mirror has an unusual story. In June 2012 NASA announced that the National Reconnaissance Office, which runs the United States’ spy satellites, had “unexpectedly transferred ownership of two space-qualified Hubble-quality telescopes to NASA”. They had been built for another purpose, and the page says they came at no cost, though making one of them ready for astronomy needed a lot of NASA’s own money (as summarised from NASA’s page). NASA’s own mission pages are more careful in their words: they say that the mirror was “transferred to NASA from the National Reconnaissance Office”, or that the telescope was “donated to NASA by another government agency”.
          </p>
          <p style={paragraph}>
            It mattered because the mirror is 2.4 metres across, the same size as Hubble’s, and had about three times the light-collecting area of the mirror that astronomers had been planning to use (NASA’s technical talk of 2013). NASA had it re-polished to the shape that Roman needs and covered it with a layer of silver “less than 400 nanometers thick – about 200 times thinner than a human hair”. The mirror weighs 186 kilograms; NASA says that is “less than one-fourth the weight” of Hubble’s.
          </p>
          <p style={paragraph}>
            A comparison, this page’s own: it is like being handed a first-class camera lens that was made for another job, and then designing a new camera around it. Because the hard part, a large, perfect mirror, was already made, Roman could be built, and launched, eight months ahead of NASA’s schedule.
          </p>

          <RomanChapterIntroMore />

          <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
            <strong>Some new words</strong> are in the “Words and formulas” box below: pixel, detector, megapixel, field of view, degree, square degree and arcsecond, infrared, filter, spectrum, prism and grism, coronagraph, survey, dark energy, Type Ia supernova, weak lensing, baryon acoustic oscillations, microlensing, transit, terabyte and L2. The box also has this chapter’s formulas, which appear after you press Run because they would give away both predictions.
          </p>
          <RomanChapterWordsBox afterRun={done} />

          <p style={paragraph}>
            <strong>Assumptions.</strong> The two cameras’ pictures are compared by their area, as if each picture were a clean rectangle with no gaps. The real camera has small gaps between its detectors, which NASA’s field of 0.281 square degrees leaves out. Hubble’s camera is taken to be its infrared camera, because NASA compares Roman with it; its other cameras are different. The detectors are drawn in rows, not in NASA’s arch. This page works out no distance and no age.
          </p>

          <p style={paragraph}>
            <strong>Your predictions never change the real pictures or tables.</strong> Your guesses are drawn on them in white and shown again beside the results. The settings in Part 2, once it appears, change two drawings, and nothing else.
          </p>

          <p style={paragraph}>
            <strong>One more thing.</strong> Roman is the last of the eight telescopes in this group. Once you have run the experiment and talked to the tutor, scroll down to “The Telescope Map” below. It puts all eight on one page: which light each sees, where each flies and what each has found.
          </p>

          <p style={{ marginTop: 0, marginBottom: '0.75rem' }}>
            <strong>Want to know more?</strong> Plainer-language pages from NASA are listed here. Links open in a new tab. This page was checked as of December 2026. More pages, including ones that compare Roman with other telescopes, are listed after the run.
          </p>
          <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem' }}>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/first-images/">NASA: Roman’s first images</ExternalLink>: the first pictures, with their captions (7 December 2026).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/who-is-nancy-grace-roman">NASA: Who is Nancy Grace Roman?</ExternalLink>: her life and work, in NASA’s words.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/timeline">NASA: Roman’s timeline</ExternalLink> and <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/roman-launch/">the launch page</ExternalLink>: the dates from the idea to the launch.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/roman-observatory/">NASA: Roman’s observatory</ExternalLink>: the parts of the telescope and spacecraft.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/wfi-systems/">NASA: the Wide Field Instrument</ExternalLink> and <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/coronagraph-systems/">the Coronagraph Instrument</ExternalLink>: the two cameras, in more detail.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/core-community-surveys/">NASA: Roman’s core surveys</ExternalLink> and <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/planned-observations/">planned observations</ExternalLink>: what Roman will photograph, with the pages’ differing numbers.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/dark-energy/">NASA: dark energy</ExternalLink>, <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/microlensing/">microlensing</ExternalLink> and <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/exoplanets/">exoplanets</ExternalLink>: what Roman is for.
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/universe/overview/building-blocks/">NASA: Building blocks of the universe</ExternalLink>: the shares of normal matter, dark matter and dark energy (12 August 2026).
            </li>
            <li>
              <ExternalLink href="https://science.nasa.gov/mission/hubble/overview/the-history-of-hubble/">NASA: The history of Hubble</ExternalLink>: the telescope that Dr. Roman helped to bring about.
            </li>
          </ul>
        </div>

        <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #d97706' }}>
          <h3 style={{ margin: '0 0 0.5rem', color: '#d97706' }}>Part 1: Predict, then watch</h3>
          <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong>What we are about to do.</strong> You make two guesses about Roman’s main camera, one about how many of Hubble’s infrared pictures fit in one of Roman’s, and one about how many times more pixels it has, and press Run. The pictures then fill in with the real numbers. They are the same for everyone, and your guesses appear on them in white so that you can see how each compares.
          </p>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 1: how many of Hubble’s infrared pictures fit in one of Roman’s?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Hubble’s infrared camera sees a patch of sky {HUBBLE_IR.widthArcsec} by {HUBBLE_IR.heightArcsec} arcseconds, which is {hubbleIrFieldDeg2().toFixed(4)} of a square degree. Roman’s Wide Field Instrument sees a patch of {WFI.activeFieldDeg2} square degrees, about 0.8 degrees by 0.4. (An arcsecond is 1/3,600 of a degree; a square degree is a patch one degree by one degree.) How many Hubble infrared pictures fit in one Roman picture? You are not graded, and a guess is fine.
            </div>
            <ChoiceRow which={1} label="" choices={FIELD_CHOICES} guess={fieldGuess} onGuess={setFieldGuess} disabled={recorded} />
          </div>

          <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Prediction 2: how many times more pixels does Roman’s camera have?</label>
            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.75rem' }}>
              Hubble’s infrared camera has one detector of about 1,000 by 1,000 pixels. Roman’s has {WFI.detectors} detectors of {WFI.pixelsPerSide.toLocaleString('en-US')} by {WFI.pixelsPerSide.toLocaleString('en-US')} pixels. How many times more pixels does Roman’s camera have? This is a separate guess from Prediction 1, so your two answers do not have to agree with each other.
            </div>
            <ChoiceRow which={2} label="" choices={PIXEL_CHOICES} guess={pixelGuess} onGuess={setPixelGuess} disabled={recorded} />
          </div>

          <button type="button" className="action-button" onClick={run} disabled={!bothGuessed || recorded} style={{ padding: '0.6rem 1.5rem' }}>
            Run
          </button>
          <button type="button" className="secondary-button" onClick={startOver} disabled={status === 'running' || (!recorded && chosen === 0)} style={{ marginLeft: '0.75rem', padding: '0.6rem 1.25rem' }}>
            Start over
          </button>
          {recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Your prediction is locked while you try other settings. To change it, press Start over.</p>}
          {!bothGuessed && !recorded && <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 0 }}>Answer both predictions above to run the experiment.</p>}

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
              <PictureField guessId={fieldGuess} />
              {pictureFieldCaption()}
              {stage >= 2 && (
                <>
                  <PicturePixels guessId={pixelGuess} />
                  {picturePixelsCaption()}
                </>
              )}
            </div>
          )}

          {done && (
            <>
              <p style={{ marginTop: '1rem', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
                <strong>More to read, now that you have made your guesses.</strong> These pages compare Roman with other telescopes. Links open in a new tab.
              </p>
              <ul style={{ margin: '0.25rem 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
                <li>
                  <ExternalLink href="https://science.nasa.gov/roman-and-hubble/">NASA: Roman and Hubble</ExternalLink> and <ExternalLink href="https://science.nasa.gov/roman-and-webb/">Roman and Webb</ExternalLink>: how NASA compares them (17 December 2026).
                </li>
                <li>
                  <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/why-the-roman-space-telescope/">NASA: Why the Roman Space Telescope?</ExternalLink> and <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/frequently-asked-questions/">NASA’s Roman FAQ</ExternalLink>.
                </li>
                <li>
                  <ExternalLink href="https://arxiv.org/abs/1902.05569">Akeson and others (2019): “The Wide Field Infrared Survey Telescope: 100 Hubbles for the 2020s”</ExternalLink> (arXiv:1902.05569, a technical paper for astronomers).
                </li>
              </ul>
              <RomanChapterPartTwo trial={trial} onTrial={setTrial} />
              <RomanChapterResults fieldGuess={fieldGuess} pixelGuess={pixelGuess} trial={trial} />
              <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0066cc' }}>
                <h3 style={{ margin: '0 0 0.5rem', color: '#0066cc' }}>Part 4: The tutor</h3>
                <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <strong>What we are about to do.</strong> You have seen the pictures and the tables. This last part is a short conversation with a tutor.
                </p>
                <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  <li>
                    <strong>Three questions, one at a time.</strong> What you see in Pictures 1 and 2; how your own guesses (the white marks) compare with the real numbers; and one bigger question about how a telescope can see a much wider patch of sky without losing sharpness. Type a few words for each. Nothing is graded, and a short answer is fine.
                  </li>
                  <li>
                    <strong>No verdict until you have replied.</strong> The tutor will not say whether your guesses were close until you have answered all three, so you can think it through first.
                  </li>
                  <li>
                    <strong>Then the explanation.</strong> It marks your two guesses and goes through the numbers, the sharpness, what a wide view is for, what Roman is for, the data, Roman beside Webb and Euclid, and how sure the numbers are. A field guide follows it, with two things to try and more pictures from NASA.
                  </li>
                </ul>
                <RomanChapterTutor fieldGuess={fieldGuess} pixelGuess={pixelGuess} onExplained={() => {
                  setExplained(true)
                  onTutorComplete?.()
                }} />
              </div>
              {explained && <TelescopeMap />}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
