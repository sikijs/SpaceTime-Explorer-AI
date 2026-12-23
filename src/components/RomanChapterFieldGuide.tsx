import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { DATES, hubbleIrFieldDeg2, MIRROR, WFI } from '../physics/romanChapter'
import { compareTelescopes, PATCH_JUMPS, PATCH_SLIDER, patchReadout, TELESCOPES, telescope, type TelescopeId } from '../physics/romanFieldGuide'
import { RomanPicture } from './RomanChapterPicture'
import { ExternalLink } from './TidalEffectExperiment'
import { SvgLines, svgStyle, TEXT_COLOR, MUTED_COLOR, CYAN } from './ChandraChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 8 (Roman): the field guide, shown by the tutor after its explanation (the Gravity 7 standard). The wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Sources, read on 2026-12-23: NASA's Roman pages (the asset pages for the first images, read as raw HTML for their captions, credits and sizes; the Beta Carinae article; the mission pages named in the source
// check). Every number comes from the physics modules (CLAUDE.md §9). Each picture is credited as NASA prints it and is shown reduced in size, nothing else changed (the introduction's ten pictures are shown here
// again as small copies of the same files). A picture is never altered by this page. Nothing here says what the learner was asked to predict before they have predicted it (CLAUDE.md §14): the guide appears
// only after the explanation (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const
const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })
const count = (x: number) => (x >= 100 ? Math.round(x) : Number(x.toPrecision(3))).toLocaleString('en-US', { maximumFractionDigits: 3 })

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}` }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

// ---- Try it 1: cover a patch of sky ----
const T1_W = 920
const T1_H = 330
const T1_SCALE = 300 // pixels per degree
const T1_CAP = 300 // the largest side of the patch's square, in pixels

function PatchDrawing({ areaDeg2 }: { areaDeg2: number }) {
  const side = Math.sqrt(areaDeg2) * T1_SCALE
  const capped = side > T1_CAP
  const patchSide = capped ? T1_CAP : Math.max(side, 1.5)
  const baseY = 300
  const sq = (id: TelescopeId) => Math.sqrt(telescope(id).fieldDeg2) * T1_SCALE
  const colours: Record<TelescopeId, string> = { hubble: '#f59e0b', webb: '#f472b6', euclid: '#a78bfa', roman: CYAN }
  let x = 340
  const items = (['roman', 'euclid', 'webb', 'hubble'] as TelescopeId[]).map((id) => {
    const w = Math.max(sq(id), 1.5)
    const at = x
    x += w + 30
    return { id, w, at }
  })
  return (
    <svg viewBox={`0 0 ${T1_W} ${T1_H}`} width="100%" style={svgStyle} role="img" aria-label="The patch of sky that you chose, as a square of the same area, beside one picture of each of the four telescopes' cameras, to one scale">
      <SvgLines x={20} y={22} lines={['Your patch beside one picture of each camera, to one scale (each drawn as a square of the right area)']} fill={TEXT_COLOR} size={12} bold />
      <rect x={30} y={baseY - patchSide} width={patchSide} height={patchSide} fill="#ffffff" fillOpacity={0.12} stroke="#ffffff" strokeWidth={2} strokeDasharray="6 4" />
      <SvgLines x={30} y={baseY + 16} lines={[`Your patch: ${sig(areaDeg2, 3)} square degrees${capped ? ' (drawn smaller than it is: the square stops at 300 pixels)' : ''}`]} fill="#ffffff" size={10} bold />
      {items.map(({ id, w, at }) => (
        <g key={id}>
          <rect x={at} y={baseY - w} width={w} height={w} fill={colours[id]} fillOpacity={0.3} stroke={colours[id]} strokeWidth={2} />
          <SvgLines x={at} y={baseY - w - 6} lines={[telescope(id).name]} fill={colours[id]} size={10} bold />
        </g>
      ))}
      <SvgLines x={340} y={baseY + 16} lines={['One picture of Roman, Euclid, Webb (both NIRCam modules) and Hubble (infrared camera)']} fill={MUTED_COLOR} size={10} />
    </svg>
  )
}

function TryPatch() {
  const [log, setLog] = useState(Math.log10(PATCH_JUMPS[0].areaDeg2))
  const [jump, setJump] = useState<string | null>(PATCH_JUMPS[0].id)
  const area = jump ? PATCH_JUMPS.find((j) => j.id === jump)!.areaDeg2 : Number(Math.pow(10, log).toPrecision(3))
  const r = patchReadout(area)
  return (
    <div style={{ marginBottom: '1rem' }} data-testid="roman-guide-patch">
      <p style={paragraph}>
        Choose an area of sky and see how many pictures from each telescope’s main camera it would take to cover it, laid side by side with no overlap and no gaps (this page’s own sums). It is a way to feel the difference between a wide camera and a narrow one.
      </p>
      <label htmlFor="roman-patch-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
        Area of sky: {sig(area, 3)} square degrees
      </label>
      <input
        id="roman-patch-slider"
        type="range"
        min={Math.log10(PATCH_SLIDER.min)}
        max={Math.log10(PATCH_SLIDER.max)}
        step={0.005}
        value={Math.log10(area)}
        onChange={(e) => {
          setLog(Number(e.target.value))
          setJump(null)
        }}
        aria-label="Area of sky, from 0.001 to 10,000 square degrees, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {PATCH_JUMPS.map((j) => (
          <button key={j.id} type="button" onClick={() => setJump(j.id)} className={`toggle-button${jump === j.id ? ' is-selected' : ''}`} style={buttonStyle}>
            {j.label} ({sig(j.areaDeg2, 4)})
          </button>
        ))}
      </div>
      <p style={{ ...small, margin: '0 0 0.5rem' }} data-testid="roman-patch-readout">
        <strong>{sig(area, 3)} square degrees</strong> is {sig(r.sharePercent, 3)} percent of the whole sky and {count(r.moons)} full Moons’ worth. It takes <strong>{count(r.pictures.hubble)}</strong> Hubble infrared pictures, <strong>{count(r.pictures.webb)}</strong> Webb NIRCam pictures (both modules), <strong>{count(r.pictures.euclid)}</strong> Euclid pictures and <strong>{count(r.pictures.roman)}</strong> Roman pictures.
      </p>
      <PatchDrawing areaDeg2={area} />
      <p style={small}>
        <strong>How to read this.</strong> The dashed white square is your patch, drawn as a square of the same area; the coloured squares are one picture from each camera, at the same scale. Roman’s is cyan, Euclid’s violet, Webb’s pink and Hubble’s amber. A patch bigger than the drawing is drawn smaller and says so. NASA’s Andromeda comparison is 432 Hubble pictures; here its area is 432 × {hubbleIrFieldDeg2().toFixed(5)} square degrees, and Roman’s count for it is the number NASA calls “just two”. The fields: Roman {WFI.activeFieldDeg2} (NASA), Euclid 0.5 (ESA), Webb two modules of 2.2′ × 2.2′ (NASA), Hubble 136″ × 123″ (STScI).
      </p>
    </div>
  )
}

// ---- Try it 2: pick two telescopes ----
const IDS: TelescopeId[] = ['hubble', 'webb', 'euclid', 'roman']

function TryPair() {
  const [a, setA] = useState<TelescopeId>('roman')
  const [b, setB] = useState<TelescopeId>('hubble')
  const r = compareTelescopes(a, b)
  const A = telescope(a)
  const B = telescope(b)
  return (
    <div data-testid="roman-guide-pair">
      <p style={paragraph}>
        Pick two telescopes and read how the first compares with the second: its mirror, the patch of sky its main camera sees at once, and its pixels. Where no page read gives a number, the table says so and gives no ratio.
      </p>
      <div style={{ marginBottom: '0.25rem', fontWeight: 'bold', fontSize: '0.875rem' }}>The first telescope:</div>
      <div>
        {IDS.map((id) => (
          <button key={id} type="button" onClick={() => setA(id)} className={`toggle-button${a === id ? ' is-selected' : ''}`} style={buttonStyle} aria-label={`First telescope: ${telescope(id).name}`}>
            {telescope(id).name}
          </button>
        ))}
      </div>
      <div style={{ marginBottom: '0.25rem', fontWeight: 'bold', fontSize: '0.875rem' }}>The second telescope:</div>
      <div>
        {IDS.map((id) => (
          <button key={id} type="button" onClick={() => setB(id)} className={`toggle-button${b === id ? ' is-selected' : ''}`} style={buttonStyle} aria-label={`Second telescope: ${telescope(id).name}`}>
            {telescope(id).name}
          </button>
        ))}
      </div>
      <p style={{ ...small, margin: '0.5rem 0' }} data-testid="roman-pair-readout">
        <strong>
          {A.name} compared with {B.name}
        </strong>
        : its mirror is {sig(r.mirrorDiameter, 3)} times as wide ({sig(r.mirrorArea, 3)} times the collecting area); its camera’s picture covers {sig(r.field, 3)} times the sky; and it has {r.pixels === null ? 'no pixel ratio, because no page read gives a pixel count for ' + (A.pixels === null ? A.name : B.name) : `${sig(r.pixels, 3)} times the pixels`}.
      </p>
      <ResultsTable
        minWidth={640}
        head={['', 'Mirror', 'Camera', 'Its picture (square degrees)', 'Pixels']}
        rows={TELESCOPES.map((t) => [
          <strong key="n">{t.name}</strong>,
          `${t.mirrorM} m`,
          t.camera,
          `${sig(t.fieldDeg2, 4)}: ${t.fieldNote}`,
          t.pixels === null ? t.pixelsNote : `${t.pixels.toLocaleString('en-US')}: ${t.pixelsNote}`,
        ])}
      />
      <p style={small}>
        These are each telescope’s main wide camera as the chapter uses it. Webb and Euclid each have a second camera, and Hubble has others; they are not in the table. Euclid’s picture is ESA’s “0.5 square degrees”; the pages that give its two cameras’ sizes differ a little. The mirror areas are the diameters squared (this page’s own sums) and take no account of the hole in a mirror or its segments.
      </p>
    </div>
  )
}

// ---- Pictures: the story in pictures (small copies of the introduction's files) ----
const STORY: { file: string; w: number; h: number; title: string; credit: string; date: string; alt: string }[] = [
  { file: 'nancy-grace-roman-hubble-model-1920.jpeg', w: 1920, h: 1080, title: 'Nancy Grace Roman at a model of Hubble', credit: 'NASA', date: 'page updated 17 December 2026', alt: 'Dr. Nancy Grace Roman smiling beside a large silver model of the Hubble Space Telescope.' },
  { file: 'roman-systems-infographic-2400.jpg', w: 2400, h: 1350, title: 'Roman Systems Infographic', credit: 'NASA’s Scientific Visualization Studio', date: '7 May 2025', alt: 'NASA’s labelled drawing of the two halves of the Roman observatory.' },
  { file: 'roman-cleanroom-lift-2000.jpg', w: 2000, h: 1333, title: 'Spacecraft and payload lifted in the Goddard cleanroom', credit: 'NASA/Mike Guinto', date: '12 June 2025', alt: 'The Roman spacecraft and telescope hanging from a crane in a cleanroom.' },
  { file: 'roman-barge-kennedy-2000.jpg', w: 2000, h: 1333, title: 'Roman arrives at Kennedy', credit: 'NASA/Amber Jean Notvest', date: '21 June 2026', alt: 'A barge carrying Roman’s container in front of the Vehicle Assembly Building.' },
  { file: 'roman-fairing-encapsulation-2000.jpg', w: 2000, h: 1499, title: 'Roman is enclosed in the rocket’s nose cone', credit: 'NASA/Sydney Rohde (Rocz)', date: '21 August 2026', alt: 'Roman standing between the two open halves of a rocket fairing.' },
  { file: 'roman-falcon-heavy-pad-1800.jpg', w: 1284, h: 1800, title: 'Falcon Heavy on the pad', credit: 'NASA/Joel Kowsky', date: '29 August 2026', alt: 'The top of the Falcon Heavy rocket with the Roman logo.' },
  { file: 'roman-launch-2000.jpg', w: 2000, h: 1094, title: 'Roman launches', credit: 'NASA/Joel Kowsky', date: '30 August 2026', alt: 'The Falcon Heavy rising from a cloud of smoke.' },
  { file: 'roman-first-images-2000.jpg', w: 2000, h: 1125, title: 'Roman First 7', credit: 'NASA, Caltech/IPAC, STScI; Processing by Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Joseph DePasquale (STScI), Dario Fadda (STScI), Vihang Mehta (Caltech/IPAC), Maxime Rizzo (NASA Goddard), Garreth Ruane (JPL), Joon Seo (JPL)', date: '7 December 2026', alt: 'A collage of strips from Roman’s first pictures.' },
]

function Gallery() {
  return (
    <div data-testid="roman-guide-gallery">
      <p style={paragraph}>
        The story of the telescope, in the order that it happened. The pictures are the ones from the introduction, shown here small; the introduction has each one larger with its full caption, the page it came from and NASA’s terms for using it. Every picture is credited as NASA prints it and is reduced in size, with nothing else changed (the Hubble-model photograph is shown as NASA offers it).
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem' }}>
        {STORY.map((p) => (
          <figure key={p.file} style={{ margin: 0 }}>
            <img src={`${BASE}images/our-eyes-roman/${p.file}`} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" style={{ display: 'block', width: '100%', height: 'auto', borderRadius: '6px' }} />
            <figcaption style={{ ...small, marginTop: '0.25rem' } as CSSProperties}>
              <strong>{p.title}</strong> ({p.date}). <em>Image: {p.credit}.</em>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}

// ---- What Roman found ----
function Found() {
  return (
    <div data-testid="roman-guide-found">
      <p style={paragraph}>
        NASA’s first batch has seven pictures. Two, of the heart of the Milky Way and the Orion Nebula, are in the introduction (parts 1 and 2). The other five are here, with NASA’s own captions put in plainer words. Every number below is NASA’s, read on its page for the picture.
      </p>
      <RomanPicture
        file="roman-abell-3128-1600.jpg"
        width={1600}
        height={1084}
        alt="A wide dark picture crowded with galaxies, with a few bright stars with pointed spikes, from a cluster of galaxies."
        title="Abell 3128"
        credit="NASA, Caltech/IPAC, STScI; Image Processing: Robert Hurt (Caltech/IPAC), Alyssa Pagan (STScI), Joseph DePasquale (STScI), Dario Fadda (STScI), Vihang Mehta (Caltech/IPAC), Maxime Rizzo (NASA-GSFC)"
        date="7 December 2026"
        pageUrl="https://science.nasa.gov/asset/roman/abell-3128/"
        pageLabel="NASA’s page for the picture"
        change={{ kind: 'reduced', from: '2,000 × 1,355', to: '1,600 × 1,084' }}
        kind="observation"
      >
        A galaxy cluster with a few hundred members, about 800 million light-years away (NASA). NASA says it is “the only one of Roman’s first images that includes detailed wavelength patterns called spectra”, that hundreds of thousands of galaxies are strewn through the background, and that the pointed spikes on the bright stars appear because of how bright light interacts with the telescope’s primary mirror and the struts that hold the secondary mirror. The picture shows a small part of the cosmic web; NASA says the High-Latitude Wide-Area Survey will image a much larger part. The black corners are where the pictures do not reach.
      </RomanPicture>
      <RomanPicture
        file="roman-fornax-a-1600.jpg"
        width={1600}
        height={1057}
        alt="A bright round galaxy with a haze of stars and shells around it, with a smaller spiral galaxy at its upper left, against a field of distant galaxies."
        title="Fornax A"
        credit="NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)"
        date="7 December 2026"
        pageUrl="https://science.nasa.gov/asset/roman/fornax-a/"
        pageLabel="NASA’s page for the picture"
        change={{ kind: 'reduced', from: '2,000 × 1,321', to: '1,600 × 1,057' }}
        kind="observation"
      >
        “A galactic odd couple” (NASA): the lenticular galaxy NGC 1316, better known as Fornax A, in the middle, and the spiral galaxy NGC 1317 beside it. The haze of stars and shells around Fornax A, NASA says, signals a complicated merger history. NASA says other telescopes would have to stitch together over a hundred images across more than a month of observations to cover what Roman captured in 9 hours in a single frame with similar resolution. NASA’s text gives the distance as “about 65 million light-years” and its object table as 60 million; this page shows both.
      </RomanPicture>
      <RomanPicture
        file="roman-carina-nebula-1600.jpg"
        width={1600}
        height={995}
        alt="A huge colourful cloud of gas and dust in blue, orange and red with a bright bubble in the middle and millions of stars."
        title="Carina Nebula Complex"
        credit="NASA, STScI, Caltech/IPAC; Image Processing: Joseph DePasquale (STScI), Alyssa Pagan (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC)"
        date="7 December 2026"
        pageUrl="https://science.nasa.gov/asset/roman/carina-nebula-complex/"
        pageLabel="NASA’s page for the picture"
        change={{ kind: 'reduced', from: '2,000 × 1,244', to: '1,600 × 995' }}
        kind="observation"
      >
        NASA calls it a “billion-pixel image” of a star-studded part of the Carina Nebula Complex, about 7,600 light-years away and about 180 light-years across. NASA says earlier telescopes would have taken over a month to cover such a swath at similar resolution, and Roman made this mini mosaic in 9 hours. Near the centre, massive stars blasting high-energy radiation have sculpted a bubble called Gum 31. NASA says that Roman’s infrared vision helps astronomers see through dust that blocks optical telescopes, and that in the coming years Roman will view the whole nebula as part of its Galactic Plane Survey.
      </RomanPicture>
      <RomanPicture
        file="roman-large-magellanic-cloud-1600.jpg"
        width={1600}
        height={955}
        alt="A wide field crowded with millions of orange and white stars, with small purple clouds of gas near the bottom."
        title="Large Magellanic Cloud"
        credit="NASA, STScI, Caltech/IPAC; Image Processing: Alyssa Pagan (STScI), Joseph DePasquale (STScI), Robert Hurt (Caltech/IPAC), Dario Fadda (STScI), Maxime Rizzo (NASA-GSFC), Rachel Akeson (Caltech/IPAC), Andrea Bellini (STScI)"
        date="7 December 2026"
        pageUrl="https://science.nasa.gov/asset/roman/large-magellanic-cloud/"
        pageLabel="NASA’s page for the picture"
        change={{ kind: 'reduced', from: '2,000 × 1,194', to: '1,600 × 955' }}
        kind="observation"
      >
        A satellite galaxy of our Milky Way, about 163,000 light-years away (NASA). NASA says it covers an area of sky twice as tall and 10 times wider than the full Moon, that Roman spent about 28 hours imaging it with all eight filters and gathered 1.4 terabytes of data, and that the picture captured 10 to 15 million stars, along with variable stars, dense star clusters and distant galaxies in the background.
      </RomanPicture>
      <RomanPicture
        file="roman-beta-carinae-1600.jpg"
        width={1600}
        height={900}
        alt="A round, pixelated blue glow with a bright dot at its centre against a dark blue background."
        title="A Roman Space Telescope observation of nearby star Beta Carinae"
        credit="NASA, JPL, Caltech/IPAC, STScI; Image Processing: Garreth Ruane (JPL), Joon Seo (JPL), Robert Hurt (Caltech/IPAC)"
        date="7 December 2026"
        pageUrl="https://science.nasa.gov/missions/roman-space-telescope/nasas-roman-successfully-masks-glare-of-nearby-star-beta-carinae/"
        pageLabel="NASA’s article"
        change={{ kind: 'reduced', from: '2,512 × 1,413', to: '1,600 × 900' }}
        kind="observation"
      >
        The coronagraph’s picture. It is the picture that NASA’s article uses as its thumbnail, which is a still from a sequence in which the instrument cancels out the star; NASA’s page does not say which moment of the sequence it is. NASA says that the coronagraph blocked more than 99.9999 percent of the light of Beta Carinae, a star near and bright enough to be seen with the naked eye from the Southern Hemisphere, chosen because it is bright and has no known planets. NASA says that, for the technology demonstration to count as a success, the instrument must observe planets and disks 10 million times fainter than their star with a signal at least five times the noise.
      </RomanPicture>
    </div>
  )
}

export function RomanChapterFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: `6px solid ${GUIDE}` }} data-testid="roman-field-guide">
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: a closer look at Roman</h3>
      <p style={{ ...paragraph, color: 'var(--text-muted)' }}>
        You have done the experiment and heard the explanation. This guide is for going further: two things to try, the story of the telescope in pictures, the first pictures it took, where it stands today, and where the sentences come from. Links open in a new tab.
      </p>

      <Section n={1} title="Cover a patch of sky (try it)">
        <TryPatch />
      </Section>
      <Section n={2} title="Pick two telescopes (try it)">
        <TryPair />
      </Section>
      <Section n={3} title="Roman’s story in pictures">
        <Gallery />
      </Section>
      <Section n={4} title="What Roman found">
        <Found />
      </Section>
      <Section n={5} title="The simulations and the plans">
        <p style={paragraph}>
          NASA also shows <strong>simulations</strong> (pictures made by a computer of what Roman is expected to see, such as a simulated patch of the Galactic bulge) and <strong>plans</strong> (the surveys’ footprints on the sky). This guide does not copy them: no file of either was fetched and viewed for this page. The surveys’ pages are linked instead, and, as the introduction says, NASA’s own pages differ on the areas and the times.
        </p>
        <ul style={{ ...small, margin: '0 0 0.5rem', paddingLeft: '1.25rem' }}>
          <li>
            <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/core-community-surveys/">NASA: Roman’s core community surveys</ExternalLink>: the plans for the three core surveys.
          </li>
          <li>
            <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/planned-observations/">NASA: Roman’s planned observations</ExternalLink>: the same plans, with other numbers.
          </li>
        </ul>
      </Section>
      <Section n={6} title="Where Roman stands in December 2026">
        <p style={paragraph}>
          Roman launched on {DATES.launch}, reached its working place at L2 on {DATES.arrivalAtL2}, and NASA showed its first pictures on {DATES.firstImages}. NASA says it is to be doing full science operations by {DATES.scienceOperations}. Its coronagraph is a technology demonstration for its first 18 months. Its main mission is planned to last five years, with a possible five more.
        </p>
        <div className="exp-card" style={{ padding: '0.75rem 1rem', fontSize: '0.8125rem' }} data-testid="roman-facts-may-change">
          <strong>Facts that may change.</strong> This guide was written in December 2026, a few weeks after the first pictures. The start of full science operations is NASA’s plan, not a result. The survey areas and times differ between NASA’s pages (about 2,000 to over 5,000 square degrees for the wide survey) and will be fixed when the plans are final. The coronagraph’s future after its first 18 months is not decided. How long Roman’s fuel will last is given as at least 10 years, at least 22 years and “more than two decades” on different pages. A mission’s status is best read on NASA’s mission page.
        </div>
        <p style={small}>
          <ExternalLink href="https://science.nasa.gov/mission/roman-space-telescope/">NASA: the Roman Space Telescope</ExternalLink> is NASA’s mission page. Roman’s mirror is {MIRROR.romanM} metres across.
        </p>
      </Section>
      <Section n={7} title="Next, and where this guide comes from">
        <p style={paragraph}>
          A closing chapter, not yet written, is planned to bring all of the telescopes of this group together on one map, so that you can see what each one looks at and why it has to be in space.
        </p>
        <p style={small}>
          <strong>Where this guide comes from.</strong> The captions of the five new pictures put NASA’s own captions into plainer words, with NASA’s numbers; the note on the Beta Carinae picture’s moment is this page’s own reading, and NASA’s own caption places NGC 1317 differently from where it appears in the picture, so this page does not say where it is. The sums in the two “try it” tools (areas, counts of pictures, ratios, mirror areas) are this page’s own, from numbers that NASA, ESA and STScI state; the Andromeda area is 432 times Hubble’s infrared picture. The text in section 6 is from NASA’s Roman pages, read on 23 December 2026 through a tool that summarises pages, so exact words should be checked on the pages. The list of facts that may change is this page’s own.
        </p>
      </Section>
    </div>
  )
}
