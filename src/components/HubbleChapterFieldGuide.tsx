import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  diffractionLimitArcsec,
  HUBBLE_MIRROR_M,
  HUBBLE_STORY,
  lightGatheredRatio,
  MIRRORS,
  MIRROR_SLIDER_M,
  PUPIL_DARK_ADAPTED_M,
  type MirrorId,
} from '../physics/hubbleChapter'
import { TELESCOPE_BANDS } from '../physics/whyGoToSpace'
import { lightGatheredText, wavelengthText, widthText, withCommas } from './HubbleChapterPictures'
import { ExternalLink } from './TidalEffectExperiment'

// Our Eyes in Space, Chapter 1 (Hubble): the field guide, shown after the tutor's explanation (the Gravity 7 standard). The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Sources, all read by helper agents on 2026-12-21 through a tool that returns summaries (so quotations are close paraphrase and must be re-checked on the pages): NASA's "The History of Hubble", "About Hubble",
// "Hubble Optics", "Hubble Deep Fields", the Hubble overview, "Comparison of Imaging from the Ground and Space", the 2022 expansion-rate release, the 29 October 2026 request-for-information article, NASA's
// "Hubble one-gyro mode" page, and the STScI Hubble handbook; the four NASA picture pages (credits as printed there). Every number comes from the physics module (CLAUDE.md §9). The sliders' numbers are the
// learner's own trial values. The four pictures are NASA's, used under NASA's media guidelines (read 2026-12-21: not subject to copyright in the United States; NASA to be acknowledged; no endorsement implied);
// each was downloaded 2026-12-21, checked as a real JPEG, viewed, and resized where it was large, with no other change. No ESA/Hubble picture is used (its licence page could not be read). Nothing here is white
// (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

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
  optics: { href: 'https://science.nasa.gov/mission/hubble/observatory/design/optics/', label: 'NASA Science: Hubble Optics', what: 'the mirror, how much light it collects compared with an eye, and how fine a detail Hubble can tell apart, as NASA states them.' },
  kids: { href: 'https://www.nasa.gov/learning-resources/for-kids-and-students/what-is-the-hubble-space-telescope/', label: 'NASA: What Is the Hubble Space Telescope?', what: 'a short introduction for students.' },
  comparison: { href: 'https://science.nasa.gov/asset/hubble/comparison-of-imaging-from-the-ground-and-space/', label: 'NASA Science: Comparison of Imaging from the Ground and Space', what: 'a ground telescope’s “seeing” beside Hubble’s sharpness (a 2004 page).' },
  m100: { href: 'https://science.nasa.gov/asset/hubble/galaxy-m100-resolution-comparison', label: 'NASA Science: Galaxy M100 Resolution Comparison', what: 'the picture in section 2, with NASA’s own account of its four panels.' },
  openstax: { href: 'https://courses.lumenlearning.com/suny-physics/chapter/27-6-limits-of-resolution-the-rayleigh-criterion/', label: 'OpenStax College Physics: Limits of Resolution, the Rayleigh Criterion', what: 'a university textbook’s formula for the smallest detail a telescope can tell apart, worked for Hubble.' },
  history: { href: 'https://science.nasa.gov/mission/hubble/overview/the-history-of-hubble/', label: 'NASA Science: The History of Hubble', what: 'the launch, the flawed mirror, the 1993 repair and the later servicing missions.' },
  about: { href: 'https://science.nasa.gov/mission/hubble/overview/about-hubble/', label: 'NASA Science: About Hubble', what: 'the instruments, the five servicing trips by shuttle crews and key facts.' },
  sm4: { href: 'https://science.nasa.gov/image-detail/hubble-released-at-end-of-sm4/', label: 'NASA Science: Hubble Released at Conclusion of Servicing Mission 4', what: 'the photograph in section 3, with its caption.' },
  mirror: { href: 'https://science.nasa.gov/image-detail/space-telescope-st-primary-mirror-inspection-after-coating-3/', label: 'NASA Science: HST Primary Mirror Inspection', what: 'the photograph in section 1, with its caption.' },
  deepFields: { href: 'https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubble-deep-fields/', label: 'NASA Science: Hubble Deep Fields', what: 'the 1995 Deep Field and the deeper fields that followed.' },
  udf: { href: 'https://science.nasa.gov/asset/hubble/the-hubble-ultra-deep-field', label: 'NASA Science: The Hubble Ultra Deep Field', what: 'the picture in section 4, with its release details.' },
  expansion: { href: 'https://science.nasa.gov/missions/hubble/hubble-reaches-new-milestone-in-mystery-of-universes-expansion-rate/', label: 'NASA Science: Hubble Reaches New Milestone in Mystery of Universe’s Expansion Rate', what: 'the 2022 release behind the 73 against 67.5.' },
  paper: { href: 'https://arxiv.org/abs/2112.04510', label: 'Riess and others (arXiv 2112.04510)', what: 'the paper behind that release (the abstract page).' },
  overview: { href: 'https://science.nasa.gov/mission/hubble/overview/', label: 'NASA Science: Hubble Space Telescope overview', what: 'the key facts, the totals and the years of operation.' },
  rfi: { href: 'https://science.nasa.gov/missions/hubble/nasa-explores-potential-commercial-servicing-for-hubble-telescope/', label: 'NASA Science: NASA Explores Potential Commercial Servicing for Hubble Telescope', what: 'the October 2026 request for information about boosting, servicing or retiring Hubble.' },
  gyro: { href: 'https://science.nasa.gov/mission/hubble/observatory/design/hubble-one-gyro-mode/', label: 'NASA Science: Hubble One-Gyro Mode', what: 'how Hubble points with fewer gyroscopes, and what it costs.' },
  stsci: { href: 'https://hst-docs.stsci.edu/hstos', label: 'STScI: HST Overview and Status', what: 'the technical status of the telescope (a more technical page).' },
}

