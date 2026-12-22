import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  AFTERGLOW_K,
  COOLING_CHAIN,
  fluctuationMicroK,
  GLOW_EXAMPLES,
  GLOW_SLIDER_K,
  glowReadout,
  HFI_COOLDOWN_MONTHS,
  PERSON_K,
  peakFrequencyPerFrequencyGHz,
  peakWavelengthMm,
  PLANCK_RESULTS,
  PLANCK_TECH,
  relativeGlowAtPeak,
} from '../physics/planckChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { placeText } from './PlanckChapterDrawings'
import { glowText, kelvinText, wavelengthText } from './PlanckChapterPictures'
import { ExternalLink } from './TidalEffectExperiment'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 3 (Planck): the field guide, shown after the tutor's explanation (the Gravity 7 standard). The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Sources, read on 2026-12-21 (some raw by the main session, the rest through a tool that returns summaries, so quotations must be re-checked on the pages): ESA's "Planck and the cosmic microwave background", "Planck reveals an
// almost perfect Universe", "Sophisticated spacecraft", "Coolest spacecraft ever in orbit around L2", "Last command sent to ESA's Planck space telescope", "Max Planck, originator of quantum theory", the fact sheet, the
// Instruments page and the two image pages; the Planck Legacy Archive wiki; the Planck US Data Center; ESA Education's "Blackbody radiation"; NASA GSFC's "Radiation Laws"; Planck 2018 papers I and VI. Every number comes
// from the physics module (CLAUDE.md §9). The two pictures are ESA's, credited as printed, "ESA and the Planck Collaboration", licence "CC BY-SA 3.0 IGO or ESA Standard Licence": each was downloaded 2026-12-21, checked
// as a real JPEG and viewed, and is used unchanged at its original size, so that no adaptation is made (CC BY-SA 3.0 IGO would require an adaptation to be shared under the same licence). Nothing drawn on a picture by
// this page: the pictures carry no marks. Nothing here says what the learner was asked to predict before they have predicted it (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const
const CC_PAGE = 'https://www.esa.int/Services/Creative_Commons_Attribution-ShareAlike_3.0_IGO_CC_BY-SA_3.0_IGO_licence'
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
  blackbody: { href: 'https://sci.esa.int/web/education/-/48986-blackbody-radiation', label: 'ESA Education: Blackbody radiation', what: 'why hotter things glow at shorter wavelengths, with stars as examples (updated 1 September 2019).' },
  laws: { href: 'https://asd.gsfc.nasa.gov/archive/mwmw/mmw_bbody.html', label: 'NASA Goddard: Radiation Laws', what: 'the same idea with curves for three temperatures (last updated 8 February 2018).' },
  cmb: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_and_the_cosmic_microwave_background', label: 'ESA: Planck and the cosmic microwave background', what: 'what the afterglow is, its temperature and when it was set free (21 March 2013).' },
  spacecraft: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Sophisticated_spacecraft', label: 'ESA: Sophisticated spacecraft', what: 'how Planck was built and kept cold, and why (8 May 2008).' },
  coolest: { href: 'https://www.esa.int/Enabling_Support/Operations/Coolest_spacecraft_ever_in_orbit_around_L2', label: 'ESA: Coolest spacecraft ever in orbit around L2', what: 'passive and active cooling, and the rabbit on the Moon.' },
  hfi: { href: 'https://planck.ipac.caltech.edu/page/high_frequency_instrument', label: 'Planck US Data Center: the High Frequency Instrument', what: 'what a bolometer is and how HFI was cooled.' },
  last: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Last_command_sent_to_ESA_s_Planck_space_telescope', label: 'ESA: Last command sent to ESA’s Planck space telescope', what: 'the end of the mission, in ESA’s words.' },
  nutshell: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Planck_in_a_nutshell', label: 'ESA: Planck in a nutshell', what: 'launch, orbit, telescope and the nine bands, written before launch.' },
  maxPlanck: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Max_Planck_Originator_of_quantum_theory', label: 'ESA: Max Planck, originator of quantum theory', what: 'a short biography of the physicist the telescope is named after.' },
  results2013: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Planck_reveals_an_almost_perfect_Universe', label: 'ESA: Planck reveals an almost perfect Universe', what: 'the first results, 21 March 2013, with the age, the expansion rate and the ingredients.' },
  cmbMap: { href: 'https://www.esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB', label: 'ESA: the Planck CMB picture', what: 'the picture in section 4, with ESA’s caption, credit and licence (21 March 2013).' },
  freqMap: { href: 'https://www.esa.int/ESA_Multimedia/Images/2013/04/Planck_all-sky_frequency_maps', label: 'ESA: Planck all-sky frequency maps', what: 'the picture in section 4, with ESA’s caption on what each frequency shows (25 April 2013).' },
  overview: { href: 'https://arxiv.org/abs/1807.06205', label: 'Planck 2018 results I: Overview (arXiv)', what: 'the final overview of what Planck found (a technical page for astronomers).' },
  params: { href: 'https://arxiv.org/abs/1807.06209', label: 'Planck 2018 results VI: Cosmological parameters (arXiv)', what: 'the final values, including the expansion rate (a technical page for astronomers).' },
  npipe: { href: 'https://wiki.cosmos.esa.int/planck-legacy-archive/index.php/NPIPE_Introduction', label: 'Planck Legacy Archive wiki: NPIPE', what: 'the 2020 reprocessing of both instruments’ data (a technical page for astronomers).' },
  fixsen: { href: 'https://arxiv.org/abs/0911.1955', label: 'Fixsen (2009): The Temperature of the Cosmic Microwave Background (arXiv)', what: 'the COBE measurement of the temperature (a technical page for astronomers).' },
}

