import type { CSSProperties, ReactNode } from 'react'
import { SOLAR_MASS_KG } from '../physics/blackHoleExperiment'
import { detectionCounts, detectorTable, firstDetectionNumbers, ligoHistory, skyPatches } from '../physics/gravitationalWaveExperiment'
import {
  ArmLengthCaption,
  ArmLengthChart,
  FrequencyBandCaption,
  FrequencyBandChart,
  SizeLadder,
  SkyPatchCaption,
  SkyPatchChart,
  TenMillisecondRule,
  TimelineCaption,
  TimelineDrawing,
  captionStyle,
  sci,
} from './GravitationalWaveGuideCharts'
import { ExternalLink, listStyle, paragraph } from './TidalEffectExperiment'

// Gravitational Waves, Experiment 1: "The gravitational-wave field guide", in the pattern of Gravity 7's black hole field guide
// (docs/audit/gravitational-waves/01-field-guide-draft-wording.md, approved by the owner on 2026-11-28 with "all defaults"; the owner's standard of
// 2026-11-28: "use exp 7 of Gravity as the standard for all audits and changes going forward"). It opens after the tutor's explanation, so it gives
// nothing away before the learner has guessed (CLAUDE.md §12). Every fact was read on the page named beside it on 28 November 2026, through helpers
// (near-verbatim quotations; most pages were read from the raw page text). Numbers come from the physics module (§9). The five pictures were viewed
// before their captions were written.

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const IMG = `${BASE}images/ligo/`
const bodyStyle: CSSProperties = { fontSize: '0.9375rem', lineHeight: 1.6 }
const h3Style: CSSProperties = { margin: '2rem 0 0.5rem', fontSize: '1.125rem', color: GUIDE }
const linkNote: CSSProperties = { fontSize: '0.8125rem', margin: '0.5rem 0 0.25rem', fontWeight: 'bold' }

interface GuideLink {
  href: string
  label: string
  what: string
}

function Links({ links }: { links: GuideLink[] }) {
  return (
    <>
      <p style={linkNote}>Want to know more?</p>
      <ul style={{ ...listStyle, fontSize: '0.875rem' }}>
        {links.map((l) => (
          <li key={l.href} style={{ marginBottom: '0.35rem' }}>
            <ExternalLink href={l.href}>{l.label}</ExternalLink>: {l.what}
          </li>
        ))}
      </ul>
    </>
  )
}

