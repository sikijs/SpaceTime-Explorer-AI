import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  BAND_KEV,
  CASA_COLOUR_BANDS,
  casaColour,
  CHANDRA_GUIDE,
  FOCAL_LENGTH_M,
  SHELLS,
  SHELL_SLIDER_M,
  shellReadout,
  TEMPERATURE_JUMPS,
  TEMPERATURE_SLIDER_K,
  temperatureReadout,
  thermalEnergyKeV,
  type ShellId,
} from '../physics/chandraChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { kelvinText } from './ChandraChapterDrawings'
import { degreesText, keVText, millionsText } from './ChandraChapterPictures'
import { ExternalLink } from './TidalEffectExperiment'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 2 (Chandra): the field guide, shown after the tutor's explanation (the Gravity 7 standard). The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Sources, all read by helper agents on 2026-12-21 through a tool that returns summaries (so quotations are close paraphrase and must be re-checked on the pages): the Chandra X-ray Center's pages on Cassiopeia A (2006
// and 2024), the Perseus cluster (2003), Abell 2142 (2000), mirror fabrication, "Chandra Spacecraft", "Top 10 facts", the 25th-anniversary release (22 July 2024) and its operations status report of 4 December 2026; NASA's
// Chandra page (updated 14 April 2026) and its two 2026 articles. Every number comes from the physics module (CLAUDE.md §9). The sliders' numbers are the learner's own trial values. The four pictures are NASA/CXC's, used
// under NASA's media guidelines and the Center's image-use policy (both read 2026-12-21); each was downloaded 2026-12-21, checked as a real JPEG and viewed, at its original size with no change. No picture with outside
// data (the 2018 Abell 2142 image with Sloan Digital Sky Survey data, the Kodak and Raytheon mirror photographs) is used. Nothing here says what the learner was asked to predict before they have predicted it
// (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12). NO funding claim is made: no official page was found that states anything about Chandra's budget.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const NASA_GUIDELINES = 'https://www.nasa.gov/nasa-brand-center/images-and-media/'
const CXC_POLICY = 'https://chandra.harvard.edu/photo/image_use.html'
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')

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

function Deeper({ items }: { items: { href: string; label: string; what: string }[] }) {
  return (
    <div style={{ ...small, marginTop: '0.5rem' }}>
      <strong>Go deeper</strong> (links open in a new tab):
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {items.map((i) => (
          <li key={i.href}>
            <ExternalLink href={i.href}>{i.label}</ExternalLink>: {i.what}
          </li>
        ))}
      </ul>
    </div>
  )
}

const LINK = {
  casa: { href: 'https://chandra.harvard.edu/photo/2006/casa/', label: 'Chandra X-ray Center: Cassiopeia A, “Relativistic Pinball Machine” (2006)', what: 'the picture in section 1, with its caption, its colour code and its observation details.' },
  casa24: { href: 'https://chandra.harvard.edu/photo/2024/casa/', label: 'Chandra X-ray Center: Cassiopeia A (January 2024)', what: 'a newer Chandra picture of the same remnant, with its age as the Center states it.' },
  mirrors: { href: 'https://chandra.harvard.edu/resources/illustrations/mirrorFab.html', label: 'Chandra X-ray Center: Telescope System, Mirror Fabrication', what: 'photographs of the mirrors being made, coated and inspected (some credited to the contractors).' },
  telescope: { href: 'https://chandra.harvard.edu/about/telescope_system.html', label: 'Chandra X-ray Center: Telescope System', what: 'the bullets-and-wall picture, the glass barrels and how smooth and well aligned the mirrors are.' },
  perseus: { href: 'https://chandra.harvard.edu/photo/2003/perseus/', label: 'Chandra X-ray Center: the Perseus cluster, “Chandra ‘Hears’ a Supermassive Black Hole” (2003)', what: 'the picture in section 4, with the astronomers’ account of the sound waves.' },
  a2142: { href: 'https://chandra.harvard.edu/photo/2000/a2142/', label: 'Chandra X-ray Center: Abell 2142, “Chandra Maps Cosmic Pressure Fronts” (2000)', what: 'the picture in section 4, with the temperatures of its three layers of gas.' },
  anniversary: { href: 'https://chandra.harvard.edu/press/24_releases/press_072224.html', label: 'Chandra X-ray Center: 25 Images to Celebrate Chandra’s 25th Anniversary (22 July 2024)', what: 'the launch, the first proposal in 1976, and the totals of observations, papers and PhDs.' },
  topTen: { href: 'https://chandra.harvard.edu/about/top_ten.html', label: 'Chandra X-ray Center: The Facts Behind the Top 10 Facts', what: 'the shuttle mission commanded by a woman, the orbit and the satellite’s size, each with its explanation.' },
  nasa: { href: 'https://science.nasa.gov/mission/chandra/', label: 'NASA Science: Chandra X-ray Observatory', what: 'the mission’s status (“Active Mission”), its latest news and the Great Observatories.' },
  pair: { href: 'https://science.nasa.gov/missions/chandra/nasas-chandra-confirms-record-breaking-black-hole-pair/', label: 'NASA Science: Chandra Confirms Record-Breaking Black Hole Pair (9 December 2026)', what: 'the pair of black holes 570 light years apart, and how gravitational lensing helped show there are two.' },
  moth: { href: 'https://www.nasa.gov/missions/chandra/young-sun-caught-blowing-bubbles-by-nasas-chandra/', label: 'NASA: Young “Sun” Caught Blowing Bubbles by NASA’s Chandra (23 February 2026)', what: 'the first wind-blown bubble seen around a Sun-like star.' },
  reports: { href: 'https://chandra.harvard.edu/press/reports.html', label: 'Chandra X-ray Center: Operations Status Reports (2026)', what: 'the weekly reports on how the spacecraft is doing, the latest dated 4 December 2026.' },
  c101: { href: 'https://chandra.harvard.edu/edu/chandra101.html', label: 'Chandra X-ray Center: Chandra 101', what: 'a plain introduction to Chandra and X-ray astronomy.' },
}

// A credited picture with its full caption (CLAUDE.md §14): where it comes from, what it shows, what to look at.
function Figure({ file, alt, width, height, credit, pageHref, pageLabel, children }: { file: string; alt: string; width: number; height: number; credit: string; pageHref: string; pageLabel: string; children: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img src={`${BASE}images/our-eyes-chandra/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: `min(100%, ${width}px)` }} />
      <figcaption style={captionStyle}>
        <em>
          Credit: {credit}, via <ExternalLink href={pageHref}>{pageLabel}</ExternalLink>. NASA content, used for education under <ExternalLink href={NASA_GUIDELINES}>NASA’s media guidelines</ExternalLink> and the Center’s <ExternalLink href={CXC_POLICY}>image use policy</ExternalLink>, with NASA
          acknowledged as the source. The original size ({width} × {height} pixels), with no change.
        </em>
        {children}
      </figcaption>
    </figure>
  )
}

// ---- Section 1: from temperature to X-rays (try it) ----
function TemperatureTry() {
  const [log, setLog] = useState(Math.log10(5e7))
  const [jump, setJump] = useState<string | null>('cluster')
  const kelvin = Math.pow(10, log)
  const r = temperatureReadout(kelvin)
  const colour = casaColour(r.energyKeV)
  const colourText =
    colour === 'outside'
      ? `outside the energies the Cassiopeia A picture shows (${CASA_COLOUR_BANDS[0].minKeV} to ${CASA_COLOUR_BANDS[2].maxKeV} keV)`
      : colour === 'gap'
        ? 'in the gap from 2.5 to 4.0 keV, which the picture leaves out'
        : `drawn in ${colour} in the Cassiopeia A picture`
  const placeText = r.place === 'inside' ? 'inside' : r.place === 'below' ? 'below' : 'above'
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="chandra-guide-temperature">
      <label htmlFor="chandra-guide-temperature-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
        Try it: gas at {kelvinText(kelvin)}
      </label>
      <input
        id="chandra-guide-temperature-slider"
        type="range"
        min={Math.log10(TEMPERATURE_SLIDER_K.min)}
        max={Math.log10(TEMPERATURE_SLIDER_K.max)}
        step={0.01}
        value={log}
        onChange={(event) => {
          setJump(null)
          setLog(Number(event.target.value))
        }}
        aria-label="Gas temperature, from 0.1 million to 1,000 million kelvin, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {TEMPERATURE_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            onClick={() => {
              setJump(j.id)
              setLog(Math.log10(j.kelvin))
            }}
            className={`toggle-button${jump === j.id ? ' is-selected' : ''}`}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.8rem', fontSize: '0.8125rem' }}
          >
            {j.label}
          </button>
        ))}
      </div>
      <p style={{ ...small, margin: 0 }} data-testid="chandra-guide-temperature-readout">
        A typical photon: <strong>{keVText(r.energyKeV)}</strong>, a wavelength of {Number(r.wavelengthNm.toPrecision(3))} nm. That is <strong>{placeText}</strong> Chandra’s band ({BAND_KEV.min} to {BAND_KEV.max} keV), and it would be <strong>{colourText}</strong>. These are your own trial values; they do not say that
        any real gas is like this.
      </p>
    </div>
  )
}

// ---- Section 2: barrels, not a dish (try it) ----
function ShellTry() {
  const [widthM, setWidthM] = useState<number>(SHELLS[0].diameterM)
  const [shell, setShell] = useState<ShellId | null>(1)
  const s = shellReadout(widthM)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="chandra-guide-shell">
      <label htmlFor="chandra-guide-shell-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
        Try it: a shell {Number(widthM.toPrecision(3))} m wide
      </label>
      <input
        id="chandra-guide-shell-slider"
        type="range"
        min={SHELL_SLIDER_M.min}
        max={SHELL_SLIDER_M.max}
        step={0.005}
        value={widthM}
        onChange={(event) => {
          setShell(null)
          setWidthM(Number(event.target.value))
        }}
        aria-label="Mirror shell width, from 0.2 to 1.23 metres"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {SHELLS.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => {
              setShell(x.id)
              setWidthM(x.diameterM)
            }}
            className={`toggle-button${shell === x.id ? ' is-selected' : ''}`}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.8rem', fontSize: '0.8125rem' }}
          >
            Shell {x.id} ({x.diameterM} m)
          </button>
        ))}
      </div>
      <p style={{ ...small, margin: 0 }} data-testid="chandra-guide-shell-readout">
        With the focal length of {FOCAL_LENGTH_M} m, X-rays meet this shell at <strong>{degreesText(s.angleDeg)}</strong>, about <strong>{Math.round(s.headOnRatio)} times shallower than head-on</strong>
        {s.realShellId === null ? ' (an imagined width)' : ` (the real shell ${s.realShellId})`}. These are your own trial values.
      </p>
    </div>
  )
}

export function ChandraChapterFieldGuide() {
  const casaLook: LookFor[] = [
    {
      look: 'the blue wisps, mostly at the edge.',
      means: `blue is the highest-energy band, ${CASA_COLOUR_BANDS[2].minKeV} to ${CASA_COLOUR_BANDS[2].maxKeV} keV. The Center says these arcs mark places where the expanding shock wave speeds electrons up to enormous energies.`,
      matters: `the rule E ≈ kT puts gas at ${millionsText(50e6)} degrees at ${keVText(thermalEnergyKeV(50e6))}, inside this blue band, so gas that hot would be drawn in blue.`,
    },
    {
      look: 'the red and green clouds in the middle and on the left.',
      means: `red is ${CASA_COLOUR_BANDS[0].minKeV} to ${CASA_COLOUR_BANDS[0].maxKeV} keV and green ${CASA_COLOUR_BANDS[1].minKeV} to ${CASA_COLOUR_BANDS[1].maxKeV}. The Center says they are debris from the destroyed star, heated to millions of degrees.`,
      matters: 'each colour is a band of X-ray energy, so the colours tell you how energetic the light is in each place, not what colour anything would look like to your eyes.',
    },
    {
      look: 'the dark gap in the colour code that the picture leaves out, from 2.5 to 4.0 keV.',
      means: 'no colour is given to X-rays in that range, so a place that only gives such X-rays would be dark in this picture.',
      matters: 'a picture is a choice of which energies to show. The try-it above says when a photon falls in this gap.',
    },
  ]
  const barrelLook: LookFor[] = [
    {
      look: 'the gleaming inside wall of the barrel, and how thin its edge is.',
      means: 'a mirror shell is a hollow barrel with a mirror-bright inside surface, which X-rays skim along. The photograph shows one being inspected at a coating company, where the mirrors were cleaned and coated.',
      matters: 'this is the shape that Drawing B drew. Seen from the front, a barrel’s wall is a thin ring (this page’s own picture of it).',
    },
    {
      look: 'the person in a cleanroom suit, beside the barrel.',
      means: 'the barrel is large compared with a person: the widest shell is 1.23 m across.',
      matters: 'NASA says these were the smoothest and cleanest mirrors ever made, so the person in the cleanroom suit is a reminder of how carefully they were handled.',
    },
    {
      look: 'the barrel’s open end, tilted toward the camera.',
      means: 'the X-rays enter this end and run along the inside, nearly parallel to the wall.',
      matters: 'it is the opposite of a dish, which would face the sky.',
    },
  ]
  const perseusLook: LookFor[] = [
    {
      look: 'the left panel, “Chandra X-ray [3-Color]”, and its bright centre.',
      means: `a ${CHANDRA_GUIDE.perseus.exposureHours}-hour Chandra look at the middle of the Perseus cluster of galaxies, about ${CHANDRA_GUIDE.perseus.distanceMillionLightYears} million light years away. Red, green and blue are low, middle and high X-ray energy (0.3 to 1.5, 1.5 to 3.5 and 3.5 to 7 keV).`,
      matters: 'the hot gas of the cluster is bright in X-rays, as the chapter’s opening fact said.',
    },
    {
      look: 'the right panel, “Chandra X-ray [Sound Waves]”, and the ripples round its middle.',
      means: 'the same picture after image processing that brings out small changes in brightness. The Center says the wavelike features appear to be sound waves.',
      matters: 'sound waves can carry energy through the gas. The Center says they may turn into heat and so may explain why the gas has not cooled.',
    },
    {
      look: 'the two dark bubbles in the left panel, at the upper right and the lower middle.',
      means: `the Center says two bubble-shaped cavities, each about ${CHANDRA_GUIDE.perseus.cavityWidthThousandLightYears} thousand light years wide, are filled with high-energy particles and push the hot gas aside.`,
      matters: 'the Center links the waves to explosive events around a supermassive black hole at the cluster’s centre, so X-rays show something that an optical picture does not.',
    },
  ]
  const a2142Look: LookFor[] = [
    {
      look: 'the bright white patch at the centre.',
      means: `the Center describes it as a bright but relatively cool ${CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[0]} million degree central region.`,
      matters: `by the rule E ≈ kT, ${CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[0]} million degrees gives ${keVText(thermalEnergyKeV(50e6))}; the picture is the temperature that this chapter’s first prediction used.`,
    },
    {
      look: 'the oval pink cloud round it, and the fainter purple haze beyond.',
      means: `the Center gives ${CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[1]} million degrees for the elongated cloud and ${CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[2]} million for the faint atmosphere round it: ${keVText(thermalEnergyKeV(70e6))} and ${keVText(thermalEnergyKeV(100e6))} by the rule.`,
      matters: 'all three layers lie inside Chandra’s band, so one telescope sees them all at once.',
    },
    {
      look: 'the small bright dot at the upper left.',
      means: 'the Center says it is an active galaxy in the cluster.',
      matters: 'the cluster holds hundreds of galaxies, but the picture shows only the gas and the brightest source.',
    },
  ]

  return (
    <div style={{ marginTop: '2rem', paddingTop: '1.25rem', borderTop: `4px solid ${GUIDE}` }} data-testid="chandra-field-guide">
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: Chandra, X-rays and mirrors like barrels</h3>
      <p style={paragraph}>
        The tutor has finished. This guide goes further. Each section stands alone, so read any of them in any order. Two have something to try, four have a picture from NASA’s Chandra X-ray Center, and every fact says where it comes from.
      </p>

      <Section n={1} title="From temperature to X-rays (try it)">
        <p style={paragraph}>
          Move the slider and see what a gas of that temperature gives off, by the rule this chapter used. Then look at the picture below, which shows a real gas that was heated by an explosion.
        </p>
        <TemperatureTry />
        <Figure file="chandra-casa-2006.jpg" alt="A colourful X-ray picture of the remnant of an exploded star, Cassiopeia A. A rough ring of tangled clouds in red, green and yellow fills the middle, and thin blue arcs and wisps trace its outer edge, all against black space." width={648} height={565} credit="NASA/CXC/MIT/UMass Amherst/M.D.Stage et al." pageHref={LINK.casa.href} pageLabel="the Chandra X-ray Center’s Cassiopeia A page">
          <br />
          <strong>
            Cassiopeia A, the youngest supernova remnant in the Milky Way, about {withCommas(CHANDRA_GUIDE.casa.distanceLightYears)} light years away, seen by Chandra’s main camera for {CHANDRA_GUIDE.casa.exposureText} in {CHANDRA_GUIDE.casa.year}. The star exploded about {CHANDRA_GUIDE.casa.ageYearsAsOfJan2024} years ago, from Earth’s point of view (the Center’s
            January 2024 page).
          </strong>
          <CaptionBlock
            title="the Cassiopeia A picture"
            intro="An X-ray picture in false colour: the colours stand for bands of X-ray energy, as the key below says, not for the colours your eyes would see. It is the same for every reader."
            bullets={[
              <>
                <strong>Red</strong> is X-rays of {CASA_COLOUR_BANDS[0].minKeV} to {CASA_COLOUR_BANDS[0].maxKeV} keV, <strong>green</strong> is {CASA_COLOUR_BANDS[1].minKeV} to {CASA_COLOUR_BANDS[1].maxKeV} keV, and <strong>blue</strong> is {CASA_COLOUR_BANDS[2].minKeV} to {CASA_COLOUR_BANDS[2].maxKeV} keV. The picture shows nothing from 2.5 to 4.0 keV.
              </>,
              <>
                <strong>The ring of bright clouds</strong> is the debris of the star, hot enough to give X-rays. <strong>The blue arcs</strong> at the edge are where the shock wave of the explosion speeds electrons up. The Center says the remnant’s gas is heated to millions of degrees; its January 2024 page says
                tens of millions.
              </>,
              <>
                <strong>Units.</strong> A light year is the distance light travels in a year, about 9.5 million million kilometres (a standard figure, not from a page). A keV is a thousand electron-volts, as in the chapter.
              </>,
            ]}
            worked={
              <>
                A photon of 4.3 keV, the energy this chapter’s rule gives for gas at 50 million degrees, falls in the blue band ({CASA_COLOUR_BANDS[2].minKeV} to {CASA_COLOUR_BANDS[2].maxKeV} keV). A photon of 1 keV is drawn in red, and one of 2 keV in green.
              </>
            }
            lookFor={casaLook}
            whereFrom={
              <>
                <em>Measured, by the Chandra X-ray Center:</em> the picture, its colour code, the distance, the observation time and the description of the gas. The age is the Center’s January 2024 figure and not worked out to 2026. <em>Calculated here:</em> the energies in the try-it and the worked moment, by the rule E ≈ kT.
                <em> Imagined:</em> nothing.
              </>
            }
          />
        </Figure>
        <Deeper items={[LINK.casa, LINK.casa24, LINK.c101]} />
      </Section>

      <Section n={2} title="Barrels, not a dish (try it)">
        <p style={paragraph}>
          Choose a width and see the angle at which X-rays meet that shell. The photograph below shows one of the real barrels.
        </p>
        <ShellTry />
        <Figure file="chandra-barrel-mirror.jpg" alt="A technician in a white cleanroom suit and mask stands beside a large, tilted, barrel-shaped metal mirror shell, which is being inspected in a laboratory. The inside of the barrel gleams like a dark mirror." width={421} height={277} credit="NASA" pageHref={LINK.mirrors.href} pageLabel="the Chandra X-ray Center’s Mirror Fabrication page">
          <br />
          <strong>One of Chandra’s barrel-shaped mirrors being inspected at Optical Coating Laboratories, Inc., where the mirrors were cleaned and coated (the Center’s caption).</strong>
          <CaptionBlock
            title="the barrel mirror photograph"
            intro="A real photograph, taken while Chandra’s mirrors were being made. It is the same for every reader."
            bullets={[
              <>
                <strong>The large metal barrel</strong> is one of the mirror shells: a hollow cylinder whose inside surface is the mirror. <strong>The person</strong> stands beside it for scale, wearing a cleanroom suit.
              </>,
              <>
                <strong>Units.</strong> The shells are between {SHELLS[3].diameterM} and {SHELLS[0].diameterM} metres wide and each about 84 centimetres long (NASA’s Observatory Guide).
              </>,
            ]}
            worked={
              <>
                At {FOCAL_LENGTH_M} m of focal length, a shell {SHELLS[3].diameterM} m wide is met at {degreesText(shellReadout(SHELLS[3].diameterM).angleDeg)}, and one {SHELLS[0].diameterM} m wide at {degreesText(shellReadout(SHELLS[0].diameterM).angleDeg)}. Move the slider above to see the values in between.
              </>
            }
            lookFor={barrelLook}
            whereFrom={
              <>
                <em>Photographed:</em> the picture, credited “photo: NASA” on the Center’s page, which gives no photographer and no date. Other photographs on the same page are credited to the contractors (Eastman-Kodak, Raytheon), and this page does not use them. <em>Stated, in the Observatory Guide:</em> the shells’ widths and
                length. <em>Calculated here:</em> the angles. <em>Imagined:</em> any slider width other than the four real ones.
              </>
            }
          />
        </Figure>
        <Deeper items={[LINK.telescope, LINK.mirrors]} />
      </Section>

      <Section n={3} title="Chandra’s story">
        <p style={paragraph}>
          Chandra was launched on 23 July 1999 on the space shuttle Columbia, on the mission called STS-93, the first shuttle mission commanded by a woman, Eileen Collins. It was then the heaviest payload the shuttle had carried (the Center’s 2024 release), and the largest satellite a shuttle had launched
          (its “Top 10 facts”). The two statements measure different things. The mission was first proposed in {CHANDRA_GUIDE.story.proposedYear} by Riccardo Giacconi and Harvey Tananbaum, and Giacconi won the 2002 Nobel Prize in Physics (the Center’s 2024 release).
        </p>
        <p style={paragraph}>
          Chandra is one of NASA’s “Great Observatories”, a set of space telescopes that each look at a different kind of light. The two official pages do not list the same members: NASA’s Chandra page names Hubble and Webb alongside it, and the 2024 release names Hubble, the Compton Gamma Ray Observatory and the
          Spitzer Space Telescope. The Chandra pages call it NASA’s flagship mission for X-ray astronomy.
        </p>
        <p style={paragraph}>
          By July 2024 Chandra had made almost {withCommas(CHANDRA_GUIDE.story.observationsAsOfJul2024)} observations, led to more than {withCommas(CHANDRA_GUIDE.story.papersAsOfJul2024)} papers in scientific journals and over {CHANDRA_GUIDE.story.phdsAsOfJul2024} PhDs, and only about {Math.round(CHANDRA_GUIDE.story.approvedShareOfRequests * 100)} percent of the observing time
          that astronomers asked for could be approved (the Center’s 2024 release). It flies in a long oval orbit that carries it more than a third of the way to the Moon, so it spends long stretches far above the air (see the table at the start of this chapter).
        </p>
        <Deeper items={[LINK.anniversary, LINK.topTen]} />
      </Section>

      <Section n={4} title="What Chandra found">
        <p style={paragraph}>
          The opening fact of this chapter was about gas between the galaxies of a cluster. Here is that gas, in two clusters, and three other things Chandra has found.
        </p>
        <Figure file="chandra-perseus-2003.jpg" alt="Two square X-ray pictures side by side. The left one, labelled Chandra X-ray 3-Color, shows a glowing orange and yellow cloud with a bright centre and two dark bubbles. The right one, labelled Chandra X-ray Sound Waves, shows the same region in blue-grey with ripples around a bright white centre." width={756} height={400} credit="NASA/CXC/IoA/A.Fabian et al." pageHref={LINK.perseus.href} pageLabel="the Chandra X-ray Center’s Perseus cluster page">
          <br />
          <strong>
            The centre of the Perseus cluster of galaxies in a {CHANDRA_GUIDE.perseus.exposureHours}-hour Chandra observation (left), and the same data processed to show wavelike features that appear to be sound waves (right) (the Center’s caption).
          </strong>
          <CaptionBlock
            title="the Perseus cluster picture"
            intro="Two pictures of the same patch of sky. The left one shows the X-rays as they were recorded; the right one shows the same data after processing that makes small changes in brightness stand out. It is the same for every reader."
            bullets={[
              <>
                <strong>The left panel</strong> uses three false colours for three bands of X-ray energy: red 0.3 to 1.5 keV, green 1.5 to 3.5 and blue 3.5 to 7. <strong>The right panel</strong> is in shades of blue and white: the lighter and darker rings are small differences in brightness that the processing brings out.
              </>,
              <>
                <strong>The cluster</strong> is about {CHANDRA_GUIDE.perseus.distanceMillionLightYears} million light years away (redshift 0.0183, in the Center’s words), also called Abell 426. The picture shows hot gas, not galaxies.
              </>,
              <>
                <strong>Units.</strong> A “note B flat, 57 octaves below middle C” is the Center’s way of saying how low the sound would be: over a million billion times deeper than human hearing. No one can hear it; the waves are a pattern in the gas.
              </>,
            ]}
            worked={null}
            lookFor={perseusLook}
            whereFrom={
              <>
                <em>Measured, by Chandra (observations in August 2002):</em> the X-ray data. <em>Processed by the astronomers:</em> the right panel, with their interpretation that the ripples appear to be sound waves, from the Center’s caption and the paper it cites (Fabian and others, 2003). <em>Not shown:</em> any gas temperature, because the
                page gives none. <em>Imagined:</em> nothing.
              </>
            }
          />
        </Figure>
        <Figure file="chandra-abell2142-2000.jpg" alt="A smooth purple and pink X-ray picture of a cloud of gas shaped like a tilted oval. It is brightest and whitest at the centre and fades to a dark purple haze at the edges. A small bright dot sits near the upper left corner." width={555} height={555} credit="NASA/CXC/SAO" pageHref={LINK.a2142.href} pageLabel="the Chandra X-ray Center’s Abell 2142 page">
          <br />
          <strong>
            Abell 2142, a cluster of galaxies {CHANDRA_GUIDE.abell2142.acrossMillionLightYears} million light years across, in a Chandra observation of {CHANDRA_GUIDE.abell2142.observationDate} that shows the gas left by the collision of two giant clusters (the Center’s caption, March 2000).
          </strong>
          <CaptionBlock
            title="the Abell 2142 picture"
            intro="An X-ray picture of hot gas in a cluster of galaxies, in a single scale of purple to white: brighter and whiter means more X-rays. It is the same for every reader."
            bullets={[
              <>
                <strong>The white patch</strong> at the centre is a bright but relatively cool {CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[0]} million degree region; <strong>the pink oval</strong> round it is gas at {CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[1]} million degrees; <strong>the faint purple haze</strong> is gas at {CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[2]} million
                degrees. The Center does not say which temperature scale it uses; at these temperatures it makes no difference.
              </>,
              <>
                <strong>The small dot</strong> at the upper left is an active galaxy in the cluster.
              </>,
              <>
                <strong>Units.</strong> The cluster has hundreds of galaxies, and enough gas to make a thousand more, the Center says.
              </>,
            ]}
            worked={
              <>
                By the rule E ≈ kT, {CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[0]}, {CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[1]} and {CHANDRA_GUIDE.abell2142.temperaturesMillionDegrees[2]} million degrees give {keVText(thermalEnergyKeV(50e6))}, {keVText(thermalEnergyKeV(70e6))} and {keVText(thermalEnergyKeV(100e6))}.
              </>
            }
            lookFor={a2142Look}
            whereFrom={
              <>
                <em>Measured, by Chandra (August 1999):</em> the X-ray picture. <em>Stated, by the Center:</em> the three temperatures and that two giant clusters collided, perhaps two or three times over a billion years or more. <em>Calculated here:</em> the energies, by E ≈ kT. <em>Imagined:</em> nothing. The Center’s 2018 picture of this cluster
                includes optical data from the Sloan Digital Sky Survey and is not used here.
              </>
            }
          />
        </Figure>
        <p style={paragraph}>
          <strong>Other results.</strong> In the Perseus cluster, the Center says, the ripples may carry heat to the gas, which could explain why it has not cooled over about ten billion years to form trillions of stars. In <strong>Cassiopeia A</strong>, the 2006 picture is the first map of electron acceleration in a supernova remnant. In
          December 2026 NASA reported that Chandra had confirmed a pair of supermassive black holes only {CHANDRA_GUIDE.blackHolePair.separationLightYears} light years apart, seen when the universe was about {CHANDRA_GUIDE.blackHolePair.universeAgeBillionYears} billion years old, each with at least ten million times the mass of the Sun. And in February 2026 NASA reported the first wind-blown bubble imaged
          around a Sun-like star, {CHANDRA_GUIDE.youngSun.star}, about {CHANDRA_GUIDE.youngSun.distanceLightYears} light years away and about {CHANDRA_GUIDE.youngSun.ageMillionYears} million years old; the bubble is about {CHANDRA_GUIDE.youngSun.bubbleWidthAu} times the distance from Earth to the Sun across.
        </p>
        <Deeper items={[LINK.perseus, LINK.a2142, LINK.pair, LINK.moth]} />
      </Section>

      <Section n={5} title="Where Chandra stands in December 2026">
        <p style={paragraph}>
          NASA’s Chandra page, last updated 14 April 2026, labels it an “Active Mission”. The Chandra X-ray Center’s weekly operations report of 4 December 2026 says all spacecraft subsystems continued to support nominal operations. Its schedule for the following week included Cassiopeia A. The Center’s latest release
          before then was a picture of the Tycho supernova remnant (30 November 2026).
        </p>
        <p style={paragraph}>
          <strong>What is not here.</strong> No official page that was read says anything about Chandra’s budget or its funding in future years, so this guide says nothing about them either. If you want to follow that, NASA’s own pages are the place to look.
        </p>
        <Deeper items={[LINK.nasa, LINK.reports]} />
      </Section>

      <Section n={6} title="Next">
        <p style={paragraph}>
          The next chapter looks at Planck, a telescope for microwaves: the faint glow left over from the early universe, and why its detectors had to be cooled to a tenth of a degree above absolute zero. After it come Gaia, TESS, Webb, Euclid and Roman, in the order they were launched.
        </p>
      </Section>

      <p style={{ ...small, marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}`, color: 'var(--text-muted)' }}>
        <strong>Where this guide comes from.</strong> <em>Read by the author through a tool that summarises pages (so quotations are close paraphrase):</em> the Chandra X-ray Center’s pages on Cassiopeia A (2006 and 2024), the Perseus cluster (2003), Abell 2142 (2000), mirror fabrication, “Chandra Spacecraft”, “The Facts Behind the Top
        10 Facts”, the 25th-anniversary release (22 July 2024) and its operations status report of 4 December 2026; NASA’s Chandra page (updated 14 April 2026), its article of 9 December 2026 (black hole pair) and its article of 23 February 2026 (the Sun-like star’s bubble). <em>Calculated here:</em> every energy and angle, from
        the rules E ≈ kT and angle ≈ r ÷ 4f, which are this page’s own and not stated by any official page. <em>This page’s own explanation, not from a source:</em> that the narrow ring of a barrel’s wall is why the effective area is small. <em>Not used:</em> any picture with outside data or an outside credit, and any
        claim about Chandra’s funding, for which no official page was found. The Center’s pages give the age of Cassiopeia A as of January 2024 and this guide does not update it. The four pictures are NASA/CXC’s, used under NASA’s media guidelines and the Center’s image use policy, each at its original size.
      </p>
    </div>
  )
}