// A credited picture with its full caption (CLAUDE.md §14): where it comes from, what it shows, what to look at.
function Figure({ file, alt, width, height, pageHref, pageLabel, children }: { file: string; alt: string; width: number; height: number; pageHref: string; pageLabel: string; children: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img src={`${BASE}images/our-eyes-planck/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: `min(100%, ${width}px)` }} />
      <figcaption style={captionStyle}>
        <em>
          Credit: ESA and the Planck Collaboration, CC BY-SA 3.0 IGO (ESA’s page gives the licence as “CC BY-SA 3.0 IGO or ESA Standard Licence”), via <ExternalLink href={pageHref}>{pageLabel}</ExternalLink>. Reused under the terms of <ExternalLink href={CC_PAGE}>ESA’s CC BY-SA 3.0 IGO page</ExternalLink>, with the credit and the
          licence named. The original size ({width} × {height} pixels), with no change and nothing drawn on it by this page; an edited copy would have to be shared under the same licence.
        </em>
        {children}
      </figcaption>
    </figure>
  )
}

// ---- Section 1: what kind of light does a glow give off? (try it) ----
function GlowTry() {
  const [log, setLog] = useState(Math.log10(6000))
  const [jump, setJump] = useState<string | null>('sun')
  const kelvin = Math.pow(10, log)
  const r = glowReadout(kelvin)
  const example = GLOW_EXAMPLES.find((g) => g.id === jump)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="planck-guide-glow">
      <label htmlFor="planck-guide-glow-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
        Try it: a glow at {kelvinText(kelvin)}
      </label>
      <input
        id="planck-guide-glow-slider"
        type="range"
        min={Math.log10(GLOW_SLIDER_K.min)}
        max={Math.log10(GLOW_SLIDER_K.max)}
        step={0.01}
        value={log}
        onChange={(event) => {
          setJump(null)
          setLog(Number(event.target.value))
        }}
        aria-label="Glow temperature, from 0.1 to 10,000 kelvin, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {GLOW_EXAMPLES.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => {
              setJump(g.id)
              setLog(Math.log10(g.kelvin))
            }}
            className={`toggle-button${jump === g.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {g.label} ({kelvinText(g.kelvin)})
          </button>
        ))}
      </div>
      <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
        A glow at <strong>{kelvinText(kelvin)}</strong> is brightest at <strong>{wavelengthText(r.peakWavelengthMm)}</strong> (a frequency of {withCommas(r.peakFrequencyGHz)} GHz), which is <strong>{placeText(r.place)}</strong>.
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }}>
        {example !== undefined && example.says !== null ? example.says : 'No page read says what kind of light this is, so this page does not name it.'} The brightest wavelength is this page’s own sum with NIST’s constant. Your temperature is a trial value.
      </p>
    </div>
  )
}

