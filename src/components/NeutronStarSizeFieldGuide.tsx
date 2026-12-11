import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { commonInterval, NEUTRON_STAR_TIMELINE, radiusPickerRows } from '../physics/neutronStarGuide'
import { NEUTRON_STAR_DATA, radiusRatio } from '../physics/neutronStarSize'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 15: "The neutron star field guide", shown after the tutor's explanation so it gives away nothing before the learner has guessed (CLAUDE.md §12).
// Wording: docs/audit/cosmic-horizons/15-reaudit-field-guide-draft.md (owner's "approved", 2026-12-11). Numbers come from the physics modules (§9). Read on 2026-12-11: arXiv
// abstracts through a summarising tool; NASA's and Chandra's pages through a summarising tool. The four pictures were opened and looked at; captions describe the files. NASA's
// reproduction guidelines say NASA content is generally not subject to copyright in the United States and ask for acknowledgement; Chandra's policy says no claim to copyright is
// asserted and the material may be used in accordance with NASA guidelines. No licence name is claimed. Our own wording, not from a source: the quiz's readings 1, 2 (the ratio)
// and 4's last sentence, the picker's note, and sections 5 and 7.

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
    'page-numbers': ['Figures from this page’s own numbers and the papers it uses', '#7c3aed'],
    quiz: ['Statements people make, checked against the sources', '#b45309'],
    summary: ['What the sources say, in our words', '#0369a1'],
    ours: ['Our own explanation, not a source’s', '#be185d'],
    picture: ['Pictures from NASA and Chandra, with their credits', '#0f766e'],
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
export const NEUTRON_STAR_LINKS: Record<string, LinkData> = {
  svs13832: { href: 'https://svs.gsfc.nasa.gov/13832', label: 'NASA SVS: NICER tests matter’s limits', what: 'the two NASA pictures in section 1 (the size over Washington, D.C. and the artist’s concept), with NASA’s captions (released 2021).' },
  svs13214: { href: 'https://svs.gsfc.nasa.gov/13214/', label: 'NASA SVS: NICER’s Night Moves', what: 'the sky map in section 1, and what NICER was built to do (released 2019).' },
  vela: { href: 'https://chandra.harvard.edu/photo/2003/vela_pulsar/', label: 'Chandra: Vela pulsar jet', what: 'the four X-ray pictures in section 1, with Chandra’s caption (2003).' },
  guidelines: { href: 'https://www.nasa.gov/multimedia/guidelines/index.html', label: 'NASA: reproduction guidelines', what: 'the terms NASA’s pictures may be used under.' },
  chandraUse: { href: 'https://chandra.harvard.edu/photo/image_use.html', label: 'Chandra: image use', what: 'the terms Chandra’s pictures may be used under.' },
  nicer: { href: 'https://science.nasa.gov/mission/nicer/', label: 'NASA: NICER', what: 'the mission page, with its launch date (3 June 2017) and news.' },
  choudhury: { href: 'https://arxiv.org/abs/2407.06789', label: 'Choudhury and others (2024)', what: 'the 2024 radius of J0437, for scientists.' },
  stammler: { href: 'https://arxiv.org/abs/2610.41846', label: 'Stammler and others (October 2026)', what: 'a fuller look at J0437, for scientists (abstract read).' },
  kini: { href: 'https://arxiv.org/abs/2602.23743', label: 'Kini and others (February 2026)', what: 'a new look at J0030, for scientists (abstract read).' },
  miller: { href: 'https://arxiv.org/abs/2609.00965', label: 'Miller and others (September 2026)', what: 'J0614, a preprint, for scientists (abstract read).' },
  review: { href: 'https://arxiv.org/abs/2609.36169', label: 'Miller (2026), What we have learned from NICER about neutron star radii', what: 'an Annual Review by a member of the NICER team (abstract read).' },
  kasza: { href: 'https://arxiv.org/abs/2605.00437', label: 'Kasza and Wolf (2026)', what: 'the most a neutron star can weigh, under assumptions, for scientists (abstract read).' },
  ligo: { href: 'https://ligo.org/science-summaries/GW230529/', label: 'LIGO: GW230529', what: 'the 2023 event and the mass gap, in the collaboration’s own words.' },
}