const NASA_GUIDELINES = 'https://www.nasa.gov/nasa-brand-center/images-and-media/'

// A credited NASA picture with its full caption (CLAUDE.md §14): where it comes from, what it shows, what to look at.
function Figure({ file, alt, width, height, caption, credit, pageHref, pageLabel, resized, children }: { file: string; alt: string; width: number; height: number; caption: string; credit: string; pageHref: string; pageLabel: string; resized: boolean; children: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img src={`${BASE}images/our-eyes-hubble/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }} />
      <figcaption style={captionStyle}>
        <strong>{caption}</strong>{' '}
        <em>
          Credit: {credit}, via <ExternalLink href={pageHref}>{pageLabel}</ExternalLink>. NASA content, used for education under <ExternalLink href={NASA_GUIDELINES}>NASA’s media guidelines</ExternalLink>, with NASA acknowledged as the source.
          {resized ? ` A resized copy (${width} × ${height} pixels), with no other change.` : ` The original size (${width} × ${height} pixels), with no change.`}
        </em>
        <br />
        {children}
      </figcaption>
    </figure>
  )
}

// ---- Section 1: a light bucket (try it) ----
function LightBucket() {
  const [log, setLog] = useState(Math.log10(HUBBLE_MIRROR_M))
  const [mirror, setMirror] = useState<MirrorId | null>('hubble')
  const width = Math.pow(10, log)
  const choose = (id: MirrorId) => {
    setMirror(id)
    setLog(Math.log10(MIRRORS.find((m) => m.id === id)!.diameterM))
  }
  return (
    <div style={{ margin: '0.75rem 0 1rem', padding: '0.75rem 1rem', border: '1px solid var(--border-color, #ccc)', borderRadius: '6px' }}>
      <label htmlFor="hubble-guide-bucket" style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Mirror width: {widthText(width)}
      </label>
      <input
        id="hubble-guide-bucket"
        type="range"
        min={Math.log10(MIRROR_SLIDER_M.min)}
        max={Math.log10(MIRROR_SLIDER_M.max)}
        step={0.01}
        value={log}
        onChange={(event) => {
          setMirror(null)
          setLog(Number(event.target.value))
        }}
        aria-label="Mirror width for the light-bucket try-it, from 7 millimetres to 10 metres, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {MIRRORS.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => choose(m.id)}
            className={`toggle-button${mirror === m.id ? ' is-selected' : ''}`}
            style={{ marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.4rem 0.8rem', fontSize: '0.8125rem' }}
          >
            {m.name}
          </button>
        ))}
      </div>
      <p style={{ ...paragraph, margin: 0 }} data-testid="hubble-guide-bucket-readout">
        A <strong>{widthText(width)}</strong> opening gathers <strong>{lightGatheredText(width, PUPIL_DARK_ADAPTED_M)}</strong>, and <strong>{lightGatheredText(width, HUBBLE_MIRROR_M, 'Hubble’s mirror')}</strong>. These are your own trial values, from the area rule.
      </p>
    </div>
  )
}

// ---- Section 2: how sharp, and why (try it) ----
function SharpnessAndColour() {
  const [log, setLog] = useState(Math.log10(550e-9))
  const wavelength = Math.pow(10, log)
  const hubble = TELESCOPE_BANDS.find((b) => b.id === 'hubble')!
  const webb = TELESCOPE_BANDS.find((b) => b.id === 'webb')!
  const inRange = (b: { minM: number; maxM: number }) => wavelength >= b.minM && wavelength <= b.maxM
  const arc = (v: number) => (v < 1 ? Number(v.toPrecision(3)) : Number(v.toPrecision(3)))
  return (
    <div style={{ margin: '0.75rem 0 1rem', padding: '0.75rem 1rem', border: '1px solid var(--border-color, #ccc)', borderRadius: '6px' }}>
      <label htmlFor="hubble-guide-colour" style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Colour of light: {wavelengthText(wavelength)}
      </label>
      <input
        id="hubble-guide-colour"
        type="range"
        min={Math.log10(300e-9)}
        max={Math.log10(28e-6)}
        step={0.01}
        value={log}
        onChange={(event) => setLog(Number(event.target.value))}
        aria-label="Wavelength of light for the sharpness try-it, from 300 nanometres to 28 micrometres, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <p style={{ ...paragraph, margin: '0.5rem 0 0' }} data-testid="hubble-guide-colour-readout">
        For light of {wavelengthText(wavelength)}, a perfect {HUBBLE_MIRROR_M} m mirror (Hubble’s width) could tell apart <strong>{arc(diffractionLimitArcsec(HUBBLE_MIRROR_M, wavelength))} arcsecond</strong>
        {inRange(hubble) ? '' : ' (this colour is outside what Hubble looks at)'}, and a perfect 6.5 m mirror (Webb’s width) <strong>{arc(diffractionLimitArcsec(6.5, wavelength))} arcsecond</strong>
        {inRange(webb) ? '' : ' (this colour is outside what Webb looks at)'}. Longer waves spread more, so the same mirror gives a coarser view. These are your own trial values.
      </p>
    </div>
  )
}

export function HubbleChapterFieldGuide() {
  const story = HUBBLE_STORY
  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: `2px solid ${GUIDE}`, borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: Hubble, a light bucket with a sharp eye</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        The tutor has finished. This guide goes further. Each section stands alone, so read any of them in any order. Each says where its facts come from, and what is only this page’s own explanation.
      </p>

      <Section n={1} title="A light bucket (try it)">
        <p style={paragraph}>
          Slide the mirror’s width and see how much light it gathers compared with an eye, and compared with Hubble. Each press of a button jumps to a real opening: the eye, one of TESS’s cameras, Euclid, Hubble, Roman or Webb.
        </p>
        <LightBucket />
        <Figure
          file="hubble-primary-mirror.jpg"
          alt="A large, curved, mirror-like disc standing on its edge in a pale blue clean room, with a round hole in its middle. Several technicians in white clean-room suits, hats and masks lean in to inspect it, and their reflections can be seen in its surface."
          width={1400}
          height={1101}
          caption="Technicians inspecting Hubble’s primary mirror before it was installed."
          credit="Image Credit: NASA"
          pageHref={LINK.mirror.href}
          pageLabel="NASA Science, “HST Primary Mirror Inspection”"
          resized
        >
          <strong>How to read this picture.</strong> This is the mirror, in a clean room, before launch. NASA’s caption says that technicians inspect it prior to installation. The people in white suits give a sense of its size.
          <br />• <strong>Look at:</strong> the mirror’s wide, smooth, curved surface, and the people beside it. <strong>What it means:</strong> this is the opening that gathers about {withCommas(lightGatheredRatio(HUBBLE_MIRROR_M, PUPIL_DARK_ADAPTED_M))} times the light of a {widthText(PUPIL_DARK_ADAPTED_M)} pupil: a {widthText(HUBBLE_MIRROR_M)} disc, close enough to inspect by hand.{' '}
          <strong>Why it matters:</strong> the width is the whole story of a light bucket, and it is also why the mirror’s shape had to be so exact (see section 3).
          <br /><strong>Where the real picture comes from.</strong> <em>Photographed</em> by NASA before launch (the file’s own description says “primary mirror inspection after coating”). It is a photograph of the real mirror. Nothing is imagined or added.
        </Figure>
        <Deeper items={[LINK.optics, LINK.kids]} />
      </Section>

      <Section n={2} title="How sharp, and why (try it)">
        <p style={paragraph}>
          A mirror’s sharpness depends on its width and on the colour of the light: the wider the mirror, the finer the detail, and the longer the waves, the coarser. Slide the colour from ultraviolet to infrared and see what a perfect mirror of Hubble’s width, and one of Webb’s, could tell apart.
        </p>
        <SharpnessAndColour />
        <Figure
          file="hubble-m100-comparison.jpg"
          alt="Four square black-and-white pictures of the same patch of a spiral galaxy, arranged two by two under the title M100, a Spiral Galaxy in the Virgo Cluster. Top left, Hubble's repaired camera shows many sharp faint stars, three marked by arrows. Top right, Hubble before the repair shows fewer stars with a bright blur at the bottom. Bottom left, the pre-repair picture after computer sharpening is grainy. Bottom right, the ground-based picture is a soft blur with the same bright patch."
          width={910}
          height={946}
          caption="The same patch of the galaxy M100 seen four ways."
          credit="NASA, STScI"
          pageHref={LINK.m100.href}
          pageLabel="NASA Science, “Galaxy M100 Resolution Comparison”"
          resized={false}
        >
          <strong>How to read this picture.</strong> It is NASA’s 1994 comparison of one small patch of the spiral galaxy M100. <strong>Top left:</strong> Hubble’s second-generation camera (WFPC-2) after the 1993 repair. <strong>Top right:</strong> Hubble’s first camera (WFPC-1), taken on 27 November 1993, a few days before the
          repair mission. <strong>Bottom left:</strong> that first picture after computer sharpening. <strong>Bottom right:</strong> a ground-based picture from the 200-inch (5 m) Hale Telescope on Mount Palomar, which the picture’s label calls “on a good night”.
          <br />• <strong>Look at:</strong> the bottom-right picture, the ground’s view, beside the top-left one. <strong>What it means:</strong> the ground’s picture is a soft blur where Hubble’s repaired view shows separate stars. NASA says the ground’s resolution here is just under an arcsecond, close to the 0.8 arcsecond used in this chapter.{' '}
          <strong>Why it matters:</strong> a bigger mirror on the ground (5 m against Hubble’s 2.4 m) still gave the blurrier picture, which is the air’s blur at work.
          <br />• <strong>Look at:</strong> the top-right picture, from before the repair. <strong>What it means:</strong> it shows fewer faint stars than the top-left one even though it came from the same telescope. <strong>Why it matters:</strong> this is the flawed mirror’s cost in a picture (section 3).
          <br /><strong>Where the real picture comes from.</strong> <em>Photographed:</em> the top two panels by Hubble and the bottom-right panel by the Hale Telescope. The bottom-left panel is the top-right one after computer processing. The page’s own text says the processing sharpens features but does not recover faint objects. The arrows and labels are NASA’s. Not imagined.
        </Figure>
        <Deeper items={[LINK.comparison, LINK.m100, LINK.openstax]} />
      </Section>

      <Section n={3} title="Hubble’s story: a flawed mirror, and a repair">
        <p style={paragraph}>
          Hubble was launched on {story.launched}, on {story.launchedOn}. When it began returning science data, stars were surrounded by large, fuzzy halos of light. NASA’s history page says the mirror’s edges had been ground too flat by just a fraction of the width of a human hair, because of a flaw in the test
          equipment that was used to shape it. A flaw that small was enough to blur the view, which is why section 2’s formula needs a perfect mirror.
        </p>
        <ul style={paragraph}>
          <li>
            <strong>{story.firstRepairFitted}:</strong> astronauts fitted COSTAR (Corrective Optics Space Telescope Axial Replacement), a refrigerator-sized device that put corrective mirrors into the light paths of the other instruments, on the first servicing mission.
          </li>
          <li>
            <strong>Five trips in all:</strong> NASA says shuttle crews made {story.servicingTrips} trips to Hubble (it counts the third servicing mission as two). On the last, in May 2009, astronauts installed two new instruments, {story.lastServicingInstruments.join(' and ')}, and replaced batteries, gyroscopes and the science computer.
          </li>
          <li>
            <strong>{story.totals.yearsOfWork} years and counting:</strong> NASA’s overview page (September 2026) says Hubble has made more than {withCommas(story.totals.observations)} observations and that over {withCommas(story.totals.papers)} peer-reviewed papers have been published on its discoveries.
          </li>
        </ul>
        <Figure
          file="hubble-released-sm4.jpg"
          alt="Hubble Space Telescope seen through a window as it floats away from the space shuttle into the dark. Its round, silvery end fills the middle, with two folded solar panels and a long thin antenna arm visible."
          width={1600}
          height={1048}
          caption="Hubble, moments after the shuttle released it at the end of the last servicing mission."
          credit="Image Credit: NASA"
          pageHref={LINK.sm4.href}
          pageLabel="NASA Science, “Hubble Released at Conclusion of Servicing Mission 4”"
          resized
        >
          <strong>How to read this picture.</strong> NASA’s caption says a crew member aboard the space shuttle Atlantis took this still as the two spacecraft began to separate on {story.lastServicing}, after being linked together for the better part of a week; five spacewalks were made that week to complete the final servicing mission.
          <br />• <strong>Look at:</strong> the round, silvery end of the telescope and the two solar panels. <strong>What it means:</strong> this is the real telescope in orbit, seen from a window of the shuttle that had just repaired it. <strong>Why it matters:</strong> NASA’s caption calls this the final servicing mission, so it is the end of the repairs that kept Hubble sharp.
          <br /><strong>Where the real picture comes from.</strong> <em>Photographed</em> by a shuttle crew member (the file’s own details name a Nikon camera and May 2009). Nothing is imagined or added.
        </Figure>
        <Deeper items={[LINK.history, LINK.about, LINK.sm4]} />
      </Section>

      <Section n={4} title="What Hubble found">
        <p style={paragraph}>
          A light bucket with a sharp eye lets you look at very faint, very small things. Three results show it:
        </p>
        <ul style={paragraph}>
          <li>
            <strong>The 1995 Deep Field.</strong> Hubble stared at one small patch of sky in {story.deepField1995.exposures} separate exposures taken between {story.deepField1995.when}. It found roughly {withCommas(story.deepField1995.galaxies)} distant galaxies, at different stages of their lives, some of them about {story.deepField1995.timesFainterThanEye / 1e9} billion times
            fainter than the human eye can see (NASA’s words).
          </li>
          <li>
            <strong>The Ultra Deep Field.</strong> A deeper look, with a million-second exposure, found about {withCommas(story.ultraDeepField.galaxies)} galaxies, including the first to emerge from the “dark ages”, a time just after the Big Bang, according to NASA.
          </li>
          <li>
            <strong>The expansion rate.</strong> A team led by Adam Riess measured how fast the universe is expanding as {story.expansion.sh0es} ± {story.expansion.sh0esPlusMinus} {story.expansion.units}, using Hubble. Predictions from the early universe, using Planck, give {story.expansion.early} ± {story.expansion.earlyPlusMinus}. The two do not agree, and that disagreement is the subject
            of the chapter “Two measurements of the expansion rate” in the group Cosmic Horizons.
          </li>
        </ul>
        <Figure
          file="hubble-ultra-deep-field.jpg"
          alt="A square picture of black sky filled with thousands of galaxies of many sizes, shapes and colours, from large yellow ovals and spirals to tiny faint smudges, with a few bright dots that have spikes."
          width={1400}
          height={1399}
          caption="The Hubble Ultra Deep Field: a patch of sky that looks empty to the eye."
          credit="NASA, ESA, and S. Beckwith (STScI) and the HUDF Team"
          pageHref={LINK.udf.href}
          pageLabel="NASA Science, “The Hubble Ultra Deep Field”"
          resized
        >
          <strong>How to read this picture.</strong> NASA’s page says this is the 2006 release of the Ultra Deep Field, from Hubble’s Advanced Camera for Surveys, with exposures made between 24 September 2003 and 16 January 2004. Most of the objects in it are galaxies: NASA’s count for the Ultra Deep Field is about {withCommas(story.ultraDeepField.galaxies)}.
          <br />• <strong>Look at:</strong> the smallest, faintest smudges. <strong>What it means:</strong> NASA’s Deep Fields page says the Ultra Deep Field observed the first galaxies to emerge from the “dark ages”, a time just after the Big Bang, so some of these small marks are among the earliest galaxies seen. <strong>Why it matters:</strong> it takes both a wide mirror, for the faint light, and a sharp view, to tell a tiny galaxy from a blur. Both are in this chapter.
          <br /><strong>Where the real picture comes from.</strong> <em>Photographed</em> by Hubble’s Advanced Camera for Surveys. The “about 10,000 galaxies” is NASA’s count for the Ultra Deep Field. Nothing is imagined or added by this page.
        </Figure>
        <Deeper items={[LINK.deepFields, LINK.udf, LINK.expansion, LINK.paper]} />
      </Section>

      <Section n={5} title="Where Hubble stands in December 2026">
        <p style={paragraph}>
          Hubble is still working, and its future is being discussed. What the pages say, and when:
        </p>
        <ul style={paragraph}>
          <li>
            <strong>Pointing:</strong> the STScI handbook says two gyroscopes still work and only one is needed to point the telescope; NASA’s one-gyro-mode page says that pointing with fewer gyroscopes slows its slewing by roughly 12 percent and that it cannot track moving objects closer than the orbit of Mars. (NASA’s page gives a date for the change that could not be confirmed here, so it is not stated.)
          </li>
          <li>
            <strong>Its orbit:</strong> Hubble circles about {story.status.altitudeKm} km up (STScI; NASA’s overview says 483 km), and the thin air at that height slowly drags it down. Hubble has no engine to push back. NASA’s analysis says it is likely to re-enter the atmosphere in {story.status.reentryNasa}.
          </li>
          <li>
            <strong>A request for ideas, not a decision:</strong> on {story.status.requestIssued} NASA issued a request for information asking industry about three options: boosting Hubble to a higher orbit, servicing it, or a safe, controlled re-entry. NASA says a mission would need to fly by {story.status.missionNeededBy}. It is a request for information. No option has been chosen.
          </li>
        </ul>
        <Deeper items={[LINK.rfi, LINK.gyro, LINK.stsci, LINK.overview]} />
      </Section>

      <Section n={6} title="Next">
        <p style={paragraph}>
          The next chapter looks at Chandra, the X-ray telescope. Its mirrors are nested like barrels, and X-rays “ricochet” off them at very shallow angles, so it has a very different way of gathering light. After it come Planck, Gaia, TESS, Webb, Euclid and Roman, in the order they were launched.
        </p>
      </Section>

      <p style={{ ...small, marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}`, color: 'var(--text-muted)' }}>
        <strong>Where this guide comes from.</strong> <em>Read by the author through a tool that summarises pages (so quotations are close paraphrase):</em> NASA’s Hubble pages (history, about, optics, deep fields, overview, one-gyro mode, the request-for-information article), the 2022 expansion-rate release, the 2004
        ground-versus-Hubble comparison page, the STScI handbook, and the pages of the four pictures. <em>Calculated here:</em> every figure in the two try-its, from the area rule and the diffraction formula. <em>This page’s own explanation, not from a source:</em> the bucket comparison and the idea that “a flaw that small was
        enough to blur the view” as a reason for the formula’s need of a perfect mirror. <em>Not used:</em> any ESA/Hubble picture (its licence page could not be read); the Nobel Prize page on the accelerating expansion (it could not be read); the date NASA’s page gives for Hubble’s move to one-gyro mode (only a search snippet).
        The four pictures are NASA’s, credited as NASA prints them; each page prints a credit and no separate terms.
      </p>
    </div>
  )
}