// ---- Section 2: the cooling chain (try it) ----
function ChainTry() {
  const [id, setId] = useState('hfi')
  const stage = COOLING_CHAIN.find((c) => c.id === id)!
  const times = relativeGlowAtPeak(stage.kelvin)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="planck-guide-chain">
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>Try it: walk down the cooling chain, from the warm end to HFI’s detectors</div>
      <div style={{ margin: '0.5rem 0' }}>
        {COOLING_CHAIN.map((c) => (
          <button key={c.id} type="button" onClick={() => setId(c.id)} className={`toggle-button${id === c.id ? ' is-selected' : ''}`} style={buttonStyle}>
            {c.label} ({kelvinText(c.kelvin)})
          </button>
        ))}
      </div>
      <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
        <strong>
          {stage.label}: {kelvinText(stage.kelvin)}.
        </strong>{' '}
        {stage.says} <em>({stage.source}.)</em>
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }} data-testid="planck-guide-chain-glow">
        {stage.heatSensor ? (
          <>
            For a detector that senses heat, a body at this temperature would glow <strong>{glowText(times)}</strong> at the afterglow’s brightest wavelength, {wavelengthText(peakWavelengthMm(AFTERGLOW_K))} (this page’s own illustration, from Planck’s law).
          </>
        ) : (
          <>
            At the afterglow’s brightest wavelength, a body at this temperature would glow {glowText(times)} (this page’s own illustration). It is only the temperature of this stage: the comparison is for a detector that senses heat, like HFI’s bolometers, and this stage is not one.
          </>
        )}
      </p>
    </div>
  )
}

