import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { pickerRows, shellWorkedMoment, WHITE_DWARF_TIMELINE } from '../physics/whiteDwarfGuide'
import { WHITE_DWARF_EXPLOSION } from '../physics/whiteDwarfExplosion'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 14: "The white dwarf field guide", shown after the tutor's explanation so it gives away nothing before the learner has guessed (CLAUDE.md §12).
// Wording: docs/audit/cosmic-horizons/14-reaudit-field-guide-draft.md (owner's "build the guide", 2026-12-11). Numbers come from the physics modules (§9). Read on 2026-12-11:
// the 2025 paper in full except its last 330 characters, the arXiv papers as abstracts, the NASA and ESO pages through a summarising tool. The two ESO pictures were opened and
// looked at; ESO's own caption says the orange is hydrogen (H alpha) and the blue is calcium, so the caption says that (the draft's guess, "the outer edge", is dropped).
// Our own wording, not from a source: the quiz's readings 2 and 3, section 5's closing line and section 6.

const GUIDE = '#7c3aed'
const TEAL = '#2dd4bf'
const BASE = import.meta.env.BASE_URL
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const cell = { padding: '0.45rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }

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

function Label({ kind }: { kind: 'page-numbers' | 'quiz' | 'summary' | 'ours' | 'picture' | 'sources' }) {
  const map = {
    'page-numbers': ['Figures from this page’s own formulas and the papers it uses', '#7c3aed'],
    quiz: ['Statements people make, checked against the sources', '#b45309'],
    summary: ['What the sources say, in our words', '#0369a1'],
    ours: ['Our own explanation, not a source’s', '#be185d'],
    picture: ['Pictures from ESO, with their credits', '#0f766e'],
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
export const WHITE_DWARF_LINKS: Record<string, LinkData> = {
  eso: { href: 'https://www.eso.org/public/news/eso2511/', label: 'ESO: Double detonation, new image shows remains of star destroyed by pair of explosions', what: 'the release of 2 July 2025, with both pictures below.' },
  eso2511a: { href: 'https://www.eso.org/public/images/eso2511a/', label: 'ESO: VLT image of a double-detonation supernova', what: 'the first picture below, with ESO’s own caption.' },
  eso2511b: { href: 'https://www.eso.org/public/images/eso2511b/', label: 'ESO: Distribution of calcium around SNR 0509-67.5', what: 'the second picture below, with ESO’s own caption.' },
  esoCopyright: { href: 'https://www.eso.org/public/outreach/copyright/', label: 'ESO: usage of images', what: 'the terms the pictures are used under.' },
  das: { href: 'https://doi.org/10.1038/s41550-025-02589-5', label: 'Das and others (2025), Nature Astronomy', what: 'the two shells and the matching simulation, for scientists.' },
  mandal: { href: 'https://arxiv.org/abs/2509.02422', label: 'Mandal and others (2025, revised 2026)', what: 'a core of about 1 Sun and a helium layer above 0.05 Suns, for scientists.' },
  soker25: { href: 'https://arxiv.org/abs/2503.04709', label: 'Soker (2025)', what: 'a different reading of the two shells, for scientists.' },
  das26: { href: 'https://arxiv.org/abs/2608.11978', label: 'Das and others (August 2026), double degenerate merger', what: 'a companion white dwarf of about 0.6 Suns, for scientists (abstract read).' },
  clumps: { href: 'https://arxiv.org/abs/2608.17465', label: 'Das and others (August 2026), ejecta clumps', what: 'lumps in the gas, for scientists (abstract read).' },
  soker26: { href: 'https://arxiv.org/abs/2608.18196', label: 'Soker (August 2026)', what: 'an explosion inside an old planetary nebula, for scientists (abstract read).' },
  nasaHubble: { href: 'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-stellar-explosions/', label: 'NASA Hubble: Stellar explosions', what: 'Type Ia supernovae as “standard candles” (page of June 2026).' },
  nasaRemnant: { href: 'https://science.nasa.gov/asset/hubble/supernova-remnant-0509-675/', label: 'NASA Hubble: Supernova Remnant 0509-67.5 (2010)', what: 'a 2010 reading of this remnant, from before the 2025 result.' },
  cosmicTimes: { href: 'https://imagine.gsfc.nasa.gov/educators/programs/cosmictimes/online_edition/1993/foolproof.html', label: 'NASA Cosmic Times 1993: Fool-proofing galactic candles', what: 'why Type Ia brightness is corrected for how fast each one fades (a historical page).' },
  imagineWD: { href: 'https://imagine.gsfc.nasa.gov/science/objects/dwarfs2.html', label: 'NASA Imagine the Universe: White dwarf stars', what: 'a typical white dwarf, its size and its density.' },
  imagineSNR: { href: 'https://imagine.gsfc.nasa.gov/science/objects/supernova_remnants.html', label: 'NASA Imagine the Universe: Supernova remnants', what: 'what a remnant is and how it ages.' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={WHITE_DWARF_LINKS[id].href}>{WHITE_DWARF_LINKS[id].label}</ExternalLink>: {WHITE_DWARF_LINKS[id].what}
          </li>
        ))}
      </ul>
    </div>
  )
}