function Photo({ file, alt, width, height, maxWidth, children }: { file: string; alt: string; width: number; height: number; maxWidth: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${IMG}${file}`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: `min(100%, ${maxWidth}px)` }}
      />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

function Look({ at, means, matters }: { at: ReactNode; means: ReactNode; matters: ReactNode }) {
  return (
    <>
      <strong>Look at:</strong> {at} <strong>What it means:</strong> {means} <strong>Why it matters:</strong> {matters}
      <br />
    </>
  )
}

const LIGO_POLICY = (
  <>
    LIGO Lab&rsquo;s <ExternalLink href="https://www.ligo.caltech.edu/page/image-use-policy">image-use policy</ExternalLink> says its images may be used for any purpose without prior permission.
  </>
)

// ---- the links, per section (each page was fetched and read on 28 November 2026) ----
const LINKS: Record<string, GuideLink[]> = {
  myths: [
    { href: 'https://www.ligo.caltech.edu/page/what-are-gw', label: 'LIGO Lab: "What are Gravitational Waves?"', what: 'ripples in space-time that travel at the speed of light; Einstein predicted them in 1916. (No date on the page.)' },
    { href: 'https://www.ligo.caltech.edu/page/gw-sources', label: 'LIGO Lab: "Sources and Types of Gravitational Waves"', what: 'the four kinds, what can make them, and why only some are detectable. (No date on the page.)' },
    { href: 'https://spaceplace.nasa.gov/gravitational-waves/en/', label: 'NASA Space Place: "What Is a Gravitational Wave?"', what: 'a short, plain explainer for younger readers. (4 June 2020.)' },
    { href: 'https://ligo.org/gravitational-wave-science/', label: 'LIGO Scientific Collaboration: "Gravitational-Wave Science"', what: 'what the waves are and the "chirp" sound they make when turned into sound. (No date on the page.)' },
    { href: 'https://www.ligo.caltech.edu/page/faq', label: 'LIGO Lab: FAQ', what: 'among many answers, why sound cannot get into the detector and how noise is dealt with. (No date on the page.)' },
  ],
  history: [
    { href: 'https://www.caltech.edu/about/news/brief-history-ligo', label: 'Caltech: "A Brief History of LIGO"', what: 'by Kip Thorne and Rainer Weiss: from the late 1970s to the detection. (16 February 2016.)' },
    { href: 'https://www.ligo.caltech.edu/page/about', label: 'LIGO Lab: "About"', what: 'the original and the Advanced LIGO instruments and the first detection. (No date on the page.)' },
    { href: 'https://www.ligo.caltech.edu/page/ligo-evol', label: 'LIGO Lab: "Our Evolving Detectors"', what: 'the observing runs, with how many detections each found. (No date on the page.)' },
    { href: 'https://www.nobelprize.org/prizes/physics/2017/popular-information/', label: 'The Nobel Prize in Physics 2017: popular information', what: 'a page to read about the prize; its text and pictures are not reused here.' },
  ],
  detectors: [
    { href: 'https://www.ligo.caltech.edu/page/what-is-ligo', label: 'LIGO Lab: "What is LIGO?"', what: 'two detectors, each with two 4 km steel vacuum tubes in an L. (No date on the page.)' },
    { href: 'https://www.ligo.caltech.edu/page/ligo-sister-facilities', label: 'LIGO Lab: "Our Sister Facilities"', what: 'Virgo, KAGRA and GEO600, each with a short description and a picture. (No date on the page.)' },
    { href: 'https://www.virgo-gw.eu/science/detector/', label: 'Virgo: "Detector"', what: 'the 3 km arms near Pisa. (No date on the page.)' },
    { href: 'https://www.ego-gw.it/history/', label: 'EGO: "A scientific revolution"', what: 'the history of the European Gravitational Observatory and Virgo. (No date on the page.)' },
    { href: 'https://gwcenter.icrr.u-tokyo.ac.jp/en/about-kagra-project', label: 'KAGRA project: "About KAGRA Project"', what: 'the underground detector in the Kamioka mine. (An older page; not used for current status.)' },
    { href: 'https://www.aei.mpg.de/38488/geo600', label: 'Max Planck Institute for Gravitational Physics: "GEO600"', what: 'the 600 m detector near Hannover and the technology it tests. (No date on the page.)' },
    { href: 'https://www.aei.mpg.de/1439263/elfter-und-letzter-tag-der-offenen-tuer-bei-geo600', label: 'AEI: "11th and last Open Day at GEO600"', what: 'says GEO600 will cease operations at the end of 2026. (9 April 2026.)' },
    { href: 'https://www.ligo.caltech.edu/news/ligo20230417', label: 'LIGO Lab: "India Approves Construction of Its Own LIGO"', what: 'LIGO-India: about $320 million, first observations expected by the end of the decade. (17 April 2023.)' },
    { href: 'https://www.ligo.caltech.edu/page/ligo-india', label: 'LIGO Lab: "LIGO-India"', what: 'why a fifth detector in India helps. (No date on the page.)' },
  ],
  sources: [
    { href: 'https://www.ligo.caltech.edu/page/gw-sources', label: 'LIGO Lab: "Sources and Types of Gravitational Waves"', what: 'continuous, compact binary inspiral, stochastic and burst waves. (No date on the page.)' },
    { href: 'https://ligo.org/gravitational-wave-science/', label: 'LIGO Scientific Collaboration: "Gravitational-Wave Science"', what: 'the processes that make strong and weak waves. (No date on the page.)' },
  ],
  small: [
    { href: 'https://www.ligo.caltech.edu/page/facts', label: 'LIGO Lab: "LIGO Key Facts"', what: 'the vacuum, the steel tubes and the sensitivity. (No date on the page.)' },
    { href: 'https://www.ligo.caltech.edu/page/press-release-gw150914', label: 'LIGO Lab press release: "LIGO Opens New Window on the Universe…"', what: 'the announcement of 11 February 2016, with "smaller than one-ten-thousandth the diameter of a proton". (No date on the page.)' },
  ],
  noise: [
    { href: 'https://www.ligo.caltech.edu/page/ligo-detectors', label: 'LIGO Lab: "LIGO\'s Dual Detectors"', what: 'why there are two sites 3,002 km apart and the 10 millisecond rule. (No date on the page.)' },
    { href: 'https://www.ligo.caltech.edu/page/faq', label: 'LIGO Lab: FAQ', what: 'the techniques used to tell a wave from noise, and "more than 99.9999% sure". (No date on the page.)' },
    { href: 'http://www.ligo.org/blind-injection/', label: 'LIGO Scientific Collaboration: "Blind injection stress-tests LIGO and Virgo\'s search for gravitational waves"', what: 'the story of the 2010 "Big Dog". (No date shown; it describes events from 2010 to March 2011.)' },
  ],
  spy: [
    { href: 'https://www.zooniverse.org/projects/zooniverse/gravity-spy', label: 'Zooniverse: "Gravity Spy"', what: 'the project page: what glitches are and how volunteers help. (Open now; counts change.)' },
    { href: 'https://www.zooniverse.org/projects/zooniverse/gravity-spy/about/research', label: 'Gravity Spy: "Research"', what: 'why glitches matter and how the volunteers\' labels train computers. (No date on the page.)' },
  ],
  network: [
    { href: 'https://www.ligo.caltech.edu/news/ligo20260526', label: 'LIGO Lab: "GWTC-5.0: Updated LIGO–Virgo–KAGRA Catalog…"', what: '390 confirmed events and the best sky fix so far. (26 May 2026.)' },
    { href: 'https://www.ligo.caltech.edu/news/ligo20250826', label: 'LIGO Lab: "GWTC-4.0: Updated Gravitational-Wave Catalog Released"', what: '128 new candidates from the first half of the fourth run. (26 August 2025.)' },
    { href: 'https://gwcenter.icrr.u-tokyo.ac.jp/en/archives/2069', label: 'KAGRA: "Completion of LIGO-Virgo-KAGRA\'s Fourth Observing Run"', what: 'the fourth run ended on 19 November 2025 with about 300 significant signals. (19 November 2025.)' },
    { href: 'https://www.ligo.caltech.edu/page/ligo-india', label: 'LIGO Lab: "LIGO-India"', what: 'why four or five detectors are needed to place a source anywhere in the sky. (No date on the page.)' },
  ],
  future: [
    { href: 'https://www.esa.int/articles/about-us/directorates/science/lisa/lisa-factsheet', label: 'ESA: "LISA factsheet"', what: 'three spacecraft, 2.5 million km apart, planned launch about 2035. (28 April 2022.)' },
    { href: 'https://www.esa.int/articles/about-us/directorates/science/lisa/capturing-the-ripples-of-spacetime-lisa-gets-go-ahead', label: 'ESA: "Capturing the ripples of spacetime: LISA gets go-ahead"', what: 'the 2024 decision to build LISA. (25 January 2024.)' },
    { href: 'https://www.cosmos.esa.int/web/lisa/faq', label: 'ESA: LISA FAQ', what: 'says launch is foreseen in August 2035, as of mid 2026.' },
    { href: 'https://science.nasa.gov/mission/lisa/', label: 'NASA: "LISA"', what: 'NASA\'s part in LISA, with the launch "mid-2030s".' },
    { href: 'https://nanograv.org/news/15yrRelease', label: 'NANOGrav: "Scientists use Exotic Stars to Tune into Hum from Cosmic Symphony"', what: 'the June 2023 evidence for a low-frequency background. (28 June 2023.)' },
    { href: 'https://www.nsf.gov/science-matters/gravitational-waves-colossal-black-holes-found-using-cosmic', label: 'NSF: "Gravitational waves from colossal black holes found using \'cosmic clocks\'"', what: 'the same result in plain words. (29 June 2023; updated 9 March 2026.)' },
    { href: 'https://nanograv.org/science/topics/low-frequency-gravitational-waves', label: 'NANOGrav: "Low-frequency gravitational waves"', what: 'why different detectors are needed for different "pitches". (No date on the page.)' },
    { href: 'https://www.esa.int/media/the-spectrum-of-gravitational-waves', label: 'ESA: "The spectrum of gravitational waves"', what: 'waves from milliseconds to billions of years, some visible only from space. (30 September 2021.)' },
    { href: 'https://www.einsteintelescope-emr.eu/en/einstein-telescope-in-brief/', label: 'Einstein Telescope (Euregio Maas-Rijn): "in brief"', what: 'three 10 km tunnels 250 to 300 m underground. (The regional bid page; the collaboration\'s own site could not be read.)' },
    { href: 'https://cosmicexplorer.org/', label: 'Cosmic Explorer', what: 'the planned 40 km and 20 km U.S. detectors. (No date on the page.)' },
  ],
}

export const GUIDE_LINK_COUNT = Object.values(LINKS).reduce((n, l) => n + l.length, 0)

export function GravitationalWaveFieldGuide() {
  const h = ligoHistory()
  const counts = detectionCounts()
  const sky = skyPatches()
  const det = firstDetectionNumbers()
  const table = detectorTable()
  const personVersusPair = ((det.initialMassesSolar[0] + det.initialMassesSolar[1]) * SOLAR_MASS_KG) / 70

  return (
    <div id="gw-field-guide" className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem', border: `2px solid ${GUIDE}`, ...bodyStyle }}>
      <h2 style={{ marginTop: 0, color: GUIDE }}>The gravitational-wave field guide</h2>
      <p style={paragraph}>
        You have run the experiment and heard the tutor explain it. This guide is for the reader who now asks &ldquo;what else is there?&rdquo;. It has nine short sections. Each has its own links, and a few have something to try. Numbers that change with time (how many waves have been found, when a new detector starts) are
        dated.
      </p>
      <p style={{ ...paragraph, color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        <strong>In this guide:</strong> 1 Myth, fact or still a mystery &middot; 2 A 99-year wait &middot; 3 The detectors of the world &middot; 4 What makes a wave &middot; 5 How small is small &middot; 6 How scientists know it is not noise &middot; 7 Join in: Gravity Spy &middot; 8 The network grows &middot; 9 The future.
      </p>

      {/* 1 */}
      <h3 style={h3Style}>1. Myth, fact or still a mystery?</h3>
      <p style={paragraph}>
        <strong>Myth: &ldquo;gravitational waves are a kind of sound, or a kind of light.&rdquo;</strong> <em>Fact:</em> the sources call them &ldquo;ripples in space-time&rdquo; that travel at the speed of light (LIGO Lab; NASA Space Place). LIGO&rsquo;s own FAQ points out that real sound needs molecules to travel through and cannot cross a vacuum, and the LIGO
        tubes are a vacuum that keeps real sound out. When scientists turn the signals into sound, the result is a &ldquo;chirp&rdquo; (LIGO Scientific Collaboration), so the sound you may hear on the news is a translation of the signal, not the wave itself. <em>(This page&rsquo;s own reading, not stated on any page read: a gravitational wave, unlike a
        sound wave, does not need air or any other material to travel through.)</em>
      </p>
      <p style={paragraph}>
        <strong>Myth: &ldquo;only black holes make them.&rdquo;</strong> <em>Fact:</em> LIGO says &ldquo;every physical object that accelerates produces gravitational waves&rdquo;, including people, cars and airplanes, but their masses and accelerations are &ldquo;far too small&rdquo; to detect. The ones we can detect come from pairs of black holes or neutron stars, or from stars
        blowing themselves up at the end of their lives.
      </p>
      <p style={paragraph}>
        <strong>Myth: &ldquo;LIGO has found every kind.&rdquo;</strong> <em>Fact:</em> LIGO names four kinds (a steady hum from a spinning bumpy neutron star, two compact objects spiralling together, a random background, and a sudden burst) and says that so far all it has detected are the spiralling pairs.
      </p>
      <p style={paragraph}>
        <strong>Still a mystery:</strong> whether waves left over from the Big Bang can be found. LIGO says it is &ldquo;possible that at least part&rdquo; of the random background &ldquo;may originate from the Big Bang&rdquo;, and that finding them would let us &ldquo;see farther back into the history of the Universe than ever before&rdquo;.
      </p>
      <Photo
        file="gw-spiral-dance-ligo-pyle.jpg"
        alt="An artist's picture of two small black holes spiralling around each other in the middle, with curved blue bands spreading outward from them in rings, and a faint white grid under the bands, against a starry background."
        width={900}
        height={506}
        maxWidth={640}
      >
        <strong>&ldquo;Spiral Dance of Black Holes&rdquo;.</strong>{' '}
        <em>
          Image credit: LIGO/T. Pyle. Source: <ExternalLink href="https://www.ligo.caltech.edu/image/ligo20160615f">LIGO Lab</ExternalLink> (15 June 2016). {LIGO_POLICY} Shown unchanged. LIGO&rsquo;s caption: the black holes shown are those detected on 26 December 2015, 14 and 8 times the mass of the Sun, which merged into one of 21 solar masses; &ldquo;in reality, the area
          near the black holes would appear highly warped, and the gravitational waves would be difficult to see directly.&rdquo;
        </em>
        <br />
        <strong>How to read this picture.</strong> It is an artist&rsquo;s picture, not a photograph, made by LIGO. <strong>The two dark dots</strong> in the middle are two black holes circling each other. <strong>The blue bands</strong> are the ripples spreading outward, drawn as if you could see them; you cannot, and LIGO says so.{' '}
        <strong>The faint white grid</strong> is a way of drawing the shape of spacetime.
        <br />
        <Look at="the bands, which get further apart as they spread out." means="the ripples travel away in every direction from the pair." matters="a wave from a source like this is what the page's two arms were modelling." />
        <Look at="the grid under the bands." means="the wave is a change in the shape of spacetime, drawn here as a bending grid." matters="this is the shape the page's arms measure, and LIGO notes that the real picture near the holes would look far more warped." />
        <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> an artist&rsquo;s picture by LIGO (T. Pyle). It is not a photograph or a measurement and it carries no guess mark.
      </Photo>
      <Links links={LINKS.myths} />

      {/* 2 */}
      <h3 style={h3Style}>2. A 99-year wait: how LIGO was built</h3>
      <p style={paragraph}>
        Einstein&rsquo;s prediction of 1916 waited for a machine that took a lifetime to build. This is the history, from the history that two of its founders, Kip Thorne and Rainer Weiss, wrote for Caltech in 2016.
      </p>
      <ul style={listStyle}>
        <li>
          <strong>Late 1970s to 1984.</strong> Thorne started a gravitational-wave group at Caltech led by Ronald Drever (from Glasgow, 1979) and Stan Whitcomb (1980). In <strong>1980</strong> the U.S. National Science Foundation (NSF) paid for a 40-metre prototype at Caltech and a 1.5-metre prototype at MIT, and for Weiss to plan the
          full design. In <strong>1984</strong> Caltech and MIT agreed to build LIGO together, led jointly by Drever, Weiss and Thorne.
        </li>
        <li>
          <strong>1990 to 1998.</strong> The National Science Board approved construction in <strong>1990</strong>, Congress paid the first year in <strong>1991</strong>, the two sites (Hanford, Washington and Livingston, Louisiana) were chosen in <strong>1992</strong>, and building ran from <strong>1994 to 1998</strong>.
        </li>
        <li>
          <strong>1999 to 2010.</strong> The first instruments were set up and tested from <strong>1999 to 2002</strong>, ran their first searches from <strong>2002 to 2005</strong>, and from <strong>2005 to 2010</strong> searched without finding any wave.
        </li>
        <li>
          <strong>2008 to 2015.</strong> NSF paid for the Advanced LIGO upgrade in <strong>2008</strong>; both detectors were overhauled from <strong>2010 to 2014</strong>; and on <strong>14 September 2015</strong> the new detectors made the first detection.
        </li>
      </ul>
      <p style={paragraph}>
        <strong>How long was the wait?</strong> From Einstein&rsquo;s 1916 prediction to 2015 is {h.yearsFromPredictionToDetection} years. From the 1984 agreement to the detection is {h.yearsFromJointPlanToDetection} years. <em>Two limits.</em> &ldquo;First searches from 2002 to 2005&rdquo; is the history&rsquo;s own wording; this page does not say &ldquo;first observing run in 2002&rdquo;. The{' '}
        {h.yearsFromPredictionToDetection} and {h.yearsFromJointPlanToDetection} are this page&rsquo;s arithmetic.
      </p>
      <TimelineDrawing />
      <TimelineCaption />
      <Links links={LINKS.history} />

      {/* 3 */}
      <h3 style={h3Style}>3. The detectors of the world</h3>
      <p style={paragraph}>One detector can say that something happened. Several can say where. Here are the ones that matter, as of 28 November 2026.</p>
      <div style={{ overflowX: 'auto', marginBottom: '0.75rem' }}>
        <table style={{ borderCollapse: 'collapse', width: '100%', fontSize: '0.875rem' }}>
          <thead>
            <tr>
              <th style={cell}>Detector</th>
              <th style={cell}>Where</th>
              <th style={cell}>Arms</th>
              <th style={cell}>Notes</th>
            </tr>
          </thead>
          <tbody>
            {table.map((r) => (
              <tr key={r.name}>
                <td style={cell}>
                  <strong>{r.name}</strong>
                </td>
                <td style={cell}>{r.where}</td>
                <td style={cell}>
                  {r.armKm} km{r.planned ? ' (planned)' : ''}
                </td>
                <td style={cell}>{NOTES[r.name]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul style={listStyle}>
        <li>
          <strong>Virgo</strong> is at the European Gravitational Observatory, a collaboration of the Italian and French governments. In <strong>August 2017</strong>, two weeks after joining, it helped pin down a signal&rsquo;s place in the sky (Experiment 6 does that arithmetic).
        </li>
        <li>
          <strong>KAGRA</strong> sits inside a mine, so it is &ldquo;exposed to much less seismic vibration&rdquo; than the surface detectors. A big earthquake in January 2024 damaged its mirror supports; it resumed observing on 12 June 2025.
        </li>
        <li>
          <strong>GEO600</strong> is the small veteran: it built the lasers for Advanced LIGO and has kept the world record for the strongest &ldquo;squeezed light&rdquo; in a detector since 2010.
        </li>
      </ul>
      <p style={paragraph}>
        <em>Two limits.</em> Dates and plans change. GEO600&rsquo;s first observing year and KAGRA&rsquo;s mirror temperature were not found on an official page, so neither is given.
      </p>
      <ArmLengthChart />
      <ArmLengthCaption />
      <Photo
        file="virgo-aerial-ego.jpg"
        alt="An aerial photograph of flat farmland near Pisa, Italy, with two long straight arms of the Virgo detector meeting at the lower right, where there are buildings, and hills in the distance."
        width={640}
        height={440}
        maxWidth={560}
      >
        <strong>Virgo from the air.</strong>{' '}
        <em>
          Credit: EGO/Virgo. Source: LIGO Lab, <ExternalLink href="https://www.ligo.caltech.edu/page/ligo-sister-facilities">&ldquo;Our Sister Facilities&rdquo;</ExternalLink>. This is a third-party picture; LIGO Lab says such pictures are available for journalistic, educational and personal uses, with restrictions on commercial use. Shown unchanged.
        </em>
        <br />
        <strong>How to read this picture.</strong> A real photograph of Virgo near Pisa. <strong>The two long straight lines</strong> across the fields are the arms, each 3 km long, meeting at an L. <strong>The buildings at the corner</strong> (lower right) hold the laser and the light detector.
        <br />
        <Look at="the two arms and the corner." means="the same L shape as LIGO's, but 3 km instead of 4." matters="a second detector with the same shape, on another continent, is what lets scientists check a signal and begin to say where it came from." />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a photograph of Virgo, credited to EGO/Virgo, hosted by LIGO Lab. It carries no guess mark.
      </Photo>
      <Photo
        file="geo600-aei-lueck.jpg"
        alt="A low aerial photograph of the GEO600 site near Hannover, Germany: grey cabin-like buildings and a car park with a blue van, fields behind, and one long straight tube running off toward the upper right."
        width={1000}
        height={497}
        maxWidth={640}
      >
        <strong>GEO600.</strong>{' '}
        <em>
          Credit: Harald Lück/AEI. Source: LIGO Lab, <ExternalLink href="https://www.ligo.caltech.edu/page/ligo-sister-facilities">&ldquo;Our Sister Facilities&rdquo;</ExternalLink>. This is a third-party picture; LIGO Lab says such pictures are available for journalistic, educational and personal uses, with restrictions on commercial use. Shown at a smaller size, with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> A real photograph of the GEO600 site near Hannover, from above. <strong>The grey buildings</strong> hold the instruments; <strong>the long straight line</strong> at the top right is one of its arms, only 600 m long.
        <br />
        <Look at="how small the buildings look beside the fields." means="this detector is much smaller than LIGO's." matters="it shows a detector does not need to be giant to be useful as a place to test new technology." />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a photograph of GEO600, credited to Harald Lück/AEI, hosted by LIGO Lab. It carries no guess mark.
      </Photo>
      <Links links={LINKS.detectors} />

      {/* 4 */}
      <h3 style={h3Style}>4. What makes a gravitational wave?</h3>
      <p style={{ ...paragraph, marginBottom: '0.25rem' }}>LIGO sorts waves into four kinds:</p>
      <ul style={listStyle}>
        <li>
          <strong>Continuous:</strong> a steady hum, for example from a spinning neutron star with a bump on it (LIGO: &ldquo;any bumps on or imperfections in the spherical shape of this star will generate gravitational waves as it spins&rdquo;).
        </li>
        <li>
          <strong>Compact binary inspiral:</strong> two black holes or neutron stars, or one of each, circling each other and spiralling in. &ldquo;So far, all of the objects LIGO has detected fall into this category.&rdquo;
        </li>
        <li>
          <strong>Stochastic:</strong> a random background, a mix of many sources, possibly including the Big Bang.
        </li>
        <li>
          <strong>Burst:</strong> a sudden, short signal, for example from a star blowing itself up.
        </li>
      </ul>
      <p style={paragraph}>
        <strong>Why not you?</strong> Every accelerating object makes waves (LIGO), but a person of about 70 kg is tiny beside a pair of black holes of {det.initialMassesSolar[0]} and {det.initialMassesSolar[1]} solar masses, about {det.initialMassesSolar[0] + det.initialMassesSolar[1]} solar masses together. That pair is about {sci(personVersusPair, 0)} times heavier ({det.initialMassesSolar[0] + det.initialMassesSolar[1]} &times; 1.989 &times; 10³⁰ kg &divide; 70
        kg). <em>(The Sun&rsquo;s mass is a standard figure with no source read here, and this page does not work out the strength of the waves from the masses.)</em>
      </p>
      <Links links={LINKS.sources} />

      {/* 5 */}
      <h3 style={h3Style}>5. How small is small? (try it)</h3>
      <p style={paragraph}>
        You met the number in Part 3 and in tutor point 6: a wave of strain 10⁻²¹ changes a 4 km arm by 4 × 10⁻¹⁸ metres. The strain is a fraction, so the change is &ldquo;fraction &times; length&rdquo;. <strong>Pick a length and see.</strong>
      </p>
      <SizeLadder />
      <p style={paragraph}>
        <em>Two limits.</em> The same strain is used for every length so that you can compare them; real waves from other sources have other strengths. Earth&rsquo;s width, the nearest star&rsquo;s distance and a proton&rsquo;s width are standard figures with no source read here (only LISA&rsquo;s 2.5 million km and LIGO&rsquo;s limit are sourced); the 0.04 millimetres is calculated.
      </p>
      <Links links={LINKS.small} />

      {/* 6 */}
      <h3 style={h3Style}>6. How scientists know it is not noise</h3>
      <p style={paragraph}>
        A LIGO mirror feels earthquakes anywhere in the world, traffic, farm machinery, aircraft, lightning and wind (LIGO Lab). So how can a signal be trusted?
      </p>
      <ul style={listStyle}>
        <li>
          <strong>Two detectors, 3,002 km apart.</strong> Each has its own local shaking. &ldquo;Computers ignore vibrations that differ&rdquo; and look only for those that look the same at both. A wave travelling at light speed takes at most about <strong>10 milliseconds</strong> to go from one to the other, so a similar signal more than 10 ms apart is
          thrown out (LIGO: &ldquo;vetoed&rdquo;).
        </li>
        <li>
          <strong>Known noise is measured and removed.</strong> Seismometers, magnetometers, microphones and gamma-ray detectors record the shaking so that it can be filtered out (LIGO FAQ).
        </li>
        <li>
          <strong>The shape must match the theory.</strong> Signals are compared with patterns &ldquo;derived directly from the equations of general relativity&rdquo; (LIGO FAQ).
        </li>
        <li>
          <strong>Many detectors agree.</strong> The more detectors feel the same signal at the same time, the more certain it is that it did not start on Earth.
        </li>
        <li>
          <strong>A very high bar.</strong> LIGO says it wants to be &ldquo;more than 99.9999% sure&rdquo; a signal was not Earthly noise before announcing a detection.
        </li>
      </ul>
      <p style={paragraph}>
        <strong>A trial run: the Big Dog (2010).</strong> LIGO and Virgo scientists secretly tested themselves. A few people added fake signals to the data without telling the analysts, to test &ldquo;the full procedure&rdquo;. On <strong>16 September 2010</strong> a strong signal appeared, seeming to come from the constellation Canis Major, the &ldquo;Big Dog&rdquo;. The teams treated it as real
        and wrote up a paper. The secret envelope was opened on <strong>14 March 2011</strong>: it was a &ldquo;blind injection&rdquo;, a fake. Their own estimate had been that a noise coincidence like it might happen <strong>once in 7,000 years</strong>, and &ldquo;no plausible scenario&rdquo; other than the injection could be found.
      </p>
      <p style={paragraph}>
        <strong>Try it: the 10 millisecond rule.</strong> Slide the gap between the two detectors&rsquo; signals.
      </p>
      <TenMillisecondRule />
      <p style={paragraph}>
        <em>Two limits.</em> &ldquo;Once in 7,000 years&rdquo; is the team&rsquo;s later estimate, not a measurement; &ldquo;more than 99.9999%&rdquo; is LIGO&rsquo;s stated goal. Which kind of fake signal was injected is not given here (it was not read on an official page).
      </p>
      <Links links={LINKS.noise} />

      {/* 7 */}
      <h3 style={h3Style}>7. Join in: Gravity Spy</h3>
      <p style={paragraph}>
        Even a good detector gets short bursts of noise called <strong>glitches</strong>: scattered laser light, ground vibration, a fault in the electronics. Zooniverse says glitches &ldquo;greatly complicate the identification and analysis of gravitational-wave signals&rdquo;. <strong>Gravity Spy</strong> asks volunteers to look at pictures of the data and sort the glitches into types, so that scientists can
        find where each comes from and fix it.
      </p>
      <ul style={listStyle}>
        <li>
          <strong>How many have helped.</strong> About 6.25 million classifications by about 40,000 volunteers, as counted by Zooniverse on 28 November 2026. The project started on 12 October 2016.
        </li>
        <li>
          <strong>What they found.</strong> Zooniverse says the volunteers &ldquo;identified multiple new types of glitch&rdquo;.
        </li>
        <li>
          <strong>Machines help too.</strong> Because &ldquo;there are too many glitches for humans to study all of them&rdquo;, the volunteers&rsquo; labels also train computer classifiers.
        </li>
        <li>
          <strong>Funding.</strong> The U.S. National Science Foundation.
        </li>
      </ul>
      <p style={paragraph}>
        <em>Two limits.</em> The counts are Zooniverse&rsquo;s own project figures read from its public data on one day, not a sentence on a page; the number of volunteers is Zooniverse&rsquo;s field &ldquo;classifiers&rdquo;, which may count each login once.
      </p>
      <Links links={LINKS.spy} />

      {/* 8 */}
      <h3 style={h3Style}>8. The network grows: detections and sky patches</h3>
      <p style={paragraph}>
        <strong>How many so far?</strong> LIGO, Virgo and KAGRA report <strong>{counts.confirmedGwtc5} confirmed gravitational-wave events since the first in 2015</strong>, in the catalogue &ldquo;GWTC-5.0&rdquo; of <strong>26 May 2026</strong>; {counts.newInGwtc5} were new in that release (10 April 2024 to 28 January 2025). The whole fourth observing run, which ended on 19 November 2025, produced
        &ldquo;approximately {counts.fourthRunApprox} significant&rdquo; signals, not all catalogued yet. <em>This count grows every time new data are released.</em>
      </p>
      <p style={paragraph}>
        <strong>Where in the sky?</strong> Two detectors can only narrow a signal to &ldquo;100 to 1,000 square degrees of sky&rdquo;; adding a third helps; LIGO says adding LIGO-India would improve it &ldquo;to just 10 square degrees&rdquo;; the best so far, event GW240615 with LIGO Hanford, LIGO Livingston and Virgo, was placed &ldquo;within an area of just {sky[4].squareDegrees} square degrees&rdquo;.
      </p>
      <SkyPatchChart />
      <SkyPatchCaption />
      <p style={paragraph}>
        <strong>How many detectors do you need?</strong> LIGO says two are the minimum to be sure a signal is real; &ldquo;at least four comparable detectors&rdquo; operating together are needed to place a source anywhere in the sky; LIGO-India &ldquo;will be the all-important fifth&rdquo;. <em>Two limits.</em> The sky areas are LIGO&rsquo;s quoted figures for typical and best cases; the percentages are calculated
        here. Experiment 6 shows how the arrival times give a direction.
      </p>
      <Links links={LINKS.network} />

      {/* 9 */}
      <h3 style={h3Style}>9. The future, and three kinds of &ldquo;pitch&rdquo;</h3>
      <p style={paragraph}>
        Waves come in very different &ldquo;pitches&rdquo;, and one kind of detector can only feel one range, &ldquo;just as human ears are sensitive to a certain range of sound frequencies&rdquo; (LIGO).
      </p>
      <FrequencyBandChart />
      <FrequencyBandCaption />
      <p style={paragraph}>
        <strong>LISA.</strong> Three spacecraft flying in a triangle behind the Earth, <strong>2.5 million km</strong> from each other, linked by lasers; its mirrors are free-floating cubes (ESA). Launch planned <strong>about 2035</strong> (ESA says &ldquo;August 2035&rdquo; as of mid 2026; NASA says &ldquo;mid-2030s&rdquo;); designed to detect waves such as those from the merging of giant black holes in the middles of galaxies.
      </p>
      <Photo
        file="lisa-inspired-artwork-esa.jpg"
        alt="An artist's picture on a dark teal background of galaxies and a faint bending grid, with two black holes merging in the middle and a glowing red-and-white triangle of laser lines to the left."
        width={1200}
        height={630}
        maxWidth={640}
      >
        <strong>&ldquo;LISA-inspired artwork&rdquo;.</strong>{' '}
        <em>
          Credit: ESA. Source: <ExternalLink href="https://www.esa.int/media/lisa-inspired-artwork">ESA</ExternalLink> (25 January 2024). ESA gives the licence as &ldquo;CC BY-SA 3.0 IGO or ESA Standard Licence&rdquo;; this page uses the ESA Standard Licence, which allows educational use free of charge with the credit &copy;ESA, with no change (
          <ExternalLink href="https://www.esa.int/terms-and-conditions/terms-and-conditions-for-images-and-videos">ESA&rsquo;s terms</ExternalLink>). Shown uncropped.
        </em>
        <br />
        <strong>How to read this picture.</strong> An artist&rsquo;s picture made for ESA. <strong>The red-and-white triangle</strong> is the three LISA spacecraft joined by laser beams. <strong>The two dark discs in the middle</strong> are two black holes merging, with the ripples they make drawn as a bending grid. <strong>The small spirals</strong> are galaxies.
        <br />
        <Look at="the triangle and the merging pair." means="LISA is meant to catch waves from giant black holes colliding, by watching how the three corners move as a wave passes." matters="its arms would be 2.5 million km long, so it can feel waves of a much lower pitch than the ground detectors." />
        <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> an ESA illustration; the spacecraft and the merger are not to scale. It carries no guess mark.
      </Photo>
      <p style={paragraph}>
        <strong>Pulsar timing.</strong> In June 2023 the NANOGrav team reported <strong>evidence</strong> of a low-frequency background, using 15 years of timing from 68 pulsars (spinning neutron stars whose pulses are very stable, &ldquo;precise cosmic timepieces&rdquo;). A wave stretches and squeezes space so that some pulses arrive a few hundred billionths of a second early or late; the pattern across many pairs of pulsars
        matches what general relativity predicts. It is &ldquo;evidence&rdquo;, not a detection (the paper&rsquo;s abstract gives about 3 to 4 &sigma;), and may come from pairs of giant black holes, &ldquo;although more exotic&rdquo; sources &ldquo;cannot be excluded&rdquo;.
      </p>
      <Photo
        file="pulsar-timing-array-nanograv-simonnet.jpg"
        alt="An artist's picture in dark blue and teal: a bending glowing grid across the lower half, several bright stars with trailing beams, and a pair of black holes in a swirling disc at the upper left."
        width={1200}
        height={960}
        maxWidth={560}
      >
        <strong>A pulsar-timing array, as an artist sees it.</strong>{' '}
        <em>
          Credit: Aurore Simonnet for the NANOGrav Collaboration. Source: <ExternalLink href="https://nanograv.org/news/15yrRelease">NANOGrav</ExternalLink>. NANOGrav&rsquo;s <ExternalLink href="https://nanograv.org/resources/press">press page</ExternalLink> says its media assets are licensed under a Creative Commons Attribution 4.0 International License.
          Shown unchanged. NANOGrav&rsquo;s caption: &ldquo;Artist&rsquo;s interpretation of an array of pulsars being affected by gravitational ripples produced by a supermassive black hole binary in a distant galaxy.&rdquo;
        </em>
        <br />
        <strong>How to read this picture.</strong> An artist&rsquo;s picture. <strong>The bright stars with beams</strong> are pulsars. <strong>The bending grid</strong> is spacetime, rippled by a wave. <strong>The pair of black holes at the upper left</strong> is the kind of source that may have made it.
        <br />
        <Look at="the beams crossing the rippling grid." means="the ripples change how long each pulsar's pulse takes to reach us, a little early or late." matters="the pulsars act like a galaxy-sized detector for the slowest waves of all." />
        <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> an illustration by Aurore Simonnet for the NANOGrav Collaboration (CC BY 4.0). It carries no guess mark.
      </Photo>
      <p style={paragraph}>
        <strong>On the ground.</strong> Two further detectors are being planned: <strong>Einstein Telescope</strong> (three 10 km tunnels 250 to 300 m underground; its site is expected to be chosen &ldquo;probably in 2027&rdquo;) and <strong>Cosmic Explorer</strong> (a 40 km and a 20 km detector in the United States; recommended, not yet funded for construction). <strong>GEO600 will close at the end of 2026</strong>, and the
        next joint observing run (O5) is &ldquo;currently planned to start in 2028&rdquo;. <em>Two limits.</em> Dates are plans and change; the ranges in the chart are approximate and partly calculated, and no single official page gives all three numbers.
      </p>
      <Links links={LINKS.future} />

      <p style={{ ...paragraph, marginTop: '2rem', fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        <strong>Source note.</strong> {GUIDE_LINK_COUNT} links, each opening in a new tab. The pages were read through summaries on 28 November 2026, so a quotation should be checked against the live page. Some text in this guide is this page&rsquo;s own reading and not from a page that was read: the sentence that a gravitational wave does not need air to travel through (section 1); the comparison of a person with two black holes
        and its figure for the Sun&rsquo;s mass (section 4); the size ladder&rsquo;s standard figures for Earth&rsquo;s width, the nearest star and a proton (section 5); and the frequency ranges for LISA and pulsar timing, which are calculated from the periods the pages give (section 9). Dates, counts and plans change.
      </p>
    </div>
  )
}

const cell: CSSProperties = { border: '1px solid var(--border-color, #ccc)', padding: '0.4rem 0.6rem', textAlign: 'left', verticalAlign: 'top' }
const NOTES: Record<string, string> = {
  'LIGO Hanford': 'arid shrub-steppe; the two LIGO sites are 3,002 km apart',
  'LIGO Livingston': 'in a pine forest',
  Virgo: 'began observing in 2007; upgraded to Advanced Virgo by 2017; rejoined the network in April 2024',
  KAGRA: 'underground; mirrors cooled to cut thermal noise',
  GEO600: 'tests the technology for all the others; will cease operations at the end of 2026',
  'LIGO-India': 'approved April 2023; "first observations expected by the end of the decade"',
}
