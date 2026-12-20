import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  bandAtWavelength,
  LIGHT_BANDS,
  TELESCOPE_BANDS,
  TELESCOPE_FACTS,
  telescopeShareThroughOnGround,
  wavelengthToEnergyEV,
  wavelengthToFrequencyHz,
} from '../physics/whyGoToSpace'
import { PictureThree, SLIDER_LOG_MAX, SLIDER_LOG_MIN, bandRangeText, pictureThreeCaption, wavelengthText } from './WhyGoToSpacePictures'
import { ExternalLink } from './TidalEffectExperiment'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 0: the field guide, shown after the tutor's explanation (the Gravity 7 standard). The wording is Claude's DRAFT of 2026-12-21, for the owner's approval (CLAUDE.md §28.1).
// Sources, all read by helper agents on 2026-12-20 and 2026-12-21 through a tool that returns summaries (so quotations are close paraphrase and must be re-checked against the pages): NASA's spectrum pages
// (science.nasa.gov/ems/: anatomy of a wave, radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays); NASA Goddard's "Imagine the Universe" (observatories across the spectrum, an old page
// updated 2014); NASA's Earth Observatory page on remote sensing; NASA's "Why Have a Telescope in Space?"; and each telescope's own mission pages, listed in the source check
// (docs/experiments/our-eyes-in-space/01-source-check.md). Every number comes from the physics module (CLAUDE.md §9). The slider's numbers are the learner's own trial values. There is no photograph: no
// NASA or ESA picture's terms have been read yet, so the telescope chapters will add credited pictures. Nothing here is white (CLAUDE.md §14), and the guide appears only after the explanation (CLAUDE.md §12).

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const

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
  anatomy: { href: 'https://science.nasa.gov/ems/02_anatomy/', label: 'NASA Science: Anatomy of an Electromagnetic Wave', what: 'wavelength, frequency and energy, and which kinds of light are usually described by which.' },
  radio: { href: 'https://science.nasa.gov/ems/05_radiowaves', label: 'NASA Science: Radio Waves', what: 'the longest waves, from the length of a football to larger than our planet.' },
  microwaves: { href: 'https://science.nasa.gov/ems/06_microwaves', label: 'NASA Science: Microwaves', what: 'what microwaves are used for, from ovens to radar.' },
  infrared: { href: 'https://science.nasa.gov/ems/07_infraredwaves/', label: 'NASA Science: Infrared Waves', what: 'near, mid and far infrared, and where each is used.' },
  visible: { href: 'https://science.nasa.gov/ems/09_visiblelight/', label: 'NASA Science: Visible Light', what: 'the narrow strip your eyes can see.' },
  ultraviolet: { href: 'https://science.nasa.gov/ems/10_ultravioletwaves/', label: 'NASA Science: Ultraviolet Waves', what: 'the kinds of ultraviolet, and what reaches the ground.' },
  xrays: { href: 'https://science.nasa.gov/ems/11_xrays/', label: 'NASA Science: X-rays', what: 'what X-rays are, and why X-ray telescopes are placed above the air.' },
  gamma: { href: 'https://science.nasa.gov/ems/12_gammarays/', label: 'NASA Science: Gamma Rays', what: 'the shortest waves, with the most energy.' },
  goddard: { href: 'https://imagine.gsfc.nasa.gov/science/toolbox/emspectrum_observatories1.html', label: 'NASA Imagine the Universe: Observatories across the spectrum', what: 'for each kind of light, which telescopes look at it and from where (an older page, updated 2014).' },
  earthObs: { href: 'https://science.nasa.gov/earth/earth-observatory/remote-sensing', label: 'NASA Earth Observatory: Remote Sensing', what: 'absorption bands and “windows” in the air, with the figure this page’s curve is based on a version of.' },
  hubbleWhy: { href: 'https://science.nasa.gov/mission/hubble/overview/why-have-a-telescope-in-space/', label: 'NASA Science: Why Have a Telescope in Space?', what: 'the reasons NASA gives for putting Hubble above the air.' },
  chandra101: { href: 'https://chandra.harvard.edu/edu/chandra101.html', label: 'Chandra X-ray Center: Chandra 101', what: 'what X-rays are and why X-ray telescopes must be in space.' },
  hubble: { href: 'https://science.nasa.gov/mission/hubble/overview/', label: 'NASA Science: Hubble overview', what: 'the mirror, the orbit, the instruments and the wavelengths.' },
  chandra: { href: 'https://chandra.harvard.edu/about/specs.html', label: 'Chandra X-ray Center: specifications', what: 'the orbit, the mirrors and the energy ranges.' },
  planck: { href: 'https://sci.esa.int/web/planck/47365-fact-sheet', label: 'ESA: Planck fact sheet', what: 'the launch, the orbit, the instruments and the frequencies.' },
  gaia: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_factsheet', label: 'ESA: Gaia fact sheet', what: 'the launch, the orbit and the mission’s goals.' },
  tess: { href: 'https://science.nasa.gov/mission/tess/', label: 'NASA Science: TESS', what: 'the mission, its status and its discoveries.' },
  webb: { href: 'https://science.nasa.gov/mission/webb/', label: 'NASA Science: Webb', what: 'the mirror, the sunshield, the orbit and the instruments.' },
  euclid: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Euclid/Euclid_s_instruments', label: 'ESA: Euclid’s instruments', what: 'the visible camera and the near-infrared instrument.' },
  roman: { href: 'https://science.nasa.gov/mission/roman-space-telescope/', label: 'NASA Science: Roman Space Telescope', what: 'the mission, its instruments and its surveys.' },
}

