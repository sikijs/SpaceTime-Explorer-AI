import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { BETELGEUSE_TIMELINE, companionSigns } from '../physics/betelgeuseGuide'
import { COMPANION_MASS_CLAIMS } from '../physics/betelgeuseCompanion'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 12: "The Betelgeuse field guide", shown after the tutor's explanation so it gives away nothing before the learner has guessed
// (CLAUDE.md §12). DRAFT wording for the owner's approval: docs/audit/cosmic-horizons/12-reaudit-draft-wording.md, sections 4 and 6 (outline approved 2026-12-10). Links
// were read on 2026-12-10 (arXiv abstracts as text; the ESO, CfA, NASA and ESA/Hubble pages through a summarising tool or in a browser). The numbers come from the physics
// modules (CLAUDE.md §9). Our own wording, not from a source: the quiz's readings and the "how sure" section. Pattern copied from Cosmic Horizons 9 to 11.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const BASE = import.meta.env.BASE_URL
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section
      style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}
    >
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'page-numbers' | 'quiz' | 'summary' | 'sketch' | 'ours' | 'picture' }) {
  const map = {
    'page-numbers': ['Figures from this page’s own formulas and the papers it uses', '#7c3aed'],
    quiz: ['Statements people make, checked against the sources', '#b45309'],
    summary: ['What the sources say, in our words', '#0369a1'],
    ours: ['Our own explanation, not a source’s', '#be185d'],
    sketch: ['A list made for this page, not data', '#64748b'],
    picture: ['Pictures from NASA, ESA and ESO, with their credits', '#0f766e'],
  } as const
  const [text, color] = map[kind]
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', marginRight: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

// ---- the links (pages read on 2026-12-10) ----
interface LinkData {
  href: string
  label: string
  what: string
}
export const BETELGEUSE_LINKS: Record<string, LinkData> = {
  nasaStar: { href: 'https://science.nasa.gov/universe/what-is-betelgeuse-inside-the-strange-volatile-star', label: 'NASA: What is Betelgeuse?', what: 'a plain account of the star, its dimming and when it may explode (about 100,000 years away). It does not mention the companion (page last updated 9 March 2026).' },
  jpl: { href: 'https://jpl.nasa.gov/news/nasa-scientist-finds-predicted-companion-star-to-betelgeuse/', label: 'NASA JPL: NASA scientist finds predicted companion star to Betelgeuse', what: 'the July 2025 announcement of the probable detection, with the name Siwarha.' },
  eso: { href: 'https://www.eso.org/public/news/eso2611/', label: 'ESO: astronomers find strongest evidence yet that Betelgeuse has a companion', what: 'ESO’s account of the July 2026 image, with its call for a second look (a press release; the paper was not read).' },
  cfa: { href: 'https://www.cfa.harvard.edu/news/cfa-scientists-detect-wake-betelgeuses-elusive-companion-star', label: 'CfA: scientists detect the “wake” of Betelgeuse’s elusive companion', what: 'the January 2026 report of the trail of gas.' },
  hubble96: { href: 'https://esahubble.org/images/opo9604a/', label: 'ESA/Hubble: The Atmosphere of Betelgeuse', what: 'the 1996 picture shown below, with its credit.' },
  hubbleWake: { href: 'https://esahubble.org/images/opo2602/', label: 'ESA/Hubble: Betelgeuse and wake of its companion star', what: 'the artist’s concept at the top of the page, with ESA/Hubble’s description.' },
  esoImage: { href: 'https://www.eso.org/public/images/eso2611b/', label: 'ESO: VLT image of Betelgeuse’s companion', what: 'the picture shown below, with its caption.' },
  howell: { href: 'https://arxiv.org/abs/2507.15749', label: 'Howell and others (2025)', what: 'the paper behind the 2025 picture, for scientists.' },
  goldberg: { href: 'https://arxiv.org/abs/2408.09089', label: 'Goldberg, Joyce and Molnár (2024)', what: 'the paper that proposed the companion as the origin of the long cycle, for scientists.' },
  dupree: { href: 'https://arxiv.org/abs/2601.00470', label: 'Dupree and others (2026)', what: 'the paper on the wake, for scientists.' },
  matthews: { href: 'https://arxiv.org/abs/2608.02847', label: 'Matthews and others (2026)', what: 'the radio observations, for scientists.' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={BETELGEUSE_LINKS[id].href}>{BETELGEUSE_LINKS[id].label}</ExternalLink>: {BETELGEUSE_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. Myth, fact or still a mystery? ----
const QUIZ: Array<{ q: string; verdict: string; answer: ReactNode }> = [
  {
    q: '“Betelgeuse is about to explode.”',
    verdict: 'Not soon',
    answer: (
      <>
        Betelgeuse will end as a supernova, but NASA’s page says that is not likely for about another 100,000 years. The sharp dimming of 2019 to 2020 that made headlines was not the start of an explosion: NASA describes it as the
        star blowing a piece of its surface into space. (Experiment 13 of this group is about a supernova that was caught in the act.)
      </>
    ),
  },
  {
    q: '“Astronomers have photographed Betelgeuse’s companion, and it is confirmed.”',
    verdict: 'Not yet',
    answer: (
      <>
        The 2025 picture is, in its authors’ words, “only a 1.5σ detection”, and they say 5σ is usually the accepted level for a robust one. ESO’s July 2026 image is called “the strongest evidence yet”, and ESO says it
        still needs a second look about a year later, on the other side of the star. Several kinds of evidence point the same way, but no one has yet confirmed the companion.
      </>
    ),
  },
  {
    q: '“We know exactly how far away Betelgeuse is.”',
    verdict: 'No',
    answer: (
      <>
        Sources give different distances: this page uses 168 parsecs, about 550 light-years (from the 2020 study the 2025 paper uses); the CfA and the 1996 Hubble page say about 650; NASA’s page says around 700; and an ESA/Hubble
        page says 750. A star that big and variable is hard to measure. Your distance control in Part 2 covers the range, and you saw how the size changes with it.
      </>
    ),
  },
]

function MythQuiz() {
  const [open, setOpen] = useState<boolean[]>(QUIZ.map(() => false))
  return (
    <div>
      {QUIZ.map((item, i) => (
        <div key={item.q} style={{ marginBottom: '0.75rem' }}>
          <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>{item.q}</p>
          {!open[i] ? (
            <button
              type="button"
              className="toggle-button"
              onClick={() => setOpen((o) => o.map((v, j) => (j === i ? true : v)))}
              style={{ padding: '0.35rem 0.9rem', fontSize: '0.875rem' }}
            >
              Show the answer
            </button>
          ) : (
            <p style={{ margin: 0, padding: '0.5rem 0.75rem', borderLeft: `4px solid ${TEAL}`, backgroundColor: 'rgba(45, 212, 191, 0.08)' }}>
              <strong>{item.verdict}.</strong> {item.answer}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

// ---- 2. What each sign shows ----
function SignPicker() {
  const signs = companionSigns()
  const [index, setIndex] = useState(1)
  const s = signs[index]
  const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
  return (
    <div>
      <p style={paragraph}>
        No single sign proves there is a companion. Pick one of the six lines of evidence to see what it measured, how strong its authors say it is, and what it cannot tell you. Mass claims, for comparison:
        about {COMPANION_MASS_CLAIMS.goldberg2024MSini} Suns (a minimum), about {COMPANION_MASS_CLAIMS.howell2025.likeliest} (between {COMPANION_MASS_CLAIMS.howell2025.range[0]} and {COMPANION_MASS_CLAIMS.howell2025.range[1]}),
        “not above about {COMPANION_MASS_CLAIMS.goldberg2025UpperLimit}”, and about {COMPANION_MASS_CLAIMS.eso2026.range[0]} to {COMPANION_MASS_CLAIMS.eso2026.range[1]} (ESO, 2026).
      </p>
      <div>
        {signs.map((sign, i) => (
          <button
            key={sign.id}
            type="button"
            className={`toggle-button${i === index ? ' is-selected' : ''}`}
            onClick={() => setIndex(i)}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.9rem', fontSize: '0.875rem' }}
          >
            {sign.name} ({sign.year})
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Who</th><td style={cell}>{s.who}</td></tr>
          <tr><th style={cell}>What it measured</th><td style={cell}>{s.whatItMeasures}</td></tr>
          <tr><th style={cell}>How strong, in the authors’ words</th><td style={cell}>{s.howStrong}</td></tr>
          <tr><th style={cell}>What it cannot tell you</th><td style={cell}>{s.whatItCannotTell}</td></tr>
          <tr><th style={cell}>Source</th><td style={cell}>{s.source}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

// ---- 3. Two pictures ----
function Figure({ src, alt, width, height, children }: { src: string; alt: string; width: number; height: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-12/${src}`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

function Pictures() {
  return (
    <div>
      <p style={paragraph}>
        These two pictures were kept for after you had guessed. The first one draws the star’s size beside two orbits, which would have answered your first question. The second shows a bright spot that invites you to
        decide whether it is real, which is the question the sigma number answers.
      </p>
      <Figure
        src="hubble-1996-atmosphere-of-betelgeuse-opo9604a.jpg"
        width={1280}
        height={939}
        alt="A poster. At the top left, a square picture of a blurry round blob, bright yellow in the middle and fading through orange to black. Under it, three white bars, labelled Size of Star, Size of Earth's Orbit and Size of Jupiter's Orbit. At the right, a wide view of stars on black, joined by thin lines into the shape of Orion, with one bright star at the upper left marked by four short yellow lines. A caption strip at the bottom reads Atmosphere of Betelgeuse, Alpha Orionis, Hubble Space Telescope, Faint Object Camera."
      >
        <strong>Hubble’s 1996 picture of Betelgeuse: the first direct image of a star other than the Sun.</strong>
        <br />
        <em>
          Credit: Andrea Dupree (Harvard-Smithsonian CfA), Ronald Gilliland (STScI), NASA and ESA, from ESA/Hubble (
          <ExternalLink href="https://esahubble.org/images/opo9604a/">esahubble.org</ExternalLink>
          ), shown unaltered. Released 10 December 1996; the caption strip in the picture is dated 15 January 1996. ESA/Hubble releases its images under a Creative Commons Attribution 4.0 licence (
          <ExternalLink href="https://esahubble.org/copyright/">esahubble.org/copyright</ExternalLink>).
        </em>
        <br />
        <strong>How to read this picture.</strong>
        <br />
        &bull; <strong>The orange and yellow blob (top left)</strong> is Betelgeuse as Hubble’s Faint Object Camera saw it. The observation was in ultraviolet light, which our eyes cannot see, so the colours are chosen for display.
        <br />
        &bull; <strong>The three white bars under it</strong> are drawn to the same scale as the blob. “Size of Star” is the longest. “Size of Jupiter’s Orbit” is shorter, and “Size of Earth’s Orbit” is a short stub.
        <br />
        &bull; <strong>The wide black square on the right</strong> is a view of the sky round Orion. The thin lines join the stars into the Hunter’s shape. Betelgeuse is the bright star at the upper left, marked by four short yellow lines.
        <br />
        &bull; The strip of grey and coloured boxes at the far left edge is part of the original poster; we do not explain it.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the “Size of Star” bar beside the two orbit bars. <strong>What it means:</strong> on the picture’s own scale the star’s bar is the longest of the three, much longer than the bar for Earth’s orbit. (Your Picture 1 drew the same comparison from the star’s angle and distance.)
        <strong> Why it matters:</strong> in 1996 Hubble could make a picture of Betelgeuse itself, not just measure its light. NASA and ESA call it the first direct image of a star other than the Sun.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real Hubble image from 1996, in ultraviolet light, shown in chosen colours. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing; the bars are the scale marks that NASA and ESA drew on the poster. Its own page gives the distance as 650 light-years, where this page uses about 550.
      </Figure>
      <Figure
        src="eso-sphere-betelgeuse-companion-eso2611b.jpg"
        width={1280}
        height={1276}
        alt="A square picture covered in soft yellow and brown ripples on a dark gold background. A white circle sits near the middle with nothing bright in it. Lower left of the circle there is one bright yellow spot with four short white tick marks round it."
      >
        <strong>The newest image of the candidate companion, from ESO’s Very Large Telescope (announced 28 July 2026).</strong> A picture taken with the SPHERE instrument in December 2024, with Betelgeuse’s own light removed by computer.
        <br />
        <em>
          Credit: ESO/M. Montargès et al., from ESO (<ExternalLink href="https://www.eso.org/public/images/eso2611b/">eso.org</ExternalLink>), shown unaltered. ESO releases its images under a Creative Commons Attribution 4.0
          licence (<ExternalLink href="https://www.eso.org/public/outreach/copyright/">eso.org/public/outreach/copyright</ExternalLink>).
        </em>
        <br />
        <strong>How to read this picture.</strong>
        <br />
        &bull; <strong>The white circle in the middle</strong> marks where Betelgeuse itself is. Its glare has been subtracted, so the circle looks nearly empty.
        <br />
        &bull; <strong>The bright spot with four white tick marks (lower left)</strong> is the candidate companion, as marked by the team.
        <br />
        &bull; <strong>The yellow and brown ripples all over the picture</strong> are not stars. They are patterns left over from the telescope and from removing the star’s light, a kind of noise.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the marked spot and the ripples round it. <strong>What it means:</strong> the spot is the brightest thing in its part of the picture, but there are ripples that are bright too, so it takes careful analysis to say how likely the spot is to be real. ESO calls this
        the strongest evidence yet, and also says a second look, about a year later and on the other side of the star, is still needed. <strong>Why it matters:</strong> this is the same difficulty your Picture 3 showed: a real signal and
        noise can look alike, which is what the sigma number measures.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real image from ESO’s VLT/SPHERE, December 2024, processed by the team (the circle marks where Betelgeuse was removed). <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing. It shows neither the star’s surface nor the companion’s size.
        Our sentence about the ripples is our own reading of the picture, not ESO’s caption.
      </Figure>
      <GuideLinks ids={['hubble96', 'esoImage', 'eso']} />
    </div>
  )
}

// ---- 4. The timeline ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {BETELGEUSE_TIMELINE.map((e) => (
        <li key={e.date + e.what} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: e.status === 'happened' ? GUIDE : '#b45309' }}>{e.date}.</strong> {e.status === 'not yet' && <em>(Not yet.) </em>}
          {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
        </li>
      ))}
    </ol>
  )
}

export function BetelgeuseCompanionFieldGuide() {
  return (
    <div id="betelgeuse-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The Betelgeuse field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          For when you want more. It opens after the tutor’s explanation, so nothing here gives away what you were asked to predict. Everything here is as of December 2026, and this is a field that is still moving. A label at the top of
          each section says what it holds: <strong>statements people make</strong>; <strong>figures from this page’s own formulas and the papers it uses</strong>; <strong>pictures with their credits</strong>; <strong>a list made for this
          page</strong>; <strong>what the sources say, in our words</strong>; or <strong>our own explanation</strong>. Every link opens in a new tab and was read on 10 December 2026, the arXiv papers as abstracts and the other pages through a
          summarising tool or in a browser, not word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['nasaStar', 'jpl', 'eso']} />
      </Section>

      <Section n={2} title="What each sign shows">
        <Label kind="page-numbers" />
        <SignPicker />
        <GuideLinks ids={['goldberg', 'howell', 'dupree', 'matthews']} />
      </Section>

      <Section n={3} title="Two pictures kept for now">
        <Label kind="picture" />
        <Pictures />
      </Section>

      <Section n={4} title="What has happened, and what has not">
        <Label kind="sketch" />
        <p style={paragraph}>The papers, the pictures and the announcements, oldest first and not to scale. Each line names the page it comes from. The two lines marked “Not yet” have not happened, as far as we found.</p>
        <Timeline />
        <GuideLinks ids={['jpl', 'cfa', 'eso']} />
      </Section>

      <Section n={5} title="How sure are we?">
        <Label kind="ours" />
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>Strong evidence is not confirmation.</strong> Several different kinds of observation (the long cycle, a faint spot, a wake in the gas, a shape in radio waves, a new image) point to a companion with an orbit of about
          six years. No one of them proves it, and none has yet been confirmed by a second look. The authors of the 2025 picture say 5σ is usually the level astronomers accept for a robust detection; their picture is at 1.5σ.
        </p>
        <p style={paragraph}>
          <strong>What the bodies say.</strong> <strong>The authors of the 2025 picture</strong> call it a probable detection and “only a 1.5σ detection”. <strong>NASA’s release</strong> announced it as a predicted companion that had been found,
          and its page on the star says that an explosion is not expected for about 100,000 years. <strong>ESO</strong> calls its own image the strongest evidence yet, and says a second look is needed. <strong>The CfA</strong> (with ESA/Hubble) reports
          the wake.
        </p>
        <p style={paragraph}>
          <strong>Where the claims disagree.</strong> The mass is the clearest case: about 1.2 Suns, about 1.4 to 2.0, “not above about 1.5” and about 2 to 3 cannot all be right, and we did not find a paper that sets them side by side. That is
          what “still being tested” looks like.
        </p>
      </Section>

      <Section n={6} title="What this guide does not tell you">
        <p style={paragraph}>
          Whether the companion is real; what the ESO paper itself says (we read the release, not the paper); how the star’s distance will be settled; or any result after December 2026. It was written as of December 2026.
        </p>
      </Section>
    </div>
  )
}
