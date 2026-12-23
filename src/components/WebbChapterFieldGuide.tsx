import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  COLOUR_JUMPS,
  COLOUR_SLIDER_NM,
  GREEN_NM,
  HUBBLE_RANGE,
  JADES_GS_Z14_0,
  landing,
  LYMAN_ALPHA_NM,
  MOM_Z14,
  REDSHIFT_JUMPS,
  REDSHIFT_SLIDER,
  WEBB_RANGE,
  WEBB_RESULTS,
  WEBB_TECH,
  webbNumbers,
} from '../physics/webbChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { colourOfWavelength, DrawingLanding, DrawingWaves, kindOfLight } from './WebbChapterDrawings'
import { micrometreText } from './WebbChapterPictures'
import { ExternalLink } from './TidalEffectExperiment'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 6 (Webb): the field guide, shown after the tutor's explanation (the Gravity 7 standard). The wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Sources, read on 2026-12-23 (the image pages as raw HTML by the main session, the rest through a tool that returns summaries, so quotations must be re-checked on the pages): NASA's and ESA's releases of
// 28 Jan 2026 (MoM-z14) and 30 May 2024 (JADES-GS-z14-0), the discovery papers, NASA's Early Universe page (16 Nov 2026), NASA's Webb pages, STScI's pages. Every number comes from the physics module (CLAUDE.md §9).
// The pictures: the MoM-z14 pullout is ESA/Webb's screen-size file, unchanged (ESA/Webb licence CC BY 4.0, credit shown as printed); the other two are NASA's, reduced in size (and, for the annotated
// pullout, saved as a JPEG) with nothing else changed, under NASA's media guidelines. Nothing is drawn on a picture by this page. Nothing here says what the learner was asked to predict before they have predicted
// it (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const
const GUIDELINES = 'https://www.nasa.gov/nasa-brand-center/images-and-media/'
const ESA_LICENCE = 'https://esawebb.org/copyright/'
const sig = (x: number, digits = 4) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })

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
      <img src={`${BASE}images/our-eyes-webb/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: `min(100%, ${width}px)` }} />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

// ---- Try it 1: where does a colour land? ----
function TryLanding() {
  const [z, setZ] = useState<number>(MOM_Z14.z)
  const [nm, setNm] = useState<number>(GREEN_NM)
  const l = landing(nm, z)
  const where = l.instruments.length === 0 ? 'under none of the four instruments’ bars' : `under the bar for ${l.instruments.map((i) => i.name).join(', ')}`
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="webb-guide-landing">
      <p style={{ ...paragraph, fontWeight: 'bold' }}>Try it: where does a colour land?</p>
      <p style={small}>Pick a galaxy’s redshift and a colour. These are separate from the settings in Part 2, and they change nothing else on the page.</p>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Redshift: {z.toFixed(2)}</div>
      <input type="range" min={REDSHIFT_SLIDER.min} max={REDSHIFT_SLIDER.max} step={0.01} value={z} onChange={(e) => setZ(Number(e.target.value))} aria-label="Guide: galaxy's redshift, from 0 to 15" style={{ width: '100%', maxWidth: '640px' }} />
      <div style={{ margin: '0.5rem 0' }}>
        {REDSHIFT_JUMPS.map((j) => (
          <button key={j.id} type="button" className={`toggle-button${z === j.z ? ' is-selected' : ''}`} style={buttonStyle} onClick={() => setZ(j.z)}>
            {j.label} ({j.z})
          </button>
        ))}
      </div>
      <div style={{ marginBottom: '0.25rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Colour: {sig(nm, 4)} nm</div>
      <input
        type="range"
        min={Math.log10(COLOUR_SLIDER_NM.min)}
        max={Math.log10(COLOUR_SLIDER_NM.max)}
        step={0.005}
        value={Math.log10(nm)}
        onChange={(e) => setNm(Number(Math.pow(10, Number(e.target.value)).toPrecision(4)))}
        aria-label="Guide: colour of light, from 100 to 800 nanometres, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {COLOUR_JUMPS.map((j) => (
          <button key={j.id} type="button" className={`toggle-button${nm === j.nm ? ' is-selected' : ''}`} style={buttonStyle} onClick={() => setNm(j.nm)}>
            {j.label} ({sig(j.nm, 4)} nm)
          </button>
        ))}
      </div>
      <p style={small}>
        <span style={{ display: 'inline-block', width: '0.8rem', height: '0.8rem', borderRadius: '50%', background: colourOfWavelength(nm), marginRight: '0.4rem', verticalAlign: 'middle' }} />
        {kindOfLight(nm)} light of {sig(nm, 4)} nm from a galaxy of redshift {z.toFixed(2)} is stretched <strong>{l.stretch.toFixed(2)} times</strong> and arrives at <strong>{micrometreText(l.observedUm)}</strong>, {l.insideHubble ? 'inside' : 'outside'} the range NASA states for Hubble ({HUBBLE_RANGE.fromUm} to {HUBBLE_RANGE.toUm} micrometres), {l.insideWebb ? 'inside' : 'outside'} Webb’s ({WEBB_RANGE.fromUm} to {WEBB_RANGE.toUm}), {where}.
      </p>
      <p style={small}>
        <strong>A worked moment.</strong> Take the red end of visible light, 700 nm, from MoM-z14: 700 × {(1 + MOM_Z14.z).toFixed(2)} = {sig(700 * (1 + MOM_Z14.z), 5)} nm, which is {micrometreText((700 * (1 + MOM_Z14.z)) / 1000)}. Even red light, the longest visible wave, ends up far into the infrared.
      </p>
      <DrawingLanding z={z} emittedNm={nm} />
    </div>
  )
}

// ---- Try it 2: how does a wave stretch? ----
function TryWaves() {
  const [z, setZ] = useState<number>(MOM_Z14.z)
  const l = landing(LYMAN_ALPHA_NM, z)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="webb-guide-waves">
      <p style={{ ...paragraph, fontWeight: 'bold' }}>Try it: how does a wave stretch?</p>
      <p style={small}>Slide the redshift and watch one ultraviolet wave (the line of {LYMAN_ALPHA_NM} nm) as it left and as it arrives. At redshift 0 the two are the same.</p>
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>Redshift: {z.toFixed(2)}</div>
      <input type="range" min={REDSHIFT_SLIDER.min} max={REDSHIFT_SLIDER.max} step={0.01} value={z} onChange={(e) => setZ(Number(e.target.value))} aria-label="Guide: redshift for the waves, from 0 to 15" style={{ width: '100%', maxWidth: '640px' }} />
      <div style={{ margin: '0.5rem 0' }}>
        {REDSHIFT_JUMPS.map((j) => (
          <button key={j.id} type="button" className={`toggle-button${z === j.z ? ' is-selected' : ''}`} style={buttonStyle} onClick={() => setZ(j.z)}>
            {j.label} ({j.z})
          </button>
        ))}
      </div>
      <p style={small}>
        With redshift {z.toFixed(2)} the wave of {LYMAN_ALPHA_NM} nm arrives {l.stretch.toFixed(2)} times longer, at {sig(l.observedNm, 5)} nm.
      </p>
      <DrawingWaves z={z} emittedNm={LYMAN_ALPHA_NM} />
    </div>
  )
}

export function WebbChapterFieldGuide() {
  const n = webbNumbers()
  const t = WEBB_TECH
  const r = WEBB_RESULTS
  const lookMom: LookFor[] = [
    {
      look: 'the box labelled MoM-z14, and the small smudge inside it.',
      means: 'the box is a magnified view of one tiny spot of the large picture, and the smudge in it is the galaxy. It is very small and faint next to the many other galaxies around it.',
      matters: `it is an early galaxy as it was ${MOM_Z14.millionYearsAfterBigBang} million years after the Big Bang, and the most distant confirmed one on the pages read. The picture shows what Webb recorded; the redshift of ${MOM_Z14.z} was measured from its light (NASA, ESA).`,
    },
  ]
  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: `4px solid ${GUIDE}` }} data-testid="webb-field-guide">
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: Webb</h3>
      <p style={paragraph}>
        A short guide to go with what you have just worked out: two things to try, the story of the telescope, what it has found, and where it stands today. Pictures are NASA’s and ESA’s, credited as printed. Links open in a new tab.
      </p>

      <Section n={1} title="Where does a colour land? (try it)">
        <TryLanding />
      </Section>

      <Section n={2} title="How does a wave stretch? (try it)">
        <TryWaves />
      </Section>

      <Section n={3} title="Webb’s story">
        <p style={paragraph}>
          The James Webb Space Telescope was launched on {t.launchDate} on an {t.rocket} rocket from {t.launchSite}, and travelled for about {t.journeyDays} days to L2. On {t.arrivalAtL2} it fired its thrusters for 297 seconds to settle into its orbit (NASA and ESA). Its first science pictures were released on {t.firstImages}, and STScI says its science operations began in July 2022. Webb’s observing time is shared out in yearly cycles, chosen from proposals: STScI selected {t.cycle5.programs} programs for Cycle 5 on {t.cycle5.selected}, with {t.cycle5.hours.toLocaleString('en-US')} hours of observing time, from {t.cycle5.proposals.toLocaleString('en-US')} proposals. Cycle 6 proposals closed on {t.cycle6.deadline}, with selections in {t.cycle6.selections} and observing from {t.cycle6.start}. STScI says that in {t.extendedMissionFrom} Webb moves from its prime mission to an extended one.
        </p>
        <p style={paragraph}>
          How long it can keep working is stated differently on different NASA pages: the FAQ says there is propellant for “{t.lifetimeFaq}”, STScI says its operating life is “{t.lifetimeStscI}”, and NASA’s Fact Sheet says 5 to 10 years, which looks older than the other two. This page takes no side. It says nothing about Webb’s funding, because no page read does.
        </p>
        <Deeper
          items={[
            { href: 'https://science.nasa.gov/mission/webb/faqs-full/', label: 'NASA: Webb’s frequently asked questions', what: 'plain answers about the launch, L2, the cold and the infrared (8 December 2026)' },
            { href: 'https://www.stsci.edu/jwst', label: 'STScI: the Webb pages', what: 'the operators’ home page, with news of the observing cycles' },
            { href: 'https://science.nasa.gov/mission/webb/orbit/', label: 'NASA: Webb’s orbit', what: 'what L2 is and the loop Webb flies (30 April 2025)' },
          ]}
        />
      </Section>

      <Section n={4} title="What Webb found">
        <p style={paragraph}>
          NASA says Webb is letting astronomers see, “for the first time, the era in the early universe when the first stars and galaxies formed”, the time it calls Cosmic Dawn, about {r.cosmicDawn.fromMillionYears} million to {(r.cosmicDawn.toMillionYears / 1000).toFixed(0)} billion years after the Big Bang. The pictures below show three of its results.
        </p>

        <Picture file="mom-z14-pullout-1280.jpg" width={1280} height={533} alt="A wide field of stars and galaxies on a black background, with a box at the lower right that magnifies one faint, small, yellow-green smudge labelled MoM-z14.">
          <strong>MoM-z14, the most distant galaxy confirmed so far on the pages read.</strong> A wide field, with the galaxy’s place magnified in the box. <em>Image: NASA, ESA, CSA, STScI, R. Naidu (MIT); image processing: J. DePasquale (STScI). ESA/Webb, “COSMOS Field MoM-z14 Galaxy (NIRCam pullout image)”, 28 January 2026, shown unchanged at the screen size that ESA/Webb offers. See <ExternalLink href="https://esawebb.org/images/weic2603a/">ESA/Webb’s page for the picture</ExternalLink> and <ExternalLink href={ESA_LICENCE}>ESA/Webb’s licence</ExternalLink>: Creative Commons Attribution 4.0, with the credit shown as printed.</em>
          <br />
          Webb sees infrared light, which the eye cannot see, so the colours in a Webb picture are chosen to show it in colours we can see (this page’s own reading; the pages read do not say how this picture was coloured).
        </Picture>
        <CaptionBlock
          title="the MoM-z14 picture"
          intro="A wide picture of the sky, with a box that magnifies one spot."
          bullets={[
            <>
              <strong>The large picture</strong> is a patch of sky that astronomers call the COSMOS field (ESA/Webb’s title). Almost every dot, smudge or star-shaped spike in it is a galaxy or a star. <strong>The box labelled MoM-z14</strong> is a magnified view of one spot, joined to its place by two thin lines.
            </>,
          ]}
          worked={null}
          lookFor={lookMom}
          whereFrom={
            <>
              <em>Recorded by Webb and published by NASA, ESA, CSA and STScI</em>, shown unchanged. <em>Stated by NASA and ESA:</em> the redshift, {MOM_Z14.z}, and the time after the Big Bang, {MOM_Z14.millionYearsAfterBigBang} million years. This page adds nothing to the picture.
            </>
          }
        />
        <p style={paragraph}>
          NASA says the light of MoM-z14 has been travelling for about {r.momZ14.lightTravelBillionYears} of the universe’s estimated {r.momZ14.universeAgeBillionYears} billion years, and that it is “{r.momZ14.timesTheoryPredicted} times more” than theoretical studies predicted before the launch of Webb. The redshift is {MOM_Z14.z}, the stretch is {n.stretch.toFixed(2)} times, and the discovery paper says it was confirmed through a sharp break at the Lyman-alpha wavelength and detections of five ultraviolet emission lines. In NASA’s words about the earlier galaxy, “the redshift can be determined from the location of a critical wavelength known as the Lyman-alpha break”. The break sits at the ultraviolet line’s wavelength, {LYMAN_ALPHA_NM} nm, stretched by the same factor: {micrometreText(n.ultraviolet.observedUm)} for MoM-z14 (calculated here), against “below 2 μm” in the paper. For the earlier galaxy NASA’s graphic marks it “approximately 1.9 microns”, and this page’s sum gives {micrometreText(landing(LYMAN_ALPHA_NM, JADES_GS_Z14_0.zNasaEsa).observedUm)} for the first value. Why the light is cut off at that wavelength is not explained on any plain page read, so this page does not explain it.
        </p>

        <Picture file="jades-gs-z14-0-annotated-1400.jpg" width={1400} height={1367} alt="A wide field of faint galaxies on a black background. At the top right a magnified box labelled JADES-GS-z14-0 shows a small red-orange and pale-blue smudge, with an arrow pointing to it.">
          <strong>JADES-GS-z14-0, the previous record holder.</strong> A wide field with the galaxy’s place magnified in the box. <em>Image: NASA, ESA, CSA, STScI, Brant Robertson (UC Santa Cruz), Ben Johnson (CfA), Sandro Tacchella (Cambridge), Phill Cargile (CfA). “JADES-GS-z14-0 Pullout (NIRCam)”, released 30 May 2024, annotated version, reduced in size (from 2,000 to 1,400 pixels wide and saved as a JPEG) with nothing else changed. See <ExternalLink href="https://science.nasa.gov/asset/webb/jades-gs-z14-0-pullout-nircam">NASA’s page for the picture</ExternalLink> and <ExternalLink href={GUIDELINES}>NASA’s media guidelines</ExternalLink>: NASA content is “generally not subject to copyright in the United States”, and “NASA should be acknowledged as the source”.</em>
          <br />
          NASA and ESA gave its redshift as {JADES_GS_Z14_0.zNasaEsa} in 2024; two later papers put it at {JADES_GS_Z14_0.zAlma}. This is the same galaxy by two methods, and the pages disagree: this page takes no side.
        </Picture>

        <Picture file="webb-first-deep-field-1400.jpg" width={1372} height={1400} alt="A dense field of galaxies of many shapes and colours on a black background, with a few bright stars with long diffraction spikes.">
          <strong>Webb’s First Deep Field.</strong> The first full-colour picture released from Webb. <em>Image: NASA, ESA, CSA, STScI. “Webb’s First Deep Field (NIRCam Image)”, released 12 July 2022, reduced in size (from 1,960 × 2,000 to 1,372 × 1,400 pixels and saved as a JPEG) with nothing else changed. See <ExternalLink href="https://science.nasa.gov/asset/webb/webbs-first-deep-field-nircam-image">NASA’s page for the picture</ExternalLink> and <ExternalLink href={GUIDELINES}>NASA’s media guidelines</ExternalLink>.</em>
          <br />
          The title and the date are NASA’s. This page does not describe what the galaxies in it are, because the page for the picture was read only for its credit and date.
        </Picture>
        <Deeper
          items={[
            { href: 'https://science.nasa.gov/missions/webb/nasa-webb-pushes-boundaries-of-observable-universe-closer-to-big-bang/', label: 'NASA: Webb pushes boundaries of the observable universe closer to the Big Bang', what: 'the confirmation of MoM-z14 (28 January 2026)' },
            { href: 'https://science.nasa.gov/mission/webb/early-universe/', label: 'NASA: Webb and the early universe', what: 'cosmic dawn, and why Webb was built to see it (16 November 2026)' },
            { href: 'https://arxiv.org/abs/2505.11263', label: 'Naidu and others: the MoM-z14 paper (arXiv:2505.11263)', what: 'for astronomers' },
            { href: 'https://arxiv.org/abs/2405.18485', label: 'Carniani and others: the JADES-GS-z14-0 paper (arXiv:2405.18485)', what: 'for astronomers' },
          ]}
        />
      </Section>

      <Section n={5} title="Where Webb stands in December 2026">
        <ul style={{ ...paragraph, paddingLeft: '1.25rem' }}>
          <li>NASA lists Webb as an active mission, at L2.</li>
          <li>
            Cycle 5 of observing is running ({t.cycle5.programs} programs, {t.cycle5.hours.toLocaleString('en-US')} hours); proposals for Cycle 6 closed on {t.cycle6.deadline}, with selections due in {t.cycle6.selections}.
          </li>
          <li>The most distant confirmed galaxy on the pages read is MoM-z14, at redshift {MOM_Z14.z}, announced on {MOM_Z14.announced}. No newer record was found on an official page, which does not prove there is none.</li>
          <li>Nothing is said here about Webb’s funding: no page read gives it.</li>
        </ul>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Facts that may change:</strong> the distance record, the observing cycle, Webb’s expected life, and the numbers on NASA’s Webb pages, which differ from one another in places. Check the pages above for the latest.
        </p>
      </Section>

      <Section n={6} title="Next">
        <p style={paragraph}>
          The next chapter looks at Euclid, a telescope that is mapping a huge part of the sky, and how much of it it can cover compared with Hubble.
        </p>
      </Section>

      <p style={{ ...small, color: 'var(--text-muted)' }}>
        <strong>Where this guide comes from.</strong> The mission facts, the cycle dates and the quotations are from NASA’s, ESA’s, the CSA’s and STScI’s pages and the two discovery papers, read on 23 December 2026 through a tool that summarises pages, so exact wording should be checked on the pages. The stretch rule and every arrival wavelength are this page’s own working. The comparison with a balloon, the reading of the picture’s colours and the connection between the break and the ultraviolet line are this page’s own, and are said to be.
      </p>
    </div>
  )
}