// ---- Section 1: the converter ----
// A frequency written with the unit that suits it (hertz to terahertz), and an energy in electron-volts, kilo- or mega-electron-volts.
function frequencyText(hz: number): string {
  const units: [number, string][] = [
    [1e18, 'EHz'],
    [1e15, 'PHz'],
    [1e12, 'THz'],
    [1e9, 'GHz'],
    [1e6, 'MHz'],
    [1e3, 'kHz'],
  ]
  for (const [size, unit] of units) if (hz >= size) return `${Number((hz / size).toPrecision(3))} ${unit}`
  return `${Number(hz.toPrecision(3))} Hz`
}
function energyText(ev: number): string {
  if (ev < 1e-3) {
    const [mantissa, exponent] = ev.toExponential(2).split('e')
    const superscript = (s: string) => s.replace(/-/g, '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)])
    return `${mantissa} × 10${superscript(String(Number(exponent)))} eV`
  }
  if (ev >= 1e6) return `${Number((ev / 1e6).toPrecision(3))} MeV`
  if (ev >= 1e3) return `${Number((ev / 1e3).toPrecision(3))} keV`
  return `${Number(ev.toPrecision(3))} eV`
}

// Starts at exactly 550 nanometres, so that the wavelength shown, 550 nm, and the frequency and energy worked out from it agree when a learner checks them with a calculator.
const CONVERTER_DEFAULT_LOG = Math.log10(550e-9)

function SpectrumConverter() {
  const [log, setLog] = useState(CONVERTER_DEFAULT_LOG)
  const wavelength = Math.pow(10, log)
  const band = bandAtWavelength(wavelength)
  const bandName = band === 'farInfrared' ? 'far infrared and sub-millimetre' : band === null ? 'beyond the chart' : band === 'xray' ? 'X-ray' : LIGHT_BANDS.find((b) => b.id === band)!.name.toLowerCase()
  return (
    <div style={{ margin: '0.75rem 0 1rem', padding: '0.75rem 1rem', border: '1px solid var(--border-color, #ccc)', borderRadius: '6px' }}>
      <label htmlFor="why-field-guide-slider" style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>
        Choose a wavelength: {wavelengthText(wavelength)}
      </label>
      <input
        id="why-field-guide-slider"
        type="range"
        min={SLIDER_LOG_MIN}
        max={SLIDER_LOG_MAX}
        step={0.01}
        value={log}
        onChange={(event) => setLog(Number(event.target.value))}
        aria-label="Wavelength, from a tenth of a nanometre to a kilometre, on a log scale, for the converter"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <p style={{ ...paragraph, margin: '0.5rem 0 0' }} data-testid="why-field-guide-converter">
        <strong>{wavelengthText(wavelength)}</strong> is {bandName}. Its frequency is <strong>{frequencyText(wavelengthToFrequencyHz(wavelength))}</strong> (waves per second) and a single particle of this light carries an energy of{' '}
        <strong>{energyText(wavelengthToEnergyEV(wavelength))}</strong>. Shorter waves have a higher frequency and a higher energy.
      </p>
      <p style={{ ...small, color: 'var(--text-muted)', margin: '0.25rem 0 0' }}>These are your own trial values. They use the two formulas in “Words and formulas”: frequency = the speed of light ÷ the wavelength, and energy = hc ÷ the wavelength.</p>
    </div>
  )
}

export function WhyGoToSpaceFieldGuide() {
  return (
    <div style={{ marginTop: '2rem', padding: '1.5rem', border: `2px solid ${GUIDE}`, borderRadius: '8px' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: the air, the spectrum and our eyes in space</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        The tutor has finished. This guide goes further. Each section stands alone, so read any of them in any order. Each says where its facts come from, and what is only this page’s own explanation.
      </p>

      <Section n={1} title="The spectrum, end to end (try it)">
        <p style={paragraph}>
          Every kind of light on this page is the same kind of thing: a wave. What differs is its wavelength, and with it two other numbers. Slide along the spectrum and see all three: the wavelength, how many waves pass each second (the frequency), and how much energy one particle of
          that light carries.
        </p>
        <SpectrumConverter />
        <p style={paragraph}>
          Astronomers do not describe every kind of light the same way. NASA says radio waves and microwaves are usually described by frequency, infrared and visible light by wavelength, and X-rays and gamma rays by energy. It is a habit, not a rule of nature: the three numbers describe
          the same light.
        </p>
        <ResultsTable
          minWidth={720}
          head={['Kind of light', 'Wavelengths used on this page', 'Usually described by', 'A fact from NASA’s pages']}
          rows={[
            ['Radio', bandRangeText('radio'), 'frequency', 'Radio waves are the longest waves: from the length of a football to larger than our planet.'],
            ['Microwave', bandRangeText('microwave'), 'frequency', 'A microwave oven uses microwaves about 12 centimetres long.'],
            ['Infrared', bandRangeText('infrared'), 'wavelength', 'A television remote control sends infrared of about 940 nanometres.'],
            ['Visible', bandRangeText('visible'), 'wavelength', 'The human eye detects wavelengths from about 380 to 700 nanometres.'],
            ['Ultraviolet', bandRangeText('ultraviolet'), 'wavelength (or named kinds: UV-A, UV-B, UV-C)', 'Astronomers and Earth scientists split ultraviolet in different ways, which is why its range is not given by one number.'],
            ['X-ray', bandRangeText('xray'), 'energy', 'NASA gives X-ray wavelengths as between 0.03 and 3 nanometres.'],
            ['Gamma ray', bandRangeText('gamma'), 'energy', 'Gamma rays have the shortest wavelengths and the most energy of any kind of light.'],
          ]}
        />
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          The ranges in this table are the ones this page uses (NASA’s pages give some of them and not others, so a few boundaries are a choice made for this page). The facts in the last column are from NASA’s spectrum pages.
        </p>
        <Deeper items={[LINK.anatomy, LINK.radio, LINK.microwaves, LINK.infrared, LINK.visible, LINK.ultraviolet, LINK.xrays, LINK.gamma]} />
      </Section>

      <Section n={2} title="What the ground can still do">
        <p style={paragraph}>
          Picture 1 and Table 1 showed that the air blocks some kinds of light. They did not say that ground telescopes are useless. For each kind of light, here is what NASA’s pages say about looking from the ground:
        </p>
        <ul style={paragraph}>
          <li>
            <strong>Radio waves:</strong> NASA says that radio astronomy has the advantage that sunlight, clouds and rain do not affect the observations.
          </li>
          <li>
            <strong>Microwaves:</strong> NASA says that medium-length microwaves (the kind called C-band) pass through clouds, dust, smoke, snow and rain. NASA’s Goddard centre also says the air blocks much of the microwave band. Both fit Picture 2: the shorter microwaves are mostly blocked, and the
            longer ones pass.
          </li>
          <li>
            <strong>Infrared:</strong> NASA Goddard says some infrared gets through the air and the longer wavelengths do not, and that infrared telescopes on the ground stand at high altitudes in dry climates.
          </li>
          <li>
            <strong>Visible light:</strong> NASA Goddard says visible light passes through the air, but that turbulence in the air distorts the images and that mountain tops help.
          </li>
          <li>
            <strong>Ultraviolet and X-rays:</strong> NASA says that most ultraviolet light and X-rays are blocked by the air, so telescopes for them are put in space.
          </li>
          <li>
            <strong>Gamma rays:</strong> NASA Goddard says they are blocked too, with one twist: the highest-energy gamma rays can be detected from the ground by using the atmosphere itself as part of the detector.
          </li>
        </ul>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          These lines are close paraphrase of pages read through a tool that summarises pages, so check the exact wording on the pages before relying on it. NASA Goddard’s page is old (updated 2014).
        </p>
        <Deeper items={[LINK.goddard, LINK.earthObs]} />
      </Section>

      <Section n={3} title="Where the eight telescopes look">
        <p style={paragraph}>
          The next chapters take up eight space telescopes, one at a time. This picture puts them side by side on the scale of Picture 2, so that you can see which part of the spectrum each one looks at, and how much of that part the air would let through.
        </p>
        <PictureThree />
        {pictureThreeCaption()}
      </Section>

      <Section n={4} title="The eight eyes at a glance">
        <p style={paragraph}>
          Here are the facts that the telescopes’ own pages give, as of 21 December 2026, listed in the order the telescopes were launched. Later chapters take each telescope up properly; this table is only a map. “L2” is a point about 1.5 million kilometres from Earth, on the side away from
          the Sun, where a spacecraft can stay in step with Earth as it goes round the Sun; why that is a good place is a question for the chapters on Webb and Planck.
        </p>
        <ResultsTable
          minWidth={900}
          head={['Telescope', 'Launched', 'Where it is', 'Mirror', 'Looks at', 'Where things stand']}
          rows={TELESCOPE_FACTS.map((f) => {
            const band = TELESCOPE_BANDS.find((b) => b.id === f.id)!
            return [
              band.name,
              f.launched,
              f.where,
              f.mirror,
              `${wavelengthText(band.minM)} to ${wavelengthText(band.maxM)} (${Math.round(telescopeShareThroughOnGround(f.id) * 100)}% would get through at the ground)`,
              f.status,
            ]
          })}
        />
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          Sources, one per telescope: {TELESCOPE_FACTS.map((f) => `${TELESCOPE_BANDS.find((b) => b.id === f.id)!.name}: ${f.source}`).join('; ')}. Things that change are dated: Hubble’s future, Chandra’s funding, Gaia’s releases, Euclid’s releases, Roman’s first science and the distance
          record that Webb holds. Not found in the pages read: Planck’s exact switch-off date (a search snippet gave 23 October 2013, which was not confirmed on a page read), and Euclid’s exact filter edges (two lines of the same ESA page disagree, so only the combined range is given).
        </p>
        <Deeper items={[LINK.hubble, LINK.chandra, LINK.planck, LINK.gaia, LINK.tess, LINK.webb, LINK.euclid, LINK.roman]} />
      </Section>

      <Section n={5} title="More than one reason to fly">
        <p style={paragraph}>
          The air’s blocking is one reason to put a telescope in space, and Picture 3 shows that for several of the eight it is not the main one. NASA’s page on Hubble gives others: the air makes images blurry, and a telescope in space has no city lights to compete with. This chapter has only looked at what the air takes in. The next chapter looks at what a bigger mirror gives, and how sharp a picture can be.
        </p>
        <Deeper items={[LINK.hubbleWhy, LINK.chandra101]} />
      </Section>

      <Section n={6} title="Next">
        <p style={paragraph}>
          The next chapter is about the Hubble Space Telescope: how much more light its mirror gathers than an eye, and how sharp a picture it can make. After it come Chandra, Planck, Gaia, TESS, Webb, Euclid and Roman, in the order they were launched.
        </p>
      </Section>

      <p style={{ ...small, marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}`, color: 'var(--text-muted)' }}>
        <strong>Where this guide comes from.</strong> <em>Read by the author through a tool that summarises pages (so quotations are close paraphrase):</em> NASA’s spectrum pages; NASA Goddard’s Imagine the Universe page on observatories; NASA’s Earth Observatory page on remote
        sensing; NASA’s “Why Have a Telescope in Space?”; and each telescope’s own mission pages. <em>Calculated here:</em> every share, from NASA’s picture of the air, which is an illustration and approximate; the frequencies and energies in the converter; and the conversions of Chandra’s
        and Planck’s ranges. <em>This page’s own explanation, not from a source:</em> the idea in section 1 that the three numbers describe the same light, and the sentence in section 4 that L2 keeps pace with Earth (both are standard physics, but no page read says them in these words). <em>No photograph
        is used,</em> because the terms for NASA and ESA pictures have not been read yet; the chapters on each telescope will add credited pictures.
      </p>
    </div>
  )
}
