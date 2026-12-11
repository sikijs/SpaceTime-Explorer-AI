import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { FAILED_SUPERNOVA_DATA } from '../physics/failedSupernova'
import { candidateRows, FAILED_SUPERNOVA_TIMELINE, lightTravelMillionYears, surveyCountOutOf100 } from '../physics/failedSupernovaGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 17 in the specification's numbering (the learner's 16): "The vanishing-star field guide", shown after the tutor's explanation so it gives away nothing
// before the learner has guessed (CLAUDE.md §12). Wording: docs/audit/cosmic-horizons/17-reaudit-field-guide-draft.md (owner's "all defaults", 2026-12-11). Numbers come from the
// physics modules (§9). Read on 2026-12-11: the Science paper and the Ohio State page as raw text; the other papers and pages as abstracts or summaries through a tool. The three
// pictures were opened and looked at; the captions describe the files. No licence name is claimed for any picture (NASA's reproduction guidelines; the Caltech/IPAC picture's CC BY 4.0
// and JPL's image-use policy were seen only in summaries). Our own wording, not from a source: the picture remarks marked "ours", quiz readings 2 and 3, the note under the readings
// table, and section 6.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const BASE = import.meta.env.BASE_URL
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
const SUPERSCRIPT = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const pow10 = (n: number) => '10' + String(n).split('').map((c) => SUPERSCRIPT[Number(c)]).join('')

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'quiz' | 'summary' | 'ours' | 'picture' | 'sources' }) {
  const map = {
    quiz: ['Statements people make, checked against the sources', '#b45309'],
    summary: ['What the sources say, in our words', '#0369a1'],
    ours: ['Our own explanation, not a source’s', '#be185d'],
    picture: ['Pictures from NASA, Hubble and Caltech/IPAC, with their credits', '#0f766e'],
    sources: ['What the sources say, side by side', '#0369a1'],
  } as const
  const [text, color] = map[kind]
  return (
    <span style={{ display: 'inline-block', marginBottom: '0.5rem', marginRight: '0.5rem', padding: '0.1rem 0.5rem', fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', backgroundColor: color, borderRadius: '4px' }}>
      {text}
    </span>
  )
}

// ---- the links (pages read on 2026-12-11) ----
interface LinkData {
  href: string
  label: string
  what: string
}
export const VANISHING_STAR_LINKS: Record<string, LinkData> = {
  hubble2017: { href: 'https://science.nasa.gov/missions/hubble/collapsing-star-gives-birth-to-a-black-hole/', label: 'NASA Hubble: a collapsing star gives birth to a black hole (2017)', what: 'the N6946-BH1 star, with Hubble’s before and after pictures (page of 25 May 2017, updated 31 March 2025).' },
  jpl: { href: 'https://www.jpl.nasa.gov/news/archival-data-from-nasas-neowise-tracks-star-turning-into-black-hole/', label: 'NASA JPL: archival data from NEOWISE tracks a star turning into a black hole', what: 'the February 2026 release on the Andromeda star, with the artist’s picture in section 1.' },
  aasnova: { href: 'https://aasnova.org/2026/03/04/black-hole-baby-photos-jwst-and-chandra-observe-m31-2014-ds1/', label: 'AAS Nova: Black Hole Baby Photos', what: 'a summary of the discovery team’s JWST and Chandra paper (March 2026); it is not a summary of the merger papers.' },
  science: { href: 'https://arxiv.org/abs/2410.14778', label: 'De and others, Science (February 2026)', what: 'the discovery paper, for scientists.' },
  apjl: { href: 'https://arxiv.org/abs/2601.05774', label: 'De and others, ApJ Letters (March 2026)', what: 'the team’s JWST and Chandra follow-up, for scientists (abstract read).' },
  beasor: { href: 'https://arxiv.org/abs/2601.05317', label: 'Beasor and others (MNRAS, January 2026)', what: 'the merger reading, for scientists (abstract read).' },
  soker: { href: 'https://arxiv.org/abs/2601.14497', label: 'Soker (Open Journal of Astrophysics, July 2026)', what: 'an argument against the black-hole reading, for scientists (abstract read).' },
  fores: { href: 'https://arxiv.org/abs/2604.05019', label: 'Fores-Toribio and Kochanek (2026)', what: 'how bright each kind of leftover should be, for scientists (abstract read).' },
  neustadt: { href: 'https://arxiv.org/abs/2104.03318', label: 'Neustadt and others (2021)', what: 'the Large Binocular Telescope survey and its count, for scientists.' },
  osu: { href: 'https://news.osu.edu/the-big-star-that-couldnt-become-a-supernova/', label: 'Ohio State University: the big star that couldn’t become a supernova (2017)', what: 'the first candidate, in NGC 6946.' },
  guidelines: { href: 'https://www.nasa.gov/multimedia/guidelines/index.html', label: 'NASA: reproduction guidelines', what: 'the terms NASA’s pictures may be used under.' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={VANISHING_STAR_LINKS[id].href}>{VANISHING_STAR_LINKS[id].label}</ExternalLink>: {VANISHING_STAR_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. Pictures ----
function Figure({ src, alt, width, height, children }: { src: string; alt: string; width: number; height: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img src={`${BASE}images/cosmic-horizons-17/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }} />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

function Pictures() {
  const far = lightTravelMillionYears(candidateRows()[0].distanceMillionLightYears as number)
  return (
    <div>
      <p style={paragraph}>These pictures were kept until now. Each has its credit and a line saying what is real and what is imagined. <strong>None of them is a real photograph of the Andromeda star itself: none was found.</strong> The first two are of a different star.</p>
      <Figure
        src="n6946-bh1-hubble-2007-2015-nasa-esa-kochanek.jpg"
        width={1400}
        height={933}
        alt="Two photographs of the same field of dim blue and orange dots side by side. The left, labelled N6946-BH1 HST WFPC2 2007, shows a bright white star inside a blue circle. The right, labelled N6946-BH1 HST WFC3/UVIS 2015, is sharper and shows the same blue circle with only faint specks inside it."
      >
        <strong>A real star that disappeared.</strong> Two Hubble photographs of the same spot in a galaxy called NGC 6946, {far} million light-years away. In 2007 (left) there is a bright star inside the blue circle. In 2015 (right) it is gone. This is a different star from the one in Andromeda, and it is another candidate for a failed supernova. The 2015 picture is sharper because a newer camera took it, not because anything else changed. (That last remark is ours, from the instrument names printed on the pictures.)
        <br />
        <em>Credit: NASA, ESA, and C. Kochanek (OSU), from NASA’s Hubble page of 2017, shown here at a smaller size.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the blue circle in each picture. <strong>What it means:</strong> the star is there in 2007 and not there in 2015. <strong>Why it matters:</strong> this is what astronomers search for, a star that is simply not there any more, with no supernova seen.
        <br />
        &bull; <strong>Look at</strong> the faint specks left inside the circle in 2015. <strong>What it means:</strong> something still glows a little at the spot. <strong>Why it matters:</strong> a leftover glow is part of what the two sides disagree about for the Andromeda star too. (Ours, from looking at the picture.)
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> two real Hubble photographs. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing. It shows N6946-BH1, not M31-2014-DS1.
      </Figure>
      <Figure
        src="n6946-bh1-artists-strip-nasa-esa-jeffries.jpg"
        width={1400}
        height={560}
        alt="A strip of five panels on black. From the left: a small red-orange ball; an orange-yellow cloud round a small white disc with rings; a bigger, ragged orange and yellow cloud round a white disc with a curved arm; a still bigger cloud; and a large thin red cloud with a bright white disc at its centre."
      >
        <strong>What an artist imagines.</strong> NASA’s artist’s picture of a star ending quietly, from left to right: a red star; then its outer layers puffing out as a cloud; the cloud spreading and thinning as the middle falls in; and, at the right, a small bright disc of glowing gas at the centre, which is what a black hole feeding on gas might look like. No telescope has taken a picture like this. It was drawn for the other star, N6946-BH1. (Our description of the picture, not NASA’s caption.)
        <br />
        <em>Credit: NASA, ESA, and P. Jeffries (STScI).</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the five stages from left to right. <strong>What it means:</strong> the star is shown fading as its cloud spreads out. <strong>Why it matters:</strong> this is the story the black-hole reading tells, in pictures.
        <br />
        &bull; <strong>Look at</strong> the white disc at the centre. <strong>What it means:</strong> the artist’s idea of gas swirling into the new black hole. <strong>Why it matters:</strong> it is <strong>imagined</strong>, and nothing like it has been seen directly.
        <br />
        <strong>Where the picture comes from.</strong> <em>Imagined:</em> all of it. <em>Measured:</em> nothing. <em>Calculated here:</em> nothing.
      </Figure>
      <Figure
        src="m31-2014-ds1-artists-concept-caltech-ipac.jpg"
        width={1024}
        height={576}
        alt="A dark star field with a large, roughly round cloud of red and dark-red gas and dust, wispy and uneven, with a bright white-hot centre and a few pale blue-green patches near the middle."
      >
        <strong>What the discovery team’s idea might look like.</strong> An artist’s picture, released with NASA JPL’s February 2026 announcement, of gas and dust thrown off by the Andromeda star before it faded, with a hot spot at the centre. It shows the discovery team’s reading of the star, a collapse that threw off a cloud of dust. The other team’s reading, two merged stars, would look different. This picture is <strong>imagined</strong>.
        <br />
        <em>Credit: Keith Miller, Caltech/IPAC – SELab, with NASA JPL’s release.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the red cloud round the white centre. <strong>What it means:</strong> the dust the discovery team says hides the star. <strong>Why it matters:</strong> dust is why the star looks faint in visible light but still glows in infrared, which both sides use.
        <br />
        &bull; <strong>Look at</strong> the bright centre. <strong>What it means:</strong> the artist’s hot spot. <strong>Why it matters:</strong> it stands for whatever is left: a black hole feeding on gas, or a dust-covered star. No telescope can tell them apart yet. (Ours.)
        <br />
        <strong>Where the picture comes from.</strong> <em>Imagined:</em> all of it. <em>Measured:</em> nothing. <em>Calculated here:</em> nothing.
      </Figure>
    </div>
  )
}

// ---- 2. Quiz ----
function quiz(): Array<{ q: string; verdict: string; answer: ReactNode }> {
  const d = FAILED_SUPERNOVA_DATA
  const c = surveyCountOutOf100()
  return [
    {
      q: '“A star that dies without a supernova has never been seen.”',
      verdict: 'Partly',
      answer: (
        <>Astronomers have seen stars vanish from their photographs: N6946-BH1 (the first picture above) is one. What no one has seen is the collapse itself, and what each star became is not settled.</>
      ),
    },
    {
      q: '“Astronomers agree what happened to the Andromeda star.”',
      verdict: 'False',
      answer: (
        <>The team that found it says a black hole (<em>Science</em>, February 2026, and a JWST and Chandra paper in March). Two other papers, both published in 2026, read it as two stars that merged. A later 2026 study of how bright each kind of leftover should be (abstract only) favours the black hole.</>
      ),
    },
    {
      q: '“If there is no flash, the star did not collapse.”',
      verdict: 'Not necessarily',
      answer: (
        <>On this page’s own numbers, a push of {pow10(Math.round(Math.log10(d.weakShockErgRange[0])))} to {pow10(Math.round(Math.log10(d.weakShockErgRange[1])))} erg (or weaker) is far too small to throw the outer layers away, so a star can collapse with no flash. Whether this star did is the contested part. (Ours, from this page’s numbers and the discovery team’s papers.)</>
      ),
    },
    {
      q: '“A failed supernova is as common as an ordinary one.”',
      verdict: 'False',
      answer: (
        <>The best published count, from the Large Binocular Telescope survey, is {c.central.toFixed(0)} in 100 massive stars, with a 90 percent range of {c.low.toFixed(0)} to {c.high.toFixed(0)}, and it rests on one clearly detected case.</>
      ),
    },
  ]
}

function MythQuiz() {
  const items = quiz()
  const [open, setOpen] = useState<boolean[]>(items.map(() => false))
  return (
    <div>
      {items.map((item, i) => (
        <div key={item.q} style={{ marginBottom: '0.75rem' }}>
          <p style={{ margin: '0 0 0.25rem', fontWeight: 'bold' }}>{item.q}</p>
          {!open[i] ? (
            <button type="button" className="toggle-button" onClick={() => setOpen((o) => o.map((v, j) => (j === i ? true : v)))} style={{ padding: '0.35rem 0.9rem', fontSize: '0.875rem' }}>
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

export function FailedSupernovaFieldGuide() {
  const d = FAILED_SUPERNOVA_DATA
  const rows = candidateRows()
  return (
    <div id="vanishing-star-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The vanishing-star field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen the evidence and talked it through. This guide is for reading on: more pictures, the other stars that have vanished, what the two sides say, and how sure anyone can be. It opens after the tutor’s explanation, so nothing here gives away what you were asked to predict. Everything is as of December 2026, and this is a field that is still moving. A label on each section says what it holds. Every link opens in a new tab and was read on 11 December 2026, the Science paper and the Ohio State page as text and the other papers and pages as abstracts or through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="Pictures">
        <Label kind="picture" />
        <Pictures />
        <GuideLinks ids={['hubble2017', 'jpl', 'aasnova', 'guidelines']} />
      </Section>

      <Section n={2} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Four things people say. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['science', 'neustadt', 'soker']} />
      </Section>

      <Section n={3} title="The known candidates">
        <Label kind="summary" />
        <p style={paragraph}>Stars that have vanished, or may have. <strong>Every one is a candidate, and none is confirmed.</strong> “Details not read” means this page saw only the name or one line about it.</p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
            <thead>
              <tr><th style={cell}>Star</th><th style={cell}>Where</th><th style={cell}>What happened</th><th style={cell}>Source</th><th style={cell}>How we read it</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <th style={cell}>{r.star}</th>
                  <td style={cell}>{r.where}{r.distanceMillionLightYears !== null ? `, ${r.distanceMillionLightYears} million light-years away` : ''}</td>
                  <td style={cell}>{r.what}</td>
                  <td style={cell}>{r.source}</td>
                  <td style={cell}>{r.readHow}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <GuideLinks ids={['osu', 'neustadt', 'hubble2017']} />
      </Section>

      <Section n={4} title="What has happened, and when">
        <Label kind="summary" />
        <p style={paragraph}>The stars, the papers and the releases, oldest first. Each line names where it comes from and how we read it.</p>
        <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
          {FAILED_SUPERNOVA_TIMELINE.map((e) => (
            <li key={e.sortKey + e.what} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
              <strong style={{ color: GUIDE }}>{e.when}.</strong> {e.what}{' '}
              <span style={{ color: 'var(--text-muted)' }}>({e.source}; read: {e.readHow})</span>
            </li>
          ))}
        </ol>
        <GuideLinks ids={['science', 'apjl', 'beasor']} />
      </Section>

      <Section n={5} title="Two readings side by side">
        <Label kind="sources" />
        <p style={paragraph}>What each side says about the Andromeda star. There is no verdict here.</p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
            <thead>
              <tr><th style={cell}></th><th style={cell}>A black hole formed (the discovery team)</th><th style={cell}>Two stars merged (Beasor and others; Soker)</th></tr>
            </thead>
            <tbody>
              <tr>
                <th style={cell}>What it says the star became</th>
                <td style={cell}>a black hole of about {d.terminalMassSolar} Suns, hidden in a cloud of dust</td>
                <td style={cell}>a dust-covered merged star</td>
              </tr>
              <tr>
                <th style={cell}>Why there was no flash</th>
                <td style={cell}>the push was far too weak to throw the outer layers away ({pow10(47)} to {pow10(48)} erg in <em>Science</em>; about {pow10(46)} erg in the March paper)</td>
                <td style={cell}>a merger can fade a star without a supernova (Beasor: it “also seems to provide a plausible explanation”)</td>
              </tr>
              <tr>
                <th style={cell}>The infrared</th>
                <td style={cell}>about {Math.round(d.jwstFractionOfProgenitor * 100)} percent of the old light left in 2024, with dust hiding the star (AAS Nova, summary)</td>
                <td style={cell}>a luminous mid-infrared source still at the same place (Beasor)</td>
              </tr>
              <tr>
                <th style={cell}>X-rays</th>
                <td style={cell}>none yet; the team says dust hides them, and they should appear in about {d.xrayWaitYears} years (AAS Nova, summary)</td>
                <td style={cell}>none found, which fits a star with no black hole (Beasor)</td>
              </tr>
              <tr>
                <th style={cell}>What the other side replies</th>
                <td style={cell}>dust would hide the X-rays too, so no X-rays is no evidence either way</td>
                <td style={cell}>the black-hole reading needs very little of the bound material to be accreted, and would give about ten times too much radiation (Soker, abstract)</td>
              </tr>
              <tr>
                <th style={cell}>A later check</th>
                <td style={cell} colSpan={2}>a 2026 study of how bright each kind of leftover should be finds merger remnants 10 to 100 times brighter than their stars and failed-supernova remnants about 10 times dimmer (Fores-Toribio and Kochanek, abstract only)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p style={{ ...captionStyle, marginBottom: 0 }}>A later check that favours one side is not a proof. The paper’s abstract is the only part we read, and the two sides are still publishing. (Ours.)</p>
        <GuideLinks ids={['apjl', 'beasor', 'soker', 'fores']} />
      </Section>

      <Section n={6} title="How sure are we?">
        <Label kind="ours" />
        <p style={paragraph}><strong>Strong:</strong> the star brightened a little in the infrared, then faded in visible light, and no bright supernova was seen. Several telescopes agree.</p>
        <p style={paragraph}><strong>Contested:</strong> what it became. Two published merger papers against the discovery team’s black-hole reading and its March follow-up.</p>
        <p style={paragraph}><strong>Open:</strong> how often stars end this way. One survey, one clear detection.</p>
        <p style={paragraph}><strong>Weak links, said plainly:</strong></p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>Every paper was read as an abstract or a summary, apart from the <em>Science</em> paper.</li>
          <li>The {d.xrayWaitYears}-year X-ray figure and the {Math.round(d.jwstFractionOfProgenitor * 100)} percent are from an AAS Nova summary of the team’s paper.</li>
          <li>The push energy has two figures from the same team, and we did not establish whether they measure the same thing.</li>
          <li>NASA JPL’s page was read only as a summary.</li>
        </ul>
        <p style={paragraph}>
          <strong>What would settle it, as questions.</strong> Do X-rays appear in the next decades? Does JWST show the infrared source fade further? Is there a second clear case? No answer is predicted here.
        </p>
      </Section>

      <Section n={7} title="What this guide does not tell you">
        <p style={paragraph}>What the Andromeda star became; how common failed supernovae are; what any paper says beyond its abstract; or any result after December 2026.</p>
      </Section>
    </div>
  )
}
