import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  AREA_JUMPS,
  AREA_SLIDER_DEG2,
  areaReadout,
  cameraReadout,
  EUCLID_FIELD_ESA_DEG2,
  EUCLID_PART_TWO_DEFAULTS,
  EUCLID_RESULTS,
  EUCLID_TECH,
  FIRST_RELEASE,
  HUBBLE_CAMERAS,
  moonAreaDeg2,
  QUICK_RELEASE,
  SURVEY_AREA,
  SURVEY_YEARS,
  type HubbleCamera,
} from '../physics/euclidChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { DrawingArea, DrawingFields } from './EuclidChapterDrawings'
import { ESA_TERMS_URL, percentOfSkyText, squareDegreesText } from './EuclidChapterPictures'
import { ExternalLink } from './TidalEffectExperiment'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 7 (Euclid): the field guide, shown after the tutor's explanation (the Gravity 7 standard). The wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Sources, read on 2026-12-23 (the image pages as raw HTML by an agent, the rest through a tool that returns summaries, so quotations must be re-checked on the pages): ESA's Euclid pages, the first-release pages at
// cosmos.esa.int, the mission's papers, NASA's and Caltech's Euclid pages. Every number comes from the physics module (CLAUDE.md §9).
// The pictures: ESA's northern-sky mosaic of 12 November 2026 and its Moon-and-field picture are the files ESA offers, unchanged (3840 x 2160 and 1920 x 2138); Euclid's view of the Perseus cluster is reduced in size
// (8800 to 1600 pixels, nothing else changed). Each is credited as ESA prints it, with the licence line "CC BY-SA 3.0 IGO or ESA Standard Licence" and ESA's terms linked. Whether a reduced copy counts as an
// adaptation under CC BY-SA was not confirmed, so the caption says "reduced in size". Nothing is drawn on a picture by this page. Nothing here says what the learner was asked to predict before they have predicted
// it (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const
const LICENCE = 'CC BY-SA 3.0 IGO or ESA Standard Licence'
const sig = (x: number, digits = 4) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })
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