export function PlanckChapterFieldGuide() {
  const t = PLANCK_TECH
  const r13 = PLANCK_RESULTS.y2013
  const r18 = PLANCK_RESULTS.y2018
  const glowLook: LookFor[] = [
    {
      look: 'what happens to the brightest wavelength as you slide the temperature up.',
      means: `it gets shorter in the same proportion: at ${kelvinText(6000)} it is ${wavelengthText(peakWavelengthMm(6000))}, at ${kelvinText(3000)} ${wavelengthText(peakWavelengthMm(3000))}, and at ${kelvinText(AFTERGLOW_K)} ${wavelengthText(peakWavelengthMm(AFTERGLOW_K))}.`,
      matters: 'a thing’s temperature tells you what kind of telescope can see it, which is why astronomers use different telescopes for stars and for the afterglow.',
    },
  ]
  const mapLook: LookFor[] = [
    {
      look: 'the way the picture is speckled, with patches slightly different from the average, and none of them large.',
      means: `each patch is a place where the glow is a little warmer or cooler than average, by about 1 part in 100,000 (ESA), which is about ${fluctuationMicroK().toFixed(0)} micro-kelvin of ${kelvinText(AFTERGLOW_K)}. ESA’s caption does not say which colour is which, so this page does not.`,
      matters: 'ESA calls these differences “the seeds of all future structure: the stars and galaxies of today”. Everything the universe built since started from patches this faint.',
    },
    {
      look: 'that the whole sky is drawn as one oval.',
      means: 'a sphere cannot be flattened without stretching it, so the sky is drawn in an oval, with the whole sky in one picture and no edge to it.',
      matters: 'the glow comes from every direction at once, so the picture has to hold all of it; there is no “front” or “back” to the afterglow.',
    },
  ]
  const freqLook: LookFor[] = [
    {
      look: 'the bright band across the middle of the lower panels, and how it changes from the top-left panel to the bottom-right one.',
      means: 'at the lowest and highest frequencies the Milky Way shines through the glow as a bright band: ESA says radio emission “pollutes” the lowest frequencies and dust in the Milky Way affects the highest. In the middle panels, 70 to 217 GHz, the band is thinnest and the afterglow is the most evident.',
      matters: 'Planck needed all nine frequencies to tell the Milky Way’s light from the afterglow and subtract it. That is why Planck had two instruments covering a wide range of wavelengths.',
    },
  ]

  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: `4px solid ${GUIDE}` }} data-testid="planck-field-guide">
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: Planck</h3>
      <p style={{ ...paragraph, color: 'var(--text-muted)' }}>
        This guide is for exploring. It has two things to try, two credited pictures from ESA, the story of the mission, what it found, and where it stands today. It follows the same standard as the rest of the chapter: where a sum is this page’s own, it says so.
      </p>

      <Section n={1} title="What kind of light does a glow give off? (try it)">
        <p style={paragraph}>
          Wien’s law, from the chapter, turns a temperature into the wavelength at which a glow is brightest. Choose a temperature, or one of the real cases. Where a page says what kind of light a glow is, this page quotes it; where none does, it names none.
        </p>
        <GlowTry />
        <CaptionBlock
          title="the try-it above"
          intro="One slider and five buttons. The slider is a trial temperature; the buttons are real glows that the pages name."
          bullets={[
            <>
              <strong>The sentence under the buttons</strong> says the brightest wavelength, the frequency and whether Planck’s two instruments look at it. <strong>The line below it</strong> quotes ESA Education where it says what kind of light the glow is.
            </>,
            <>
              <strong>Units.</strong> “K” is kelvin; “µm” is a thousandth of a millimetre; “GHz” is billions of waves a second.
            </>,
          ]}
          worked={
            <>
              The Sun, at about {kelvinText(6000)}: 2.898 × 10⁻³ ÷ 6000 = {wavelengthText(peakWavelengthMm(6000))}. ESA Education says the Sun glows mostly at visible wavelengths, and 0.48 µm is in that range. A person, at {kelvinText(PERSON_K)}: {wavelengthText(peakWavelengthMm(PERSON_K))}. The afterglow, at {kelvinText(AFTERGLOW_K)}: {wavelengthText(peakWavelengthMm(AFTERGLOW_K))}, which is {Math.round(peakWavelengthMm(AFTERGLOW_K) / peakWavelengthMm(6000))} times longer than the Sun’s.
            </>
          }
          lookFor={glowLook}
          whereFrom={
            <>
              <em>Stated:</em> the temperatures of the Sun and the hottest stars, and what kind of light they give off, by ESA Education’s “Blackbody radiation”; the afterglow’s 3,000 K when it was set free, by ESA. <em>Calculated here:</em> every brightest wavelength, by Wien’s law with NIST’s exact constant. <em>Imagined:</em> the slider’s temperature.
            </>
          }
        />
        <Deeper items={[LINK.blackbody, LINK.laws]} />
      </Section>

      <Section n={2} title="How Planck got so cold (try it)">
        <p style={paragraph}>
          Choose a stage of the cooling chain to see its temperature, what a page says about it, and what a body at that temperature would glow like beside the sky’s own glow. The last stage is the one that senses heat.
        </p>
        <ChainTry />
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          ESA’s reason for the cooling is that the detectors’ “own heat did not swamp the signal from the sky”, and the signal is “variations in the temperature of the CMB that are about a million times smaller than one degree”, which ESA compares to “measuring from Earth the heat produced by a rabbit sitting on the Moon”. The glow figures are this page’s own illustration, a simplified picture, and not a model of Planck’s detectors; LFI’s receivers work differently, and no page read says how they cope with their own glow. HFI’s coolant lasted {HFI_COOLDOWN_MONTHS.actual} months,
          against a plan of {HFI_COOLDOWN_MONTHS.nominal} (the Planck Legacy Archive wiki).
        </p>
        <Deeper items={[LINK.spacecraft, LINK.coolest, LINK.hfi]} />
      </Section>

      <Section n={3} title="Planck’s story">
        <p style={paragraph}>
          <strong>Launch and orbit.</strong> Planck was launched on {t.launchDate} on an {t.rocket} rocket from {t.launchSite}, together with ESA’s Herschel telescope, and flew to L2, about {t.distanceToL2MillionKm} million kilometres from Earth. The mission was first called COBRAS/SAMBA and was renamed in 1996 “in honour of” the German physicist Max Planck (1858 to 1947), as ESA’s fact sheet says.
        </p>
        <p style={paragraph}>
          <strong>Observing.</strong> The first sweep of the sky began on {t.firstSurveyDate}. ESA’s target was two full sweeps; Planck completed {t.surveysBothInstruments} with both instruments, and LFI completed {t.surveysLfi}. HFI used up its coolant in {t.hfiCoolantOut}, “just as expected”. LFI went on observing until {t.lfiLastObservation}.
        </p>
        <p style={paragraph}>
          <strong>The end.</strong> LFI was switched off on {t.lfiSwitchedOff}, and the final command was sent on {t.finalCommand}. The spacecraft was moved to a long-term parking orbit round the Sun, and its transmitter was switched off (ESA).
        </p>
        <p style={paragraph}>
          <strong>Its predecessors.</strong> ESA’s 2013 results page calls NASA’s WMAP “Planck’s predecessor”. COBE’s FIRAS, which measured the afterglow’s temperature, is the satellite this chapter credited for that number.
        </p>
        <Deeper items={[LINK.nutshell, LINK.last, LINK.maxPlanck, LINK.fixsen]} />
      </Section>

      <Section n={4} title="What Planck found">
        <Figure file="planck-cmb-2013.jpg" alt="An oval map of the whole sky, speckled in blue, light blue, yellow and orange, with the colours forming small patches of different sizes spread evenly over the oval, with no bright band or large feature." width={1920} height={960} pageHref={LINK.cmbMap.href} pageLabel="ESA’s Planck CMB page">
          <br />
          <strong>The anisotropies of the cosmic microwave background as observed by Planck: a snapshot of the oldest light in our Universe, imprinted on the sky when the Universe was just 380,000 years old (ESA’s caption, 21 March 2013).</strong>
          <CaptionBlock
            title="the Planck CMB picture"
            intro="The whole sky, flattened into an oval, as Planck saw the afterglow once the Milky Way’s light had been subtracted. It is the same for every reader; nothing has been drawn on it."
            bullets={[
              <>
                <strong>The oval</strong> is the whole sky. <strong>The patches of colour</strong> are places where the glow is a little warmer or cooler than the average, and the average is about {kelvinText(AFTERGLOW_K)}.
              </>,
              <>
                <strong>Units.</strong> The differences are about 1 part in 100,000, which is about {fluctuationMicroK().toFixed(0)} micro-kelvin (this page’s own sum), a millionth of a kelvin each.
              </>,
            ]}
            worked={
              <>
                {kelvinText(AFTERGLOW_K)} ÷ 100,000 = {(AFTERGLOW_K / 100000).toExponential(2).replace('e-5', ' × 10⁻⁵')} K, which is {fluctuationMicroK().toFixed(0)} micro-kelvin. It is like a 100-metre running track with a difference of 1 millimetre along it (this page’s own comparison).
              </>
            }
            lookFor={mapLook}
            whereFrom={
              <>
                <em>Measured, by Planck:</em> the picture, credited “ESA and the Planck Collaboration”; its caption is ESA’s. <em>Not on the picture:</em> a colour scale, which ESA’s caption does not give. <em>Calculated here:</em> the 27 micro-kelvin and the running-track comparison. <em>Imagined:</em> nothing.
              </>
            }
          />
        </Figure>
        <Figure file="planck-frequency-maps-2013.jpg" alt="Nine oval sky maps in three rows of three on a black background, headed The sky as seen by Planck, each labelled with a frequency: 30, 44 and 70 gigahertz on the top row, 100, 143 and 217 on the middle row, 353, 545 and 857 on the bottom row. Each shows a bright band across the middle, thin in the middle panels and thick in the bottom row, with speckled patches above and below." width={1920} height={1256} pageHref={LINK.freqMap.href} pageLabel="ESA’s Planck all-sky frequency maps page">
          <br />
          <strong>The all-sky maps recorded by Planck at nine frequencies during its first 15.5 months of observations; LFI covers 30 to 70 GHz and HFI 100 to 857 GHz (ESA’s caption, 25 April 2013).</strong> The Planck and ESA logos are part of ESA’s picture; this page adds nothing to it.
          <CaptionBlock
            title="the nine-frequency picture"
            intro="Nine sky maps, one for each of Planck’s nine bands, from the lowest frequency at the top left to the highest at the bottom right. It is the same for every reader."
            bullets={[
              <>
                <strong>Each oval</strong> is the whole sky at one frequency, labelled below it in GHz. <strong>The bright band across the middle</strong> is the disc of our own galaxy, the Milky Way, seen edge-on. <strong>The speckled patches</strong> above and below it are the afterglow.
              </>,
              <>
                <strong>Units.</strong> “GHz” is billions of waves a second; higher frequency means shorter waves. The three top-row panels are LFI’s ({t.lfi.bandsGHz.join(', ')} GHz) and the other six are HFI’s ({t.hfi.bandsGHz.join(', ')} GHz).
              </>,
            ]}
            worked={
              <>
                ESA says the afterglow is most evident between 70 and 217 GHz. This page’s brightest wavelength for it, {wavelengthText(peakWavelengthMm(AFTERGLOW_K))}, is {withCommas(glowReadout(AFTERGLOW_K).peakFrequencyGHz)} GHz, a little above that range. The reason is that “brightest” depends on how brightness is counted. Counted per unit of wavelength, the glow peaks at {wavelengthText(peakWavelengthMm(AFTERGLOW_K))} (the page’s number); counted per unit of frequency, it peaks at {withCommas(peakFrequencyPerFrequencyGHz(AFTERGLOW_K))} GHz (from NIST’s frequency constant), which is inside the range ESA gives. Both are this page’s own sums.
              </>
            }
            lookFor={freqLook}
            whereFrom={
              <>
                <em>Measured, by Planck:</em> every map. <em>Stated, by ESA:</em> the caption, including which frequencies show the afterglow most clearly and what pollutes the lowest and the highest. <em>Calculated here:</em> the 282 GHz and the 160 GHz in the worked moment. <em>Imagined:</em> nothing.
              </>
            }
          />
        </Figure>
        <p style={paragraph}>
          <strong>The first results, {r13.date} (ESA).</strong> The age of the Universe, {r13.ageBillionYears} billion years; the expansion rate, {r13.hubbleKmSMpc} kilometres per second per megaparsec, which ESA calls “significantly less than the current standard value in astronomy”; normal matter, {r13.normalMatterPercent}% of the mass and energy of the Universe; and dark matter, {r13.darkMatterPercent}%. ESA also said dark energy accounts for less than previously thought. It named three oddities:
          large-scale differences that do not match the standard model’s predictions, an asymmetry between opposite halves of the sky, and a cold spot much larger than expected. It adds that WMAP had already hinted at the asymmetry and the cold spot.
        </p>
        <p style={paragraph}>
          <strong>The final results, 2018.</strong> In the last Planck papers, the expansion rate is {r18.hubbleKmSMpc} ± {r18.hubbleError} kilometres per second per megaparsec, the density of matter {r18.matterDensity} ± {r18.matterError} and σ₈, which this page describes in plain words as a measure of how clumpy the matter is (that reading is this page’s own), {r18.sigma8} ± {r18.sigma8Error} (arXiv 1807.06209, abstract). The Overview says that five of the six numbers that fix the standard model were fixed to better than 1%. The 2013 and 2018 expansion rates, {r13.hubbleKmSMpc} and {r18.hubbleKmSMpc}, are two
          figures from two releases; this page does not compare the other 2013 and 2018 numbers, because the 2018 abstracts that were read do not give them.
        </p>
        <p style={paragraph}>
          <strong>How this connects to the rest of the journey.</strong> The expansion rate is the number at the centre of the Hubble tension, which the Hubble chapter of this group and the Cosmology chapters take up: Planck’s value is lower than the one the Hubble team gets from nearby stars. The afterglow’s story, how it was set free and what its patches mean, is told in the Cosmology chapters; this chapter has only said what Planck’s telescope is and how it saw it.
        </p>
        <Deeper items={[LINK.results2013, LINK.cmbMap, LINK.freqMap, LINK.params, LINK.overview]} />
      </Section>

      <Section n={5} title="Where Planck stands in December 2026">
        <p style={paragraph}>
          Planck stopped observing in 2013 and its transmitter was switched off on {t.finalCommand}. Its data live on in papers: the final papers appeared in 2018, and the Planck Legacy Archive wiki describes a 2020 reprocessing of both instruments’ data, NPIPE, published in <em>Astronomy &amp; Astrophysics</em> 643, A42. No page read gives the present state of the archive, so this page does not say. NASA’s page on Planck, last updated 26 October 2023, is a short summary of the mission.
        </p>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Facts that may change:</strong> the archive’s status and the data releases; any new use of Planck’s data. This guide was written as of 21 December 2026 from pages read that day through a tool that summarises pages, with the image pages and the 2013 results page read raw.
        </p>
        <Deeper items={[LINK.npipe, LINK.params]} />
      </Section>

      <Section n={6} title="Next">
        <p style={{ ...paragraph, marginBottom: 0 }}>
          The next chapter looks at Gaia, the telescope that is mapping the positions of stars: how far a star appears to shift in the sky over a year, and what that shift tells us about its distance.
        </p>
      </Section>

      <p style={{ ...small, color: 'var(--text-muted)', marginTop: '1.5rem' }}>
        <strong>Where this guide comes from.</strong> The two pictures and their captions are ESA’s. The page’s own sums, marked on the page, are: every brightest wavelength (Wien’s law with NIST’s exact constant), every glow comparison (Planck’s law), the 27 micro-kelvin, the running-track comparison and the 1,101-fold stretching. The comparison with the Hubble tension is this page’s pointer to other chapters; it is not a statement of any page read here.
      </p>
    </div>
  )
}
