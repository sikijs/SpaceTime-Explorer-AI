import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { massEstimates, runCatchingASupernova } from '../physics/catchingASupernova'
import { massPickerExtent, massPickerRows, SUPERNOVA_TIMELINE } from '../physics/supernovaGuide'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 13: "The supernova field guide", shown after the tutor's explanation so it gives away nothing before the learner has guessed (CLAUDE.md §12).
// DRAFT wording for the owner's approval: docs/audit/cosmic-horizons/13-reaudit-draft-wording.md, section 5 (outline approved with "all defaults", 2026-12-10). Links were
// read on 2026-12-10 (arXiv abstracts as text; the NASA, Chandra and CERN pages through a summarising tool). The numbers come from the physics modules (CLAUDE.md §9). Our
// own wording, not from a source: the quiz's readings and the "how sure" section. Pattern copied from Cosmic Horizons 9 to 12. No picture: no NASA, ESA or NOIRLab picture of
// SN 2023ixf itself was found in the pass.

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
    picture: ['Pictures from NASA and ESA, with their credits', '#0f766e'],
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
export const SUPERNOVA_LINKS: Record<string, LinkData> = {
  hubble87over: { href: 'https://esahubble.org/images/heic1704b/', label: 'ESA/Hubble: Supernova 1987A over time', what: 'the six-picture montage shown below, with ESA/Hubble’s description (24 February 2017).' },
  hubble87new: { href: 'https://esahubble.org/images/heic1704a/', label: 'ESA/Hubble: New image of SN 1987A', what: 'the wide picture shown below, taken in January 2017.' },
  nasaStar: { href: 'https://science.nasa.gov/universe/stars/', label: 'NASA: Star basics', what: 'how a heavy star’s core collapses and it explodes, leaving a neutron star or a black hole (updated 12 August 2026).' },
  nasaTypes: { href: 'https://science.nasa.gov/universe/stars/types/', label: 'NASA: Star types', what: 'which stars end as a neutron star and which as a black hole (about eight to 20 Suns, and heavier).' },
  chandra: { href: 'https://chandra.harvard.edu/xray_sources/supernovas.html', label: 'Chandra X-ray Observatory: Supernovas and supernova remnants', what: 'the core-collapse story, including the energy carried away by neutrinos (revised 9 November 2026).' },
  cern: { href: 'https://scienceinschool.web.cern.ch/article/2011/neutrinos', label: 'CERN, Science in School: Neutrinos, an introduction', what: 'what a neutrino is, with a short paragraph on SN 1987A. It is an older article (2011).' },
  review: { href: 'https://arxiv.org/abs/2507.08078', label: 'Jacobson-Galán (2025): SN 2023ixf, the closest supernova of the decade', what: 'a review of more than 80 studies of this supernova, for scientists.' },
  icecube: { href: 'https://arxiv.org/abs/2507.07097', label: 'Mand and others (2025): IceCube follow-up of SN 2023ixf', what: 'the search for neutrinos, which found none, with its upper limits, for scientists.' },
  aghaei: { href: 'https://arxiv.org/abs/2608.27468', label: 'Aghaei Abchouyeh and others (2026)', what: 'the gravitational-wave search, for scientists (published in The Astrophysical Journal).' },
  pledger: { href: 'https://arxiv.org/abs/2305.14447', label: 'Pledger and Shara (2023)', what: 'the Hubble pre-explosion image and a mass of about 8 to 10 Suns.' },
  niu: { href: 'https://arxiv.org/abs/2308.04677', label: 'Niu and others (2023)', what: 'a mass of 16.2 to 17.4 Suns, and how much dust matters to the answer.' },
  soraisam: { href: 'https://arxiv.org/abs/2306.10783', label: 'Soraisam and others (2023)', what: 'the star’s infrared pulsing and a mass of 20 ± 4 Suns.' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={SUPERNOVA_LINKS[id].href}>{SUPERNOVA_LINKS[id].label}</ExternalLink>: {SUPERNOVA_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. Myth, fact or still a mystery? ----
function quiz(): Array<{ q: string; verdict: string; answer: ReactNode }> {
  const r = runCatchingASupernova()
  const estimates = massEstimates()
  const low = Math.min(...estimates.map((e) => e.lowSolar))
  const high = Math.max(...estimates.map((e) => e.highSolar))
  return [
    {
      q: '“A supernova is mostly a flash of light.”',
      verdict: 'No',
      answer: (
        <>
          On this page’s numbers the collapse frees about {r.collapseErg.toExponential(1).replace('e+', ' × 10^')} erg. The light we see is about 1 part in {Math.round(r.lightOneIn).toLocaleString('en-US')} of it, and the motion of the
          blown-off gas about 1 part in {Math.round(r.gasMotionOneIn).toLocaleString('en-US')}. Nearly all the rest leaves as neutrinos, particles that pass through almost everything, which is how the sources say it works (the
          Chandra page: “enormous energy in the form of neutrinos”).
        </>
      ),
    },
    {
      q: '“Astronomers know how heavy the star was.”',
      verdict: 'No',
      answer: (
        <>
          The seven estimates in Picture 1 run from about {low} to about {high} times the Sun’s mass, and they do not all overlap. A 2026 study says dust round the star could have made the lower, brightness-based masses too low, and the
          study’s own two methods disagree. This is what “contested” means in the status label.
        </>
      ),
    },
    {
      q: '“Neutrinos from SN 2023ixf were detected.”',
      verdict: 'No, as far as the sources we read say',
      answer: (
        <>
          The IceCube team searched and found none: its results are “consistent with background expectations”, with upper limits. The energy-going-to-neutrinos story rests on theory and on one earlier supernova, SN 1987A, whose neutrinos
          were detected in 1987. New models (October 2026) predict what IceCube and KM3NeT might see from supernovas like this one, but a prediction is not a detection.
        </>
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

// ---- 2. What each team found ----
// Short names for the two 2026-study rows, so that their labels fit beside the bars.
const SHORT_LABELS: Record<string, string> = { dust2026light: '2026 dust study: light', dust2026spectra: '2026 dust study: spectra' }

function MassPicker() {
  const rows = massPickerRows()
  const ext = massPickerExtent()
  const [index, setIndex] = useState(0)
  const r = rows[index]
  const W = 560
  const left = 160
  const right = 20
  const scale = (v: number) => left + ((v - 0) / (Math.ceil(ext.highSolar / 5) * 5 - 0)) * (W - left - right)
  const axisMax = Math.ceil(ext.highSolar / 5) * 5
  const rowH = 20
  const H = rows.length * rowH + 34
  const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }
  return (
    <div>
      <p style={paragraph}>
        Nine published ranges for how heavy the star was, in times the Sun’s mass. The bars are drawn to one scale. Pick one to see how it was worked out and how we read it.
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: '640px', display: 'block', marginBottom: '0.5rem' }} role="img" aria-label={`Nine published ranges for the star's mass, from ${ext.lowSolar} to ${ext.highSolar} solar masses; the picked one is highlighted.`}>
        {[0, 5, 10, 15, 20, 25].filter((t) => t <= axisMax).map((t) => (
          <g key={t}>
            <line x1={scale(t)} x2={scale(t)} y1={4} y2={H - 24} stroke="#64748b" strokeWidth={0.5} opacity={0.5} />
            <text x={scale(t)} y={H - 10} fontSize={10} textAnchor="middle" fill="#94a3b8">{t}</text>
          </g>
        ))}
        <text x={left + (W - left - right) / 2} y={H - 0} fontSize={10} textAnchor="middle" fill="#94a3b8">times the Sun’s mass</text>
        {rows.map((row, i) => {
          const y = 6 + i * rowH
          const x1 = scale(row.lowSolar)
          const x2 = Math.max(scale(row.highSolar), x1 + 4)
          const picked = i === index
          return (
            <g key={row.id} onClick={() => setIndex(i)} style={{ cursor: 'pointer' }}>
              <text x={left - 6} y={y + 10} fontSize={9.5} textAnchor="end" fill={picked ? '#a78bfa' : '#94a3b8'} fontWeight={picked ? 'bold' : 'normal'}>
                {SHORT_LABELS[row.id] ?? row.who}
              </text>
              <rect x={x1} y={y + 2} width={x2 - x1} height={11} rx={3} fill={picked ? '#a78bfa' : '#38bdf8'} opacity={picked ? 1 : 0.6} />
            </g>
          )
        })}
      </svg>
      <div>
        {rows.map((row, i) => (
          <button
            key={row.id}
            type="button"
            className={`toggle-button${i === index ? ' is-selected' : ''}`}
            onClick={() => setIndex(i)}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.35rem 0.8rem', fontSize: '0.8125rem' }}
          >
            {row.who.replace('The 2026 dust study (A&A): ', '2026 dust study: ')} ({row.year})
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Who</th><td style={cell}>{r.who}, {r.year}</td></tr>
          <tr><th style={cell}>The mass they give</th><td style={cell}>{r.lowSolar === r.highSolar ? `about ${r.lowSolar}` : `${r.lowSolar} to ${r.highSolar}`} times the Sun’s mass</td></tr>
          <tr><th style={cell}>How they worked it out</th><td style={cell}>{r.method}</td></tr>
          <tr><th style={cell}>How we read it</th><td style={cell}>{r.howRead === 'abstract read' ? 'The paper’s abstract, read as text.' : 'Seen in a summary only; not read at its own paper.'}{r.note ? ` ${r.note}` : ''}</td></tr>
        </tbody>
      </table>
    </div>
  )
}

// ---- 3. SN 1987A: two pictures ----
function Figure({ src, alt, width, height, children }: { src: string; alt: string; width: number; height: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-13/${src}`}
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

function Sn1987aPictures() {
  return (
    <div>
      <p style={paragraph}>
        SN 1987A is the one earlier supernova whose neutrinos were detected, and one of the brightest supernovas of the last 400 years, in a small neighbouring galaxy about 170,000 light-years away (ESA/Hubble). Hubble has been watching what is left of it
        since soon after its own launch in 1990. These pictures are not of SN 2023ixf, but they show what a supernova does to the gas round it, long after the first flash.
      </p>
      <Figure
        src="sn1987a-over-time-hubble-heic1704b.jpg"
        width={1280}
        height={664}
        alt="Six small pictures in two rows of three, each labelled with a year: 1994, 1998, 2003, 2007, 2012 and 2016. Each shows an oval ring of orange and white blobs round a dark middle with a hazy purple glow. In 1994 the ring is faint orange with one bright spot at the lower right; in later years more and more bright white spots light up round the whole ring."
      >
        <strong>Supernova 1987A over time, 1994 to 2016.</strong>
        <br />
        <em>
          Credit: NASA, ESA, and R. Kirshner (Harvard-Smithsonian Center for Astrophysics and Gordon and Betty Moore Foundation) and P. Challis (Harvard-Smithsonian Center for Astrophysics), from ESA/Hubble (
          <ExternalLink href="https://esahubble.org/images/heic1704b/">esahubble.org</ExternalLink>
          ), 24 February 2017, shown unaltered. ESA/Hubble releases its images under a Creative Commons Attribution 4.0 licence (
          <ExternalLink href="https://esahubble.org/copyright/">esahubble.org/copyright</ExternalLink>).
        </em>
        <br />
        <strong>How to read this picture.</strong> It is a montage of six Hubble pictures of the same spot, one for each year printed in its corner.
        <br />
        &bull; <strong>The oval ring</strong> is a ring of gas, about one light-year across, which ESA/Hubble says the star probably shed about 20,000 years before it exploded.
        <br />
        &bull; <strong>The bright white spots on the ring</strong> are places where the blast has hit the gas and heated it so that it glows. There are few in 1994 and many by 2016.
        <br />
        &bull; <strong>The hazy purple glow in the middle</strong> is the debris of the explosion itself.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the ring from the first picture to the last. <strong>What it means:</strong> as the shock wave from the explosion reached the gas the star had shed long before, it lit up spot after spot. <strong>Why it matters:</strong> gas that a star sheds
        before it explodes is a record of what it was doing in its last stage. For SN 2023ixf the shed gas was thrown off in the last few years, not thousands of years before, and why the star did that is still an open question on this page.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> six real Hubble images, taken between 1994 and 2016. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing. It is a different supernova, in a different galaxy, and it shows no neutrinos.
      </Figure>
      <Figure
        src="sn1987a-hubble-2017-heic1704a.jpg"
        width={1280}
        height={1405}
        alt="A crowded field of thousands of small stars, white, blue and orange, on a background of large red and orange clouds of gas. Near the middle of the picture is a tiny bright ring with a few blue-white stars close beside it."
      >
        <strong>Supernova 1987A in its surroundings, January 2017.</strong>
        <br />
        <em>
          Credit: NASA, ESA, and R. Kirshner (Harvard-Smithsonian Center for Astrophysics and Gordon and Betty Moore Foundation) and P. Challis (Harvard-Smithsonian Center for Astrophysics), from ESA/Hubble (
          <ExternalLink href="https://esahubble.org/images/heic1704a/">esahubble.org</ExternalLink>
          ), 24 February 2017, shown unaltered, under the same Creative Commons Attribution 4.0 licence.
        </em>
        <br />
        <strong>How to read this picture.</strong> A wide view taken with Hubble’s Wide Field Camera 3 in January 2017.
        <br />
        &bull; <strong>The tiny ring near the middle</strong> is SN 1987A, the remnant of the supernova. ESA/Hubble says it sits “amidst a backdrop of stars”.
        <br />
        &bull; <strong>The red clouds</strong> are glowing hydrogen gas, as ESA/Hubble describes them. The colours of the many stars were added from other Hubble observations.
        <br />
        &bull; <strong>The thousands of dots</strong> are stars.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> how small the ring is among the stars. <strong>What it means:</strong> the ring in the montage above is only about one light-year across, tiny against its surroundings. <strong>Why it matters:</strong> a supernova’s afterglow can be watched
        for decades, which is what astronomers have begun to do with SN 2023ixf too (our own link).
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real Hubble image from January 2017, with star colours added from other Hubble observations, as ESA/Hubble says. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
      </Figure>
    </div>
  )
}

// ---- 4. The timeline ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {SUPERNOVA_TIMELINE.map((e) => (
        <li key={e.date + e.what} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: e.status === 'happened' ? GUIDE : '#b45309' }}>{e.date}.</strong> {e.status === 'not yet' && <em>(Not yet.) </em>}
          {e.what} <span style={{ color: 'var(--text-muted)' }}>({e.source})</span>
        </li>
      ))}
    </ol>
  )
}

export function CatchingASupernovaFieldGuide() {
  return (
    <div id="supernova-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The supernova field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          For when you want more. It opens after the tutor’s explanation, so nothing here gives away what you were asked to predict. Everything here is as of December 2026, and this is a field that is still moving. A label at the top of each
          section says what it holds: <strong>statements people make</strong>; <strong>figures from this page’s own formulas and the papers it uses</strong>; <strong>pictures with their credits</strong>; <strong>a list made for this page</strong>; <strong>what the sources say, in our
          words</strong>; or <strong>our own explanation</strong>. Every link opens in a new tab and was read on 10 December 2026, the arXiv papers as abstracts and the other pages through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Three things people say. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['chandra', 'icecube', 'review']} />
      </Section>

      <Section n={2} title="What each team found">
        <Label kind="page-numbers" />
        <MassPicker />
        <GuideLinks ids={['pledger', 'niu', 'soraisam']} />
      </Section>

      <Section n={3} title="The one supernova whose neutrinos we caught">
        <Label kind="picture" />
        <Sn1987aPictures />
        <GuideLinks ids={['hubble87over', 'hubble87new', 'cern']} />
      </Section>

      <Section n={4} title="What has happened, and what has not">
        <Label kind="sketch" />
        <p style={paragraph}>The explosion, the papers and the searches, oldest first and not to scale. Each line names the page it comes from. The two lines marked “Not yet” have not happened, as far as we found.</p>
        <Timeline />
        <GuideLinks ids={['review', 'icecube', 'aghaei']} />
      </Section>

      <Section n={5} title="How sure are we?">
        <Label kind="ours" />
        <p style={paragraph}>
          <strong>Strong evidence that a red supergiant exploded.</strong> The star was photographed before it blew up, and the first spectra showed gas it had shed. <strong>Strong evidence that nearly all the energy leaves as neutrinos,
          from theory and from SN 1987A</strong>, but none were reported from SN 2023ixf itself, so this page’s energy shares are worked out, not measured. <strong>Contested: the star’s mass.</strong> The estimates come from different methods
          and do not agree, and dust may have biased the lower ones. <strong>Open: why the star shed so much gas in its last years.</strong>
        </p>
        <p style={paragraph}>
          <strong>Three weak links, said plainly.</strong>
        </p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>The mass table includes three estimates (Van Dyk, Jencson and Qin) that we saw only in a summary, and the 2026 dust study, which we saw only in a search result’s abstract.</li>
          <li>The energy of the collapse (about 4 × 10⁴⁶ joules) is a simple estimate for a neutron star of a chosen mass and size, not a measured number.</li>
          <li>The visible light (1 part in about {Math.round(runCatchingASupernova().lightOneIn).toLocaleString('en-US')}) is the low end of a published range for supernovas in general; this supernova’s own value was not read.</li>
        </ul>
      </Section>

      <Section n={6} title="What the sources say">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>NASA’s star pages</strong> say a heavy star’s iron core collapses, rebounds and explodes, and that stars of about eight to 20 Suns leave a neutron star, with heavier ones leaving black holes. <strong>The Chandra page</strong> says
          the energy of the collapse mostly goes out as neutrinos. <strong>The 2025 review</strong> (Jacobson-Galán) gathers more than 80 studies and calls this “the closest supernova in the last decade”; the explosion was on 18 May 2023, about 6.85
          megaparsecs away. <strong>IceCube</strong> found no neutrinos from it. <strong>The August 2026 analysis</strong> found no gravitational-wave signal and reads that as no black hole forming, consistent with a neutron star and with the
          “below about 20 Suns” that light-based estimates give.
        </p>
        <GuideLinks ids={['nasaStar', 'nasaTypes', 'cern']} />
      </Section>

      <Section n={7} title="What this guide does not tell you">
        <p style={paragraph}>
          How heavy the star was; whether its place has been photographed again and the star is gone; any neutrino detection from this supernova; what the 2026 dust study says in full (we did not read it); or any result after December 2026. It
          was written as of December 2026.
        </p>
      </Section>
    </div>
  )
}