function GuideLinks({ ids }: { ids: string[] }) {
  return (
    <div style={{ marginTop: '0.75rem', fontSize: '0.875rem' }}>
      <strong>Want to know more?</strong>
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {ids.map((id) => (
          <li key={id}>
            <ExternalLink href={NEUTRON_STAR_LINKS[id].href}>{NEUTRON_STAR_LINKS[id].label}</ExternalLink>: {NEUTRON_STAR_LINKS[id].what}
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
      <img src={`${BASE}images/cosmic-horizons-15/${src}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }} />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

function Pictures() {
  return (
    <div>
      <p style={paragraph}>These pictures were kept until now. Each has its credit and a line saying what is real and what is imagined.</p>
      <Figure
        src="nasa-svs13832-neutron-star-over-washington.jpg"
        width={1600}
        height={900}
        alt="A satellite picture of Washington, D.C., with a red line round it for the ring road and two nested yellow circles over the city. White text at the top left reads: Width ranges for a 1.4-solar mass Neutron Star. Yellow text at the lower right lists: Theoretical, pre-NICER observations, NICER J0030 result, NICER J0740 result. A scale bar at the lower left reads 2 miles (3.2 km)."
      >
        <strong>A neutron star laid over a city.</strong> NASA’s picture puts the possible widths of a neutron star of 1.4 Suns over a satellite view of Washington, D.C. The two yellow rings are the largest and smallest widths that fit what scientists knew from theory, from earlier observations and from NICER’s results on two pulsars. The red line is the city’s ring road, and the bar at the bottom left shows 2 miles (3.2 km). NASA’s page says the uncertainty has shrunk to about 5 percent.
        <br />
        <em>Credit: NASA’s Goddard Space Flight Center (visualisation by Chris Smith, USRA/GESTAR), NASA SVS 13832, released 17 April 2021, shown here at a smaller size.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the narrow gap between the two yellow rings. <strong>What it means:</strong> the width is known to within a few percent. <strong>Why it matters:</strong> the narrower the band, the more kinds of matter that are ruled out.
        <br />
        &bull; <strong>Look at</strong> the size of the rings against the city. <strong>What it means:</strong> the whole star would fit inside the ring road. <strong>Why it matters:</strong> that is the “as wide as a city” of the page’s opening.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> NICER’s results on two pulsars. <em>Calculated here:</em> nothing. <em>Imagined:</em> the rings are NASA’s visualisation of a range, not a photograph, and the picture shows a star that is not there.
      </Figure>
      <Figure
        src="nasa-svs13832-neutron-star-artist-concept.jpg"
        width={1920}
        height={1080}
        alt="A glowing blue-white ball with a speckled surface on a dark, starry background, with faint streaks of light flaring to its left and right."
      >
        <strong>What an artist imagines.</strong> NASA’s artist’s picture of a neutron star. NASA’s caption: “Neutron stars, like the one illustrated here, are the dense remnants of massive stars that exploded in supernovae. Matter in their cores is on the verge of collapsing into a black hole.” No telescope has taken a picture like this: at this distance a neutron star is a point of X-rays, never a disc.
        <br />
        <em>Credit: NASA’s Goddard Space Flight Center / Chris Smith (USRA/GESTAR), NASA SVS 13832.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the speckled surface. <strong>What it means:</strong> it is the artist’s choice, not data. <strong>Why it matters:</strong> the picture is <strong>imagined</strong>, and this page says so wherever a picture is not a measurement.
        <br />
        <strong>Where the picture comes from.</strong> <em>Imagined:</em> all of it. <em>Measured:</em> nothing. <em>Calculated here:</em> nothing.
      </Figure>
      <Figure
        src="chandra-vela-pulsar-jet-2000-2002.jpg"
        width={761}
        height={608}
        alt="Four panels in red, orange and yellow on black, each labelled with a date: 2000 Nov 30, 2001 Dec 11, 2001 Dec 29 and 2002 Apr 03. A bright yellow-white region fills the lower left of each, and a ragged red arm reaches up and to the right, changing shape from panel to panel."
      >
        <strong>A pulsar, seen to move.</strong> Four X-ray pictures from NASA’s Chandra observatory, taken between 2000 and 2002, of the surroundings of the Vela pulsar, about 1,000 light-years away. Chandra’s caption says the pictures show the erratic variability of a jet of high-energy particles from the pulsar, in a series of 13 images over two and a half years. You are looking at the stuff round the star, not the star itself, which is far too small to see.
        <br />
        <em>Credit: NASA/CXC/PSU/G. Pavlov et al., released 30 June 2003 (Pavlov and others, Astrophysical Journal 591, 1157).</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the red arm in each panel. <strong>What it means:</strong> it is a stream of particles that changes shape in weeks. <strong>Why it matters:</strong> neutron stars are not quiet: they spin, blow streams of particles and make strong magnetic fields, which is how pulsars are found at all.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> real Chandra X-ray data, with colours chosen for display. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
      </Figure>
      <Figure
        src="nasa-nicer-night-moves-sky-map.jpg"
        width={1600}
        height={800}
        alt="A wide rectangular map covered in orange curved lines that fan out from bright points, with green labels on some of them, including PSR J0437-4715 and PSR J0030+0451, both marked Mass-radius and SEXTANT pulsar, and Vela and the Crab Nebula, marked young pulsar."
      >
        <strong>The sky as NICER saw it, in X-rays.</strong> NASA’s picture is a map of the whole sky made from 22 months of NICER’s data, taken while the telescope swung from one target to the next. The orange curves are the paths it traced across the sky; the bright points where they gather are X-ray sources, and the green labels name some of them. Two of the labels are the stars of this experiment, J0437 and J0030.
        <br />
        <em>Credit: NASA/NICER; NASA’s Goddard Space Flight Center, NASA SVS 13214, released 30 May 2019, shown here at a smaller size.</em>
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the green labels “Mass-radius &amp; SEXTANT pulsar”. <strong>What it means:</strong> those stars were watched for a long time to measure their size. <strong>Why it matters:</strong> the measurements on this page came from staring at a few stars, again and again.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> NICER’s real X-ray data. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
      </Figure>
    </div>
  )
}

// ---- 2. Quiz ----
function quiz(): Array<{ q: string; verdict: string; answer: ReactNode }> {
  const ratio = radiusRatio(NEUTRON_STAR_DATA.j0437.massSolar, NEUTRON_STAR_DATA.j0437.radiusKm)
  return [
    {
      q: '“A neutron star is just a star that has gone out.”',
      verdict: 'Partly',
      answer: (
        <>NASA calls it a stellar remnant that packs more mass than the Sun into a sphere about as wide as Manhattan is long, and Chandra says it forms when the centre of a massive star collapses. It is not an ember: it spins, and some of them flash like lighthouses. (Our reading of those two pages.)</>
      ),
    },
    {
      q: '“A neutron star is nearly a black hole.”',
      verdict: 'Closer than most things, but well outside',
      answer: (
        <>On this page’s own numbers, a neutron star of {NEUTRON_STAR_DATA.j0437.massSolar} Suns and {NEUTRON_STAR_DATA.j0437.radiusKm} km is {ratio.toFixed(1)} times its black-hole radius, so it is well outside. NASA’s caption says matter in the cores “is on the verge of collapsing into a black hole”. (Ours, from the page’s formula.)</>
      ),
    },
    {
      q: '“Scientists know how heavy a neutron star can be.”',
      verdict: 'False',
      answer: (
        <>One analysis, published in 2026, puts the most at {NEUTRON_STAR_DATA.maximumMassEstimateRangeSolar[0]} to {NEUTRON_STAR_DATA.maximumMassEstimateRangeSolar[1]} Suns, and says so under assumptions. NASA’s 2021 article names a pulsar of about 2.1 Suns. In GW230529 an object of about {NEUTRON_STAR_DATA.gw230529Primary.massSolar} Suns has no agreed identity. This is what “open” means.</>
      ),
    },
    {
      q: '“The size of a neutron star is known exactly.”',
      verdict: 'False',
      answer: (
        <>NASA says typical radii are known to about 5 percent (2021). The two J0437 results are 11.36 (+0.95, −0.63) km (2024) and 11.35 (±0.4) km (October 2026, abstract only): close, but not the same number, and the mass they use differs (1.418 and 1.377 Suns).</>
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

// ---- 3. Radius picker ----
function RadiusPicker() {
  const rows = radiusPickerRows()
  const common = commonInterval(rows)
  const [index, setIndex] = useState(0)
  const r = rows[index]
  const W = 600
  const left = 170
  const right = 20
  const lo = 8
  const hi = 15
  const x = (v: number) => left + ((v - lo) / (hi - lo)) * (W - left - right)
  const rowH = 24
  const H = rows.length * rowH + 36
  return (
    <div>
      <p style={paragraph}>
        Six published results for a neutron star’s radius, in kilometres, drawn to one scale. A bar is a range; a dot is one value. Pick one to see who found it and how it was read.
        {common && <> The faint band is where the four ranges meet.</>}
      </p>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: '680px', display: 'block', marginBottom: '0.5rem' }} role="img" aria-label="Six published neutron star radius results between 8 and 15 kilometres">
        {[8, 9, 10, 11, 12, 13, 14, 15].map((t) => (
          <g key={t}>
            <line x1={x(t)} x2={x(t)} y1={4} y2={H - 26} stroke="#64748b" strokeWidth={0.5} opacity={0.5} />
            <text x={x(t)} y={H - 12} fontSize={10} textAnchor="middle" fill="#94a3b8">{t}</text>
          </g>
        ))}
        <text x={left + (W - left - right) / 2} y={H - 1} fontSize={10} textAnchor="middle" fill="#94a3b8">radius, km</text>
        {common && <rect x={x(common[0])} y={4} width={Math.max(2, x(common[1]) - x(common[0]))} height={H - 30} fill="#facc15" opacity={0.25} />}
        {rows.map((row, i) => {
          const y = 8 + i * rowH
          const picked = i === index
          const colour = picked ? '#a78bfa' : '#38bdf8'
          return (
            <g key={row.id} onClick={() => setIndex(i)} style={{ cursor: 'pointer' }}>
              <text x={left - 6} y={y + 11} fontSize={9.5} textAnchor="end" fill={picked ? '#a78bfa' : '#94a3b8'} fontWeight={picked ? 'bold' : 'normal'}>{row.label}</text>
              {row.kind === 'range' && <rect x={x(row.lowKm)} y={y + 3} width={x(row.highKm) - x(row.lowKm)} height={11} rx={3} fill={colour} opacity={picked ? 1 : 0.65} />}
              {row.kind === 'range' && row.centralKm !== null && <line x1={x(row.centralKm)} x2={x(row.centralKm)} y1={y + 1} y2={y + 16} stroke="#fff" strokeWidth={1.5} />}
              {row.kind === 'two values' && (
                <>
                  <circle cx={x(row.lowKm)} cy={y + 8.5} r={5} fill={colour} />
                  <circle cx={x(row.highKm)} cy={y + 8.5} r={5} fill={colour} />
                </>
              )}
              {row.kind === 'single' && <circle cx={x(row.centralKm as number)} cy={y + 8.5} r={5} fill={colour} />}
            </g>
          )
        })}
      </svg>
      <div>
        {rows.map((row, i) => (
          <button key={row.id} type="button" className={`toggle-button${i === index ? ' is-selected' : ''}`} onClick={() => setIndex(i)} style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.35rem 0.8rem', fontSize: '0.8125rem' }}>
            {row.label}
          </button>
        ))}
      </div>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
        <tbody>
          <tr><th style={cell}>Result</th><td style={cell}>{r.label}</td></tr>
          <tr>
            <th style={cell}>Radius</th>
            <td style={cell}>
              {r.kind === 'range' && <>{r.lowKm.toFixed(2)} to {r.highKm.toFixed(2)} km{r.centralKm !== null ? ` (central value ${r.centralKm} km)` : ''}</>}
              {r.kind === 'two values' && <>about {r.lowKm.toFixed(1)} and {r.highKm.toFixed(1)} km (two teams)</>}
              {r.kind === 'single' && <>about {r.centralKm} km</>}
              {r.halvedFromWidth && <> (we halved NASA’s width)</>}
            </td>
          </tr>
          <tr><th style={cell}>Who</th><td style={cell}>{r.source}</td></tr>
          <tr><th style={cell}>How we read it</th><td style={cell}>{r.readHow}{r.note ? `. ${r.note}` : ''}</td></tr>
        </tbody>
      </table>
      <p style={{ ...captionStyle, marginBottom: 0 }}>
        These are not all the same kind of number. Some are 68 percent ranges, some 90; some are from one team and some from two; the J0614 result is not yet refereed. All four of the radius ranges share only a narrow band
        {common && <>, {common[0].toFixed(2)} to {common[1].toFixed(2)} km</>}, and each range lies within about 1 to 2 km of it, which is the evidence behind the page’s “to within about a kilometre”. (This summary is ours.) No bar is your guess, and none is “the answer”.
      </p>
    </div>
  )
}

// ---- 7. Where sources differ ----
const DISAGREE: Array<[string, string, string, string]> = [
  ['J0437’s mass', '1.418 ± 0.037 Suns (2024)', '1.377 (−0.034, +0.038) Suns (October 2026)', 'the page keeps 1.418 (its formulas and tests use it), and says so'],
  ['A neutron star’s size', 'about 20 km across, radius about 10 (NASA’s round figure)', 'NICER’s range, 10.73 to 12.31 km (2024)', 'both shown; NASA’s is a round figure'],
  ['A neutron star’s width', '“about as wide as Manhattan is long” (NASA)', '22 to 27 km across (NASA, 2021)', 'the same order'],
  ['What GW230529’s heavier object is', 'a neutron star or a black hole (LIGO: the data cannot say)', '2026 papers read it either way (search results only; not fetched)', 'left open'],
]

export function NeutronStarSizeFieldGuide() {
  return (
    <div id="neutron-star-field-guide" style={{ marginTop: '3rem' }}>
      <div style={{ paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }}>
        <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>The neutron star field guide</h3>
        <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
          You have seen the measurements and talked them through. This guide is for reading on: more pictures of the real thing, what each team found, and how sure anyone can be. It opens after the tutor’s explanation, so nothing here gives away what you were asked to predict. Everything is as of December 2026, and this is a field that is still moving. A label on each section says what it holds. Every link opens in a new tab and was read on 11 December 2026, the arXiv papers as abstracts and the other pages through a summarising tool, not word for word.
        </p>
      </div>

      <Section n={1} title="Pictures of the real thing">
        <Label kind="picture" />
        <Pictures />
        <GuideLinks ids={['svs13832', 'svs13214', 'vela', 'guidelines', 'chandraUse']} />
      </Section>

      <Section n={2} title="Myth, fact or still a mystery?">
        <Label kind="quiz" />
        <p style={paragraph}>Four things people say. Think first, then press the button.</p>
        <MythQuiz />
        <GuideLinks ids={['kasza', 'ligo', 'nicer']} />
      </Section>

      <Section n={3} title="What each team found">
        <Label kind="page-numbers" />
        <RadiusPicker />
        <GuideLinks ids={['choudhury', 'stammler', 'kini', 'miller']} />
      </Section>

      <Section n={4} title="What has happened, and when">
        <Label kind="summary" />
        <p style={paragraph}>The launch, the pictures of pulsars and the papers, oldest first. Each line names where it comes from and how we read it. NASA’s 2019 and 2021 figures are widths, not radii.</p>
        <ol style={{ listStyle: 'none', margin: '0.5rem 0', padding: '0 0 0 1rem', borderLeft: `3px solid ${GUIDE}` }}>
          {NEUTRON_STAR_TIMELINE.map((e) => (
            <li key={e.sortKey} style={{ margin: '0 0 0.6rem', fontSize: '0.875rem' }}>
              <strong style={{ color: GUIDE }}>{e.when}.</strong> {e.what}{' '}
              <span style={{ color: 'var(--text-muted)' }}>({e.source}; read: {e.readHow})</span>
            </li>
          ))}
        </ol>
        <GuideLinks ids={['nicer', 'review', 'kasza']} />
      </Section>

      <Section n={5} title="How sure are we?">
        <Label kind="ours" />
        <p style={paragraph}><strong>Strong:</strong> a neutron star of about 1.4 Suns is about 11 to 12 km in radius, to within about a kilometre. Several pulsars, from more than one team, give overlapping answers, and a new look at the first star (October 2026) is tighter.</p>
        <p style={paragraph}><strong>Weak links, said plainly:</strong></p>
        <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>Every result here was read as an abstract.</li>
          <li>The second pulsar (J0614) is not yet refereed, and its joint fit underpredicts one set of data.</li>
          <li>The October 2026 J0437 paper uses a different mass (1.377 against 1.418 Suns).</li>
          <li>NICER’s own team wrote most of the radius papers and the review, so the field is small.</li>
        </ul>
        <p style={paragraph}><strong>Open:</strong> how heavy a neutron star can be (one analysis, under assumptions), and what GW230529’s heavier object is (the LIGO paper says the data alone cannot tell; 2026 papers read it differently, which this guide did not fetch).</p>
        <p style={paragraph}>
          <strong>What would settle it, as questions.</strong> Does another heavy pulsar, above 2.3 Suns, turn up? Do two teams analysing the same star get the same radius? Does a new gravitational-wave event land in the mass gap with better measurements? No answer is predicted here.
        </p>
      </Section>

      <Section n={6} title="Where the sources disagree">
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
        <GuideLinks ids={['svs13832', 'ligo', 'choudhury']} />
      </Section>

      <Section n={7} title="What this guide does not tell you">
        <p style={paragraph}>How heavy a neutron star can be; what GW230529’s heavier object is; what the 2026 papers say beyond their abstracts; or any result after December 2026.</p>
      </Section>
    </div>
  )
}