function Picture({ file, alt, width, height, children }: { file: string; alt: string; width: number; height: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img src={`${BASE}images/our-eyes-euclid/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: `min(100%, ${width}px)` }} />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

// ---- Try it 1: how much sky? ----
function TryArea() {
  const [areaLog, setAreaLog] = useState<number>(Math.log10(EUCLID_PART_TWO_DEFAULTS.areaDeg2))
  const [jump, setJump] = useState<string | null>('first')
  const jumped = AREA_JUMPS.find((j) => j.id === jump)
  const area = jumped ? jumped.areaDeg2 : Number(Math.pow(10, areaLog).toPrecision(3))
  const r = areaReadout(area, 'uvis')
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="euclid-guide-area">
      <p style={{ ...paragraph, fontWeight: 'bold' }}>Try it: how much sky?</p>
      <p style={small}>Pick an area. These are separate from the settings in Part 2, and they change nothing else on the page.</p>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Area: {squareDegreesText(area)}</div>
      <input
        type="range"
        min={Math.log10(AREA_SLIDER_DEG2.min)}
        max={Math.log10(AREA_SLIDER_DEG2.max)}
        step={0.005}
        value={areaLog}
        onChange={(e) => {
          setAreaLog(Number(e.target.value))
          setJump(null)
        }}
        aria-label="Guide: area of sky, from 0.5 to 41,253 square degrees, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {AREA_JUMPS.map((j) => (
          <button
            key={j.id}
            type="button"
            className={`toggle-button${jump === j.id ? ' is-selected' : ''}`}
            style={buttonStyle}
            onClick={() => {
              setAreaLog(Math.log10(j.areaDeg2))
              setJump(j.id)
            }}
          >
            {j.label} ({sig(j.areaDeg2, 5)})
          </button>
        ))}
      </div>
      <p style={small}>
        {squareDegreesText(area)} is <strong>{percentOfSkyText(r.sharePercent)}</strong> of the whole sky, <strong>{count(r.moons)} full Moons</strong>, or {count(r.euclidPictures)} Euclid pictures (with no overlap).
      </p>
      <p style={small}>
        <strong>A worked moment.</strong> Take the planned survey of {SURVEY_AREA.paper.toLocaleString('en-US')} square degrees: {SURVEY_AREA.paper.toLocaleString('en-US')} ÷ 41,253 = {(areaReadout(SURVEY_AREA.paper, 'uvis').sharePercent / 100).toFixed(4)}, or {percentOfSkyText(areaReadout(SURVEY_AREA.paper, 'uvis').sharePercent)} of the sky; and {SURVEY_AREA.paper.toLocaleString('en-US')} ÷ {EUCLID_FIELD_ESA_DEG2} = {count(areaReadout(SURVEY_AREA.paper, 'uvis').euclidPictures)} pictures if none overlapped.
      </p>
      <DrawingArea areaDeg2={area} camera="uvis" />
    </div>
  )
}

// ---- Try it 2: wide or sharp? ----
function TryFields() {
  const [camera, setCamera] = useState<HubbleCamera['id']>('uvis')
  const c = cameraReadout(camera)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="euclid-guide-fields">
      <p style={{ ...paragraph, fontWeight: 'bold' }}>Try it: wide or sharp?</p>
      <p style={small}>Choose a Hubble camera and see its picture beside one Euclid picture and the full Moon, all to one scale.</p>
      <div style={{ margin: '0.5rem 0' }}>
        {HUBBLE_CAMERAS.map((h) => (
          <button key={h.id} type="button" className={`toggle-button${camera === h.id ? ' is-selected' : ''}`} style={buttonStyle} onClick={() => setCamera(h.id)}>
            {h.name} ({h.widthArcsec} × {h.heightArcsec} arcseconds)
          </button>
        ))}
      </div>
      <p style={small}>
        Euclid’s picture is {count(c.ratioEsa)} times Hubble’s {c.camera.name} field with ESA’s {EUCLID_FIELD_ESA_DEG2} square degrees.
      </p>
      <DrawingFields camera={camera} />
    </div>
  )
}

export function EuclidChapterFieldGuide() {
  const t = EUCLID_TECH
  const r = EUCLID_RESULTS
  const lookMoon: LookFor[] = [
    {
      look: 'the full Moon in the middle, and the grid of dark lines behind it.',
      means: 'the Moon is shown on a Euclid picture, so you can see how much sky one picture holds next to it: the Moon fills a good part of the width. The dark lines and bars are this page’s own reading of the gaps between the camera’s chips; the pages read do not label them.',
      matters: 'it is the same comparison as Picture 2, but with a photograph of the Moon, so you can see the yardstick.',
    },
  ]
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: `4px solid ${GUIDE}` }} data-testid="euclid-field-guide">
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: Euclid</h3>
      <p style={paragraph}>
        A short guide to go with what you have just worked out: two things to try, the story of the telescope, what it has found, and where it stands today. Pictures are ESA’s, credited as printed. Links open in a new tab.
      </p>

      <Section n={1} title="How much sky? (try it)">
        <TryArea />
      </Section>

      <Section n={2} title="Wide or sharp? (try it)">
        <TryFields />
      </Section>

      <Section n={3} title="Euclid’s story">
        <p style={paragraph}>
          Euclid was launched on {t.launchDate} on a {t.rocket} rocket from {t.launchSite}, and reached L2 in late July 2023. Its first test pictures came on {t.firstTestImages}, and its first full-colour pictures, of the Perseus cluster, the Horsehead Nebula and three other objects, were released on {t.firstColourImages}. Its survey began on {t.surveyStart} and is planned to last {SURVEY_YEARS} years. Soon after launch, water ice formed on its visible camera’s optics and cut the light by about {r.iceFix.lightLostPercentPerMonth} percent a month; ESA heated the mirror and the camera got about {r.iceFix.moreLightPercent} percent more light “almost immediately” (26 March 2024), and expects to repeat this every {r.iceFix.repeatMonths} months.
        </p>
        <p style={paragraph}>
          ESA has released its data in steps: early pictures in May 2024, a first quick look of {QUICK_RELEASE.areaDeg2} square degrees on {t.quickReleaseDate}, a second quick release on {t.secondQuickReleaseDate}, and the first big release, “DR1-Foundation”, on {FIRST_RELEASE.date}. A complete first release is due in {FIRST_RELEASE.fullReleaseDate}. ESA’s timeline page lists later releases as tentative (a second complete release in {r.tentative.secondFull} and a third in {r.tentative.third}), and says that “data release dates are tentative and will have to be confirmed”. This page takes those dates as a plan, not as a fact.
        </p>
        <Deeper
          items={[
            { href: 'https://www.esa.int/missions/about-us/directorates/science/euclid', label: 'ESA: the Euclid mission page', what: 'the mission in one page, with the latest news' },
            { href: 'https://www.cosmos.esa.int/web/euclid/timeline', label: 'ESA’s Euclid science pages: the timeline', what: 'the mission’s dates and the planned releases' },
            { href: 'https://www.cosmos.esa.int/web/euclid/euclid-dr1', label: 'ESA’s Euclid science pages: the first big release', what: 'what is in the data of 12 November 2026' },
          ]}
        />
      </Section>

      <Section n={4} title="What Euclid found">
        <p style={paragraph}>
          The pictures below show three things: a piece of the map that the first big release made, the Moon beside one Euclid picture, and one of Euclid’s first pictures. The first big release has “over {FIRST_RELEASE.galaxiesMillion} million galaxies”, “around {r.firstRelease.strongLensCandidates.toLocaleString('en-US')} strong gravitational lensing candidates” (galaxies that bend the light of others behind them), “over {r.firstRelease.quasarCandidatesMillion} million quasar candidates” and the spectra of “more than {r.firstRelease.spectraMillion} million sources”, in {FIRST_RELEASE.gigabytesMillion} million gigabytes (ESA).
        </p>

        <Picture file="euclid-dr1-northern-mosaic-3840.jpg" width={3840} height={2160} alt="Two irregular patches of sky filled with faint stars and galaxies on a black background, joined at a corner. The left patch has faint blue wisps in it; the right patch is darker and more crowded with points of light.">
          <strong>A mosaic of Euclid’s observations in the northern sky, from the first big release.</strong> It is made of many Euclid pictures laid side by side, which is the idea of a survey; the black notches and gaps are where no picture was taken (this page’s own reading). <em>Image: ESA/Euclid/Euclid Consortium/NASA, image processing by J.-C. Cuillandre and E. Bertin, “Mosaic of Euclid observations in the northern sky”, 12 November 2026, licence “{LICENCE}”, shown unchanged at the size that ESA offers, 3,840 × 2,160 pixels. See <ExternalLink href="https://www.esa.int/media/about-us/directorates/science/euclid/mosaic-of-euclid-observations-in-the-northern-sky">ESA’s page for the picture</ExternalLink> and <ExternalLink href={ESA_TERMS_URL}>ESA’s terms for images</ExternalLink>.</em>
          <br />
          This page did not read how much of the release this mosaic is, so it gives no figure for it.
        </Picture>
        <CaptionBlock
          title="the mosaic"
          intro="Two patches of sky, made of many Euclid pictures laid side by side."
          bullets={[
            <>
              <strong>The two irregular patches</strong> are the parts of the sky that Euclid photographed, in the northern sky, as far as the first big release goes. <strong>The black background</strong> is sky that is not yet photographed in this release. <strong>The dots and smudges</strong> are stars and galaxies.
            </>,
          ]}
          worked={null}
          lookFor={[
            {
              look: 'the ragged edges and the small black rectangles inside the patches.',
              means: 'the patches are made of separate pictures with straight edges, and the small black rectangles are places that no picture covered at that time (this page’s own reading of the picture).',
              matters: 'it shows a survey being built from tiles, one picture next to another, which is the idea of this chapter.',
            },
          ]}
          whereFrom={
            <>
              <em>Recorded by Euclid and processed by ESA and the Euclid Consortium</em>, shown unchanged. <em>This page’s own reading:</em> what the black notches are. This page adds nothing to the picture.
            </>
          }
        />

        <Picture file="euclid-moon-and-field-1920.png" width={1920} height={2138} alt="The full Moon, a grey disc with craters, laid over a Euclid picture of dense white star dots on black, divided by dark lines into a grid of squares.">
          <strong>The full Moon on one Euclid picture.</strong> <em>Image: ESA/ESA/Euclid/Euclid Consortium/NASA, S. Brunier (credit printed with the doubled “ESA/ESA”), “Euclid’s wide-eyed look at the cosmos”, 7 November 2023, licence “{LICENCE}”, shown unchanged at the size that ESA offers, 1,920 × 2,138 pixels. See <ExternalLink href="https://www.esa.int/ESA_Multimedia/Images/2023/11/Euclid_s_wide-eyed_look_at_the_cosmos">ESA’s page for the picture</ExternalLink> and <ExternalLink href={ESA_TERMS_URL}>ESA’s terms for images</ExternalLink>.</em>
        </Picture>
        <CaptionBlock
          title="the Moon picture"
          intro="The full Moon laid over a Euclid picture, so that you can see the two sizes together."
          bullets={[
            <>
              <strong>The grey disc</strong> is the full Moon, about half a degree across ({moonAreaDeg2().toFixed(3)} square degrees). <strong>The speckled background</strong> is one Euclid picture, of about {EUCLID_FIELD_ESA_DEG2} square degrees. ESA’s page says that the Moon is about half a degree across and Euclid’s field about 0.7° by 0.7°.
            </>,
          ]}
          worked={null}
          lookFor={lookMoon}
          whereFrom={
            <>
              <em>Recorded by Euclid, and ESA’s picture of the Moon</em>, shown unchanged. <em>This page’s own reading:</em> what the dark lines are. This page adds nothing to the picture.
            </>
          }
        />

        <Picture file="euclid-perseus-cluster-1600.jpg" width={1600} height={1600} alt="A dense field of galaxies and stars on a black background, with a bright clump of large golden galaxies at the lower left.">
          <strong>Euclid’s view of the Perseus cluster of galaxies.</strong> One of Euclid’s first full-colour pictures, released on {t.firstColourImages}. <em>Image: ESA/Euclid/Euclid Consortium/NASA, image processing by J.-C. Cuillandre (CEA Paris-Saclay), G. Anselmi, “Euclid’s view of the Perseus cluster of galaxies”, 7 November 2023, licence “{LICENCE}”, reduced in size (from 8,800 × 8,800 to 1,600 × 1,600 pixels) with nothing else changed. See <ExternalLink href="https://www.esa.int/ESA_Multimedia/Images/2023/11/Euclid_s_view_of_the_Perseus_cluster_of_galaxies">ESA’s page for the picture</ExternalLink> and <ExternalLink href={ESA_TERMS_URL}>ESA’s terms for images</ExternalLink>.</em>
          <br />
          This page does not describe what the many objects in it are, because the page for the picture was read for its credit, licence and size only.
        </Picture>

        <p style={paragraph}>
          On {r.mostDistantQuasar.date} ESA reported the most distant quasar that Euclid has found, a black hole of about 360 million Suns, as it was {r.mostDistantQuasar.millionYearsAfterBigBang} million years after the Big Bang (ESA’s Euclid news).
        </p>
        <Deeper
          items={[
            { href: 'https://www.esa.int/articles/about-us/directorates/science/euclid/euclid-s-instruments', label: 'ESA: Euclid’s instruments', what: 'the two cameras and the size of their pictures' },
            { href: 'https://www.esa.int/articles/about-us/directorates/science/euclid/the-dark-universe', label: 'ESA: The dark Universe', what: 'what Euclid is for' },
            { href: 'https://arxiv.org/abs/2405.13491', label: 'Euclid Collaboration: the overview of the mission (arXiv:2405.13491)', what: 'for astronomers' },
            { href: 'https://arxiv.org/abs/2611.16510', label: 'Euclid Collaboration: the first release (arXiv:2611.16510)', what: 'for astronomers' },
          ]}
        />
      </Section>

      <Section n={5} title="Where Euclid stands in December 2026">
        <ul style={{ ...paragraph, paddingLeft: '1.25rem' }}>
          <li>ESA’s pages describe the survey as under way, from L2.</li>
          <li>
            The first big release came out on {FIRST_RELEASE.date}, and a complete first release is due in {FIRST_RELEASE.fullReleaseDate}.
          </li>
          <li>No page read gives how much of the survey is done in December 2026; the last figure read is {t.progress.deg2.toLocaleString('en-US')} square degrees on {t.progress.date} (Caltech), and the old ESA factsheet says the nominal mission ends in 2028.</li>
          <li>Nothing is said here about Euclid’s funding: no page read gives it.</li>
        </ul>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Facts that may change:</strong> the survey’s progress, the dates of the releases, the end of the mission, and the numbers on ESA’s pages, which differ from one another in places. Check the pages above for the latest.
        </p>
      </Section>

      <Section n={6} title="Next">
        <p style={paragraph}>The next chapter looks at Roman, a telescope launched in 2026 that takes wide pictures like Euclid’s, and how many Hubble pictures fit in one of Roman’s.</p>
      </Section>

      <p style={{ ...small, color: 'var(--text-muted)' }}>
        <strong>Where this guide comes from.</strong> The mission facts, the release dates and the quotations are from ESA’s, NASA’s and Caltech’s pages and the mission’s papers, read on 23 December 2026 through a tool that summarises pages, so exact wording should be checked on the pages. The sky’s area, the Moon’s area and every count are this page’s own working. The tiling comparison, the readings of the pictures’ notches and lines, and the comparison with measuring people are this page’s own, and are said to be.
      </p>
    </div>
  )
}