// ---- 1. The two shells at last ----
function EsoFigure({ src, alt, width, height, children }: { src: string; alt: string; width: number; height: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img src={`${BASE}images/cosmic-horizons-14/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }} />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

function TwoShells() {
  const w = shellWorkedMoment()
  const f = (x: number, digits = 2) => x.toFixed(digits)
  return (
    <div>
      <p style={paragraph}>These two pictures were kept back until now, because they show the answer to what you were asked about. Both are ESO’s, from the release of 2 July 2025.</p>
      <EsoFigure
        src="eso2511a-vlt-double-detonation.jpg"
        width={1280}
        height={853}
        alt="A round glowing cloud in the middle of a black field of small stars. It has a bright orange rim, thicker on the right-hand side, and a blue inside speckled with dark dots and a dark middle."
      >
        <strong>The remnant seen with ESO’s Very Large Telescope.</strong> ESO’s caption says the instrument, MUSE, maps the different chemical elements, shown here in different colours: <strong>calcium is blue</strong>, arranged in two concentric shells, and <strong>hydrogen (H alpha) is orange</strong>. The stars behind are from a Hubble picture.
        <br />
        <em>Credit: ESO/P. Das et al. Background stars (Hubble): K. Noll et al. (<ExternalLink href="https://www.eso.org/public/images/eso2511a/">eso.org</ExternalLink>), 2 July 2025, shown unaltered. ESO’s images may be used under a Creative Commons Attribution 4.0 licence with the credit shown in full (<ExternalLink href="https://www.eso.org/public/outreach/copyright/">eso.org/public/outreach/copyright</ExternalLink>).</em>
        <br />
        <strong>How to read this picture.</strong>
        <br />
        &bull; <strong>The blue</strong> is calcium gas, and <strong>the orange</strong> is hydrogen gas, as ESO says.
        <br />
        &bull; <strong>The black field with small dots</strong> is the sky, with ordinary stars.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the blue inside the orange. <strong>What it means:</strong> the calcium is a lumpy glow with a thicker patch on the right, 300 to 350 years after the explosion. <strong>Why it matters:</strong> a real remnant is messy, so the two shells are found from many measurements round the ring, not seen by eye in one picture. The next picture marks them.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> ESO’s Very Large Telescope with the MUSE instrument, and Hubble for the stars; colours are chosen by the team. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
      </EsoFigure>
      <EsoFigure
        src="eso2511b-calcium-two-shells.jpg"
        width={1280}
        height={1288}
        alt="A blue ring of glowing gas on a black background, patchy, with a dark middle and a brighter blue patch at the lower right. On the left, two white dashed arcs, one just inside the other, follow the ring's edge."
      >
        <strong>Only the calcium, with the two shells marked.</strong> ESO’s caption says the overlaid curves outline two concentric shells of calcium that were ejected in two separate detonations when the star died several hundred years ago.
        <br />
        <em>Credit: ESO/P. Das et al. (<ExternalLink href="https://www.eso.org/public/images/eso2511b/">eso.org</ExternalLink>), 2 July 2025, shown unaltered, under the same terms.</em>
        <br />
        <strong>How to read this picture.</strong>
        <br />
        &bull; <strong>The blue ring</strong> is calcium gas. <strong>The two white dashed arcs</strong> on the left outline the two shells: the inner one at {WHITE_DWARF_EXPLOSION.innerShellPc} parsecs from the centre and the outer one at {WHITE_DWARF_EXPLOSION.outerShellPc}, in the paper. <strong>The dark middle</strong> has little calcium glowing.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the two dashed arcs, one just inside the other. <strong>What it means:</strong> there are two separate layers of calcium, not one. <strong>Why it matters:</strong> two separate shells is what a double detonation is predicted to leave, and it is the pattern the 2025 team found.
        <br />
        &bull; <strong>Look at</strong> the dark middle. <strong>What it means:</strong> little calcium glows near the centre. <strong>Why it matters:</strong> the glow comes from gas the returning shock has heated, so it sits in the outer parts.
        <br />
        <strong>A worked moment (numbers from this page’s module).</strong> The shells are {WHITE_DWARF_EXPLOSION.innerShellPc} and {WHITE_DWARF_EXPLOSION.outerShellPc} parsecs out, which is {f(w.innerLightYears)} and {f(w.outerLightYears)} light-years. The gap is {f(w.gapPc)} parsecs, about {f(w.gapLightYears)} light-years: light covers it in a little over a year. A shell that travelled {f(w.innerLightYears)} light-years in {w.ageYears} years has averaged {f(w.innerLightYears)} ÷ {w.ageYears} = {f(w.fractionOfLightSpeed, 4)} of the speed of light, about {Math.round(w.speedKmS).toLocaleString('en-US')} km/s.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> ESO’s Very Large Telescope with MUSE; the dashed arcs are drawn by the team. <em>Calculated here:</em> the light-year and speed figures in the worked moment. <em>Imagined:</em> nothing.
      </EsoFigure>
    </div>
  )
}

// ---- 2. Myth quiz ----
const QUIZ: Array<{ q: string; verdict: string; answer: ReactNode }> = [
  {
    q: '“Every Type Ia supernova happens when a white dwarf reaches 1.4 Suns.”',
    verdict: 'That was the textbook story, and it is not the whole story for this remnant',
    answer: (
      <>NASA still describes it (“approach a mass of 1.4 times that of the Sun”, Imagine the Universe). In this one remnant, simulations that match the shells give a white dwarf of about 1 Sun. How many others exploded below the limit is open.</>
    ),
  },
  {
    q: '“Scientists have proved that Type Ia supernovae explode by a double detonation.”',
    verdict: 'Partly',
    answer: (
      <>ESO’s release says “at least some” do. For this remnant the evidence is strong, but other readings of the same shells exist, and nobody has counted how many remnants look like it. (Our reading.)</>
    ),
  },
  {
    q: '“Nobody has questioned the 2025 result.”',
    verdict: 'False',
    answer: (
      <>Soker’s papers (2025 and August 2026) read the shells differently (instabilities in another kind of explosion; an explosion inside an old planetary nebula), and the same team’s August 2026 paper adds a second white dwarf of about 0.6 Suns, which is a merger. (Our reading of the abstracts.)</>
    ),
  },
  {
    q: '“Type Ia supernovae are all exactly equally bright.”',
    verdict: 'Close, not exact',
    answer: (
      <>NASA Hubble’s page (June 2026) says they “release the same amount of energy every time”, which is why they are used as “standard candles”. A 1993 NASA page notes that their brightness is not exactly uniform and that astronomers correct for how fast each one fades. Both pages were read through a summarising tool, and the 1993 page is historical.</>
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

// ---- 3. Mass picker ----
function MassPicker() {
  const rows = pickerRows()
  const [index, setIndex] = useState(2)
  const r = rows[index]
  const W = 560
  const left = 190
  const right = 20
  const axisMax = 1.5
  const scale = (v: number) => left + (v / axisMax) * (W - left - right)
  const rowH = 22
  const H = rows.length * rowH + 34
  const fill = (kind: string, picked: boolean) => (picked ? '#a78bfa' : kind === 'limit' ? '#ef4444' : kind === 'model' || kind === 'analysis' ? '#facc15' : '#38bdf8')
  return (
    <div>
      <p style={paragraph}>Seven weights, in times the Sun’s mass, drawn to one scale. The bars show the weight; pick one to see how big a white dwarf of that weight is (from the formula of Black Holes Experiment 9) and where the weight comes from. Yellow bars are the two published analyses of this remnant, and the red bar is the limit this page’s formula uses.</p>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: '640px', display: 'block', marginBottom: '0.5rem' }} role="img" aria-label="Seven white dwarf weights from 0.6 to 1.44 Suns, drawn as bars on one scale">
        {[0, 0.5, 1, 1.5].map((t) => (
          <g key={t}>
            <line x1={scale(t)} x2={scale(t)} y1={4} y2={H - 24} stroke="#64748b" strokeWidth={0.5} opacity={0.5} />
            <text x={scale(t)} y={H - 10} fontSize={10} textAnchor="middle" fill="#94a3b8">{t}</text>
          </g>
        ))}
        <text x={left + (W - left - right) / 2} y={H} fontSize={10} textAnchor="middle" fill="#94a3b8">times the Sun’s mass</text>
        {rows.map((row, i) => {
          const y = 6 + i * rowH
          return (
            <g key={row.id} onClick={() => setIndex(i)} style={{ cursor: 'pointer' }}>
              <text x={left - 6} y={y + 11} fontSize={9.5} textAnchor="end" fill={i === index ? '#a78bfa' : '#94a3b8'} fontWeight={i === index ? 'bold' : 'normal'}>{row.label}</text>
              <rect x={left} y={y + 2} width={scale(row.massSolar) - left} height={12} rx={3} fill={fill(row.kind, i === index)} opacity={i === index ? 1 : 0.7} />
            </g>
          )
        })}
      </svg>
      <div>
        {rows.map((row, i) => (
          <button key={row.id} type="button" className={`toggle-button${i === index ? ' is-selected' : ''}`} onClick={() => setIndex(i)} style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.35rem 0.8rem', fontSize: '0.8125rem' }}>
            {row.massSolar.toFixed(row.massSolar === 1.055 ? 3 : 2)}: {row.label}
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Weight</th><td style={cell}>{r.massSolar.toFixed(r.massSolar === 1.055 ? 3 : 2)} times the Sun’s mass ({r.kind === 'model' ? 'a model value' : r.kind === 'analysis' ? 'from a published analysis' : r.kind === 'limit' ? 'the limit in this page’s formula' : 'for scale'})</td></tr>
          <tr><th style={cell}>Where it comes from</th><td style={cell}>{r.source}</td></tr>
          <tr><th style={cell}>Size</th><td style={cell}>{r.radiusKm === null ? 'The formula gives no size at the limit: it goes to zero there.' : `a radius of about ${(Math.round(r.radiusKm / 10) * 10).toLocaleString('en-US')} km, which is ${r.radiusEarths!.toFixed(2)} of the Earth’s radius`}</td></tr>
          <tr><th style={cell}>Below the limit by</th><td style={cell}>{r.gapBelowLimitSolar === null ? 'it is the limit' : `${r.gapBelowLimitSolar.toFixed(3)} times the Sun’s mass`}</td></tr>
        </tbody>
      </table>
      <p style={{ ...captionStyle, marginBottom: 0 }}>The size formula is a fit approved in Black Holes Experiment 9. It is within about 3 percent up to 1.2 Suns and 7 percent up to 1.35, so it is roughest near the limit. No bar is “the right answer”, and none is marked as your guess.</p>
    </div>
  )
}

// ---- 4. Timeline ----
function Timeline() {
  return (
    <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
      {WHITE_DWARF_TIMELINE.map((e) => (
        <li key={e.sortKey} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
          <strong style={{ color: GUIDE }}>{e.when}.</strong> {e.what}{' '}
          <span style={{ color: 'var(--text-muted)' }}>({e.source}; read: {e.readHow})</span>
        </li>
      ))}
    </ol>
  )
}

// ---- 7. Where sources differ ----
const DISAGREE: Array<[string, string, string, string]> = [
  ['The helium layer’s weight', '0.027 Suns (Das and others 2025, model)', 'above 0.05 Suns (Mandal and others 2026)', 'both shown, labelled as model and analysis'],
  ['The limit', '1.4 Suns (NASA, Chandra)', '1.44 (this page’s formula)', 'the page says “about 1.4”; the formula uses 1.44, as Black Holes 9 does'],
  ['The remnant’s age', '300 to 350 years (Das and others)', '“about 400 years ago” (NASA, 2010)', 'the paper’s, which is newer'],
  ['The remnant’s size', 'not given as a number in the paper text read', '23 light-years across (NASA, 2010)', 'not used in a calculation'],
  ['The distance', 'about 160,000 light-years (NASA, ESO, Chandra pages)', '150,000 (ESA/Hubble)', 'the page says “150,000 to 160,000”'],
]

export function WhiteDwarfExplosionFieldGuide() {
  return (
    <div id="white-dwarf-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The white dwarf field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen the evidence and talked it through. This guide is for reading on: the pictures that were kept back, what other scientists have written since, and how sure anyone can be. It opens after the tutor’s explanation, so nothing here gives away what you were asked to predict. Everything here is as of December 2026, and this is a field that is still moving. A label on each section says what it holds. Every link opens in a new tab and was read on 11 December 2026, the arXiv papers as abstracts and the other pages through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="The two shells at last">
        <Label kind="picture" />
        <TwoShells />
        <GuideLinks ids={['eso', 'eso2511a', 'eso2511b', 'esoCopyright']} />
      </Section>

      <Section n={2} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Four things people say. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['nasaHubble', 'cosmicTimes', 'eso']} />
      </Section>

      <Section n={3} title="How big is a white dwarf of each weight?">
        <Label kind="page-numbers" />
        <MassPicker />
        <GuideLinks ids={['imagineWD', 'das', 'mandal']} />
      </Section>

      <Section n={4} title="What has happened, and when">
        <Label kind="summary" />
        <p style={paragraph}>The papers and pictures about this remnant, oldest first. Each line names where it comes from and how we read it. The 2010 line is a reading from before the 2025 result.</p>
        <Timeline />
        <GuideLinks ids={['nasaRemnant', 'das', 'soker25']} />
      </Section>

      <Section n={5} title="What the August 2026 papers add">
        <Label kind="summary" />
        <p style={paragraph}>
          <strong>A second white dwarf.</strong> The same team’s deeper data show iron gas moving at about 1,000 km/s and a flattened patch in the ejecta, which they read as the pull of a companion white dwarf of about 0.6 Suns present at the explosion. That would make the pair two white dwarfs that merged. The abstract does not say whether this changes the double-detonation reading, and the 2025 paper itself mentions a merger case (“quadruple detonation”) in which the companion also explodes. <em>(Abstract read only.)</em>
        </p>
        <p style={paragraph}>
          <strong>Soker’s second reading.</strong> He reads the remnant as an explosion inside an old planetary nebula (the cloud a star like the Sun sheds as it becomes a white dwarf), with no companion needed, and reads the iron motion as a lopsided explosion. <em>(Abstract read only.)</em>
        </p>
        <p style={paragraph}>
          <strong>Lumps.</strong> The gas is clumpy, mostly from instabilities as the returning shock passes through it. The paper gives no new weight and says nothing about the two shells. <em>(Abstract read only.)</em>
        </p>
        <p style={paragraph}><em>Our own line:</em> three papers in the same fortnight, each reading the same remnant a little differently. That is what an open question looks like.</p>
        <GuideLinks ids={['das26', 'soker26', 'clumps']} />
      </Section>

      <Section n={6} title="How sure are we?">
        <Label kind="ours" />
        <p style={paragraph}><strong>Strong:</strong> this remnant shows two shells at 1.73 and 2.06 parsecs and is 300 to 350 years old. That is a measurement, from one team with one telescope, with a give-or-take of 0.07 parsecs on each radius.</p>
        <p style={paragraph}><strong>Debated:</strong> what made the two shells. The team’s simulations and the 2026 small-scale study say a double detonation; Soker says instabilities or a planetary nebula.</p>
        <p style={paragraph}><strong>Open:</strong> how many white dwarfs explode this way, and what the second star in this pair was.</p>
        <p style={paragraph}>
          <strong>What would settle it, as questions.</strong> Is there a second remnant with the same two shells? Does a survey of many Type Ia remnants show the pattern? Does a deeper look find, or rule out, the mark of a companion? No answer is predicted here.
        </p>
      </Section>

      <Section n={7} title="Where the sources disagree">
        <Label kind="sources" />
        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
            <thead>
              <tr><th style={cell}>Matter</th><th style={cell}>One source</th><th style={cell}>Another</th><th style={cell}>How this page treats it</th></tr>
            </thead>
            <tbody>
              {DISAGREE.map((row) => (
                <tr key={row[0]}>
                  <th style={cell}>{row[0]}</th>
                  <td style={cell}>{row[1]}</td>
                  <td style={cell}>{row[2]}</td>
                  <td style={cell}>{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <GuideLinks ids={['imagineSNR', 'das', 'mandal']} />
        <p style={{ ...paragraph, marginTop: '0.75rem' }}>
          <strong>What this guide does not tell you:</strong> how many white dwarfs explode by a double detonation; what the 2026 papers say beyond their abstracts; or any result after December 2026.
        </p>
      </Section>
    </div>
  )
}
