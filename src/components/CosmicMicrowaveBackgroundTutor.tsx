import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  CMB_TEMPERATURE_TODAY_KELVIN,
  PLANCK_2018_Z_STAR,
  SATELLITE_FACTS,
  recombinationRedshiftVersusPublished,
  RECOMBINATION_REDSHIFT,
  RECOMBINATION_YEARS_AFTER_BIG_BANG,
  dipoleOneInParts,
  skyMarking,
  temperatureMarking,
} from '../physics/cosmicMicrowaveBackgroundExperiment'
import type { SkyGuess, TemperatureGuess } from '../physics/cosmicMicrowaveBackgroundExperiment'
import { SatelliteMapsFigure } from './CosmicMicrowaveBackgroundFigures'
import { CosmicMicrowaveBackgroundFieldGuide } from './CosmicMicrowaveBackgroundFieldGuide'
import { fmtKelvin } from './CosmicMicrowaveBackgroundPictures'

// Cosmology, Experiment 3, Part 4: the tutor (docs/audit/cosmology/03-draft-wording.md, section 8).
// The observe and compare steps state no outcome and no verdict (CLAUDE.md §12, §13); the explanation marks each guess, and nowhere
// earlier. Every number and every "matches" comes from the physics module.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface CosmicMicrowaveBackgroundTutorProps {
  predictedTemperature: TemperatureGuess
  predictedSky: SkyGuess
  onExplained?: () => void
  // For render tests only: start at a later step (the page never passes it).
  startAt?: TutorStep
}

const temperatureLabels: Record<TemperatureGuess, string> = { higher: 'hotter', lower: 'cooler', same: 'the same' }
const temperatureMarks: Record<TemperatureGuess, string> = {
  higher: 'white arrow pointing right',
  lower: 'white arrow pointing left',
  same: 'white tick',
}
const skyLabels: Record<SkyGuess, string> = { uniform: 'about the same', varies: 'varying a lot' }
const skyMarks: Record<SkyGuess, string> = {
  uniform: 'white box at the small-difference end of the strip',
  varies: 'white box at the big-difference end of the strip',
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

export function CosmicMicrowaveBackgroundTutor({ predictedTemperature, predictedSky, onExplained, startAt = 'observe' }: CosmicMicrowaveBackgroundTutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>(startAt)
  const [responseInput, setResponseInput] = useState('')

  const handleContinue = () => {
    if (responseInput.trim() === '') return

    if (tutorStep === 'observe') {
      setTutorStep('compare')
    } else if (tutorStep === 'compare') {
      setTutorStep('conceptual')
    } else if (tutorStep === 'conceptual') {
      setTutorStep('explained')
      onExplained?.()
    }
    setResponseInput('')
  }

  const isResponseEmpty = responseInput.trim() === ''
  const zv = recombinationRedshiftVersusPublished()
  const t = temperatureMarking(predictedTemperature)
  const s = skyMarking(predictedSky)

  const temperatureVerdict = t.matches
    ? 'That matches the real marks: your arrow points toward the amber mark.'
    : predictedTemperature === 'same'
      ? 'That does not match the real marks: your tick sits on today’s mark, and the amber mark is far to its right.'
      : 'That does not match the real marks: your arrow points the other way from the amber mark.'
  const skyVerdict = s.matches
    ? 'That matches the real mark: your box is at the small-difference end, on the same side as the green mark.'
    : 'That does not match the real mark: your box is at the big-difference end, far from the green mark.'

  return (
    <div
      style={{
        marginTop: '1rem',
        padding: '1.5rem',
        border: '1px solid #d9e8f5',
        borderRadius: '8px',
        backgroundColor: '#f0f7ff',
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let&rsquo;s reflect on what you observed</h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={paragraph}>
            {tutorStep === 'observe' &&
              'Look at the temperature panel. What do you notice about the amber mark at Recombination and the green mark at Today, and about how far apart they are on the tenfold scale?'}
            {tutorStep === 'compare' &&
              `You guessed the temperature was ${temperatureLabels[predictedTemperature]} at recombination: that is your ${temperatureMarks[predictedTemperature]} beside Today's mark. And you guessed the sky was ${skyLabels[predictedSky]} in every direction: that is your ${skyMarks[predictedSky]}. Compare each with the real marks. What do you notice?`}
            {tutorStep === 'conceptual' &&
              'If this light has been traveling almost since the very beginning of the universe, what does that make it, compared to any other light we could ever observe?'}
          </p>

          <textarea
            value={responseInput}
            onChange={(e) => setResponseInput(e.target.value)}
            placeholder="Type your thoughts here..."
            style={{
              width: '100%',
              minHeight: '100px',
              padding: '0.75rem',
              fontSize: '0.875rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
              fontFamily: 'inherit',
              resize: 'vertical',
            }}
          />

          <button
            onClick={handleContinue}
            disabled={isResponseEmpty}
            style={{
              marginTop: '0.75rem',
              padding: '0.5rem 1.5rem',
              fontSize: '0.875rem',
              fontWeight: 'bold',
              backgroundColor: isResponseEmpty ? '#ccc' : '#0066cc',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isResponseEmpty ? 'not-allowed' : 'pointer',
              opacity: isResponseEmpty ? 0.6 : 1,
            }}
          >
            Continue
          </button>
        </div>
      )}

      {tutorStep === 'explained' && (
        <div>
          <p style={paragraph}>
            <strong>1. Recombination</strong>, roughly {RECOMBINATION_YEARS_AFTER_BIG_BANG.toLocaleString('en-US')} years after the Big Bang, is when the universe first became transparent to light. Before that, light kept scattering off free electrons, like a headlight in fog.
            Afterward, it could travel freely, and that first light is what we now call the Cosmic Microwave Background.
          </p>
          <p style={paragraph}>
            <strong>2. Stretched ever since, so cooler now.</strong> <strong>Your first guess</strong> was {temperatureLabels[predictedTemperature]}. In fact it was hotter: about {fmtKelvin(t.releaseKelvin)} K at recombination against {CMB_TEMPERATURE_TODAY_KELVIN} K today, found by the exact
            rule <code>T = T0 × (1 + z)</code>, {CMB_TEMPERATURE_TODAY_KELVIN} × {(1 + RECOMBINATION_REDSHIFT).toFixed(1)}. {temperatureVerdict}
          </p>
          <p style={paragraph}>
            Here is why. A hotter glow gives light of a shorter wavelength. Stretching the wavelength of light by a factor of {(1 + RECOMBINATION_REDSHIFT).toFixed(1)} therefore cools the glow by the same factor. A daily-life comparison: playing a recording slower stretches its sound waves, and the
            pitch goes down by the same factor. It is the same stretching you saw in Cosmology 1, now applied to the oldest light there is. Unlike Cosmology 1&rsquo;s formula for nearby galaxies, this rule is exact at any redshift.
          </p>
          <p style={paragraph}>
            <strong>3. Nearly the same in every direction.</strong> <strong>Your second guess</strong> was {skyLabels[predictedSky]}. The real sky differs by only about 1 part in {s.oneInParts.toLocaleString('en-US')}, about {s.spreadKelvin.toFixed(6)} K in {CMB_TEMPERATURE_TODAY_KELVIN} K.{' '}
            {skyVerdict} That is the observation behind the <strong>horizon problem</strong> named in Cosmology 2: patches of sky on opposite sides could never have exchanged heat, yet they match. <strong>Inflation</strong>, described in Cosmology 2, is one idea proposed to explain it, and it is
            still being tested; this page does not settle it.
          </p>
          <p style={paragraph}>
            <strong>4. This is real, measured evidence.</strong> Two radio engineers, Arno Penzias and Robert Wilson, found it by accident in 1964 to 1965, while trying to track down unexplained noise in a radio antenna. Later satellites, COBE, WMAP and Planck, measured it with great care.
          </p>
          <p style={paragraph}>
            <strong>5. Not covered here:</strong> the physics of recombination itself, what the tiny differences between directions mean for how galaxies formed, and the polarization of the light. Also not covered: our own motion makes one side of the sky a little warmer and the opposite side a
            little cooler, by about 1 part in {Math.round(dipoleOneInParts())}, which is why &ldquo;about the same&rdquo; is not &ldquo;exactly the same&rdquo;. That is taught in the chapter &ldquo;Is the microwave sky equally warm in every direction?&rdquo;, in the Evidence and Imagination group.
          </p>
          <p style={paragraph}>
            <strong>6. Three satellites, each sharper than the last.</strong> <em>COBE</em>, launched on {SATELLITE_FACTS.cobe.launch}, did two jobs. Its DMR instrument found the CMB&rsquo;s differences between directions &ldquo;for the first time&rdquo;, at a
            level of a part in {SATELLITE_FACTS.cobe.dmrOneInParts.toLocaleString('en-US')}, the figure in point 3. Its FIRAS instrument found that the spectrum was &ldquo;a nearly perfect blackbody with a temperature of {SATELLITE_FACTS.cobe.firasTemperatureKelvin} &plusmn;{' '}
            {SATELLITE_FACTS.cobe.firasUncertaintyKelvin} K&rdquo; (another NASA page says &plusmn; 0.001). A blackbody is a glow whose colours depend only on its temperature, the kind of glow this page&rsquo;s &ldquo;More about the CMB&rdquo; box describes.{' '}
            <em>WMAP</em>, launched on {SATELLITE_FACTS.wmap.launch}, made &ldquo;the first fine-resolution ({SATELLITE_FACTS.wmap.resolutionDegrees} degree) full-sky map of the microwave sky&rdquo;; NASA says the light was released &ldquo;approximately{' '}
            {SATELLITE_FACTS.wmap.releaseYears.toLocaleString('en-US')} years after the birth of the universe&rdquo;. <em>Planck</em>, launched on {SATELLITE_FACTS.planck.launch}, showed patterns &ldquo;as small as one-twelfth of a degree on the sky&rdquo;, and ESA says it can
            tell apart temperature differences of &ldquo;a few millionths of a degree&rdquo;. The sources round the release time to 370,000, 375,000 or 380,000 years; this page keeps {RECOMBINATION_YEARS_AFTER_BIG_BANG.toLocaleString('en-US')}, and WMAP&rsquo;s final paper
            gives about 379.5 thousand years. The picture below is NASA&rsquo;s graphic of the three satellites&rsquo; maps.
          </p>
          <SatelliteMapsFigure />
          <p style={paragraph}>
            <strong>7. Where the numbers come from, and a rounded redshift.</strong> The redshift of {RECOMBINATION_REDSHIFT.toLocaleString('en-US')} that this page uses is a rounded value, &ldquo;given, not derived&rdquo;. The Planck 2018 paper&rsquo;s table gives{' '}
            {PLANCK_2018_Z_STAR.value} &plusmn; {PLANCK_2018_Z_STAR.uncertainty}, {zv.difference.toFixed(2)} higher, within half of its stated uncertainty ({zv.differenceInUncertainties.toFixed(2)} times it). With that value the temperature at release would be{' '}
            {fmtKelvin(zv.publishedTemperatureKelvin)} K instead of this page&rsquo;s {fmtKelvin(zv.pageTemperatureKelvin)} K. The 2018 paper is a technical read; the table is its Table 2.
          </p>
          <p style={{ ...paragraph, marginBottom: 0 }}>
            <strong>To read more.</strong>{' '}
            <ExternalLink href="https://lambda.gsfc.nasa.gov/product/cobe/">NASA LAMBDA: &ldquo;COBE&rdquo;</ExternalLink> (the launch, the three instruments, the blackbody result; plain to semi-technical);{' '}
            <ExternalLink href="https://asd.gsfc.nasa.gov/archive/mather/cobe/science.html">NASA GSFC: &ldquo;COBE science&rdquo; by John Mather</ExternalLink> (the nearly perfect blackbody spectrum; plain);{' '}
            <ExternalLink href="https://www.jpl.nasa.gov/news/planck-mission-brings-universe-into-sharp-focus/">NASA/JPL: &ldquo;Planck mission brings universe into sharp focus&rdquo;</ExternalLink> (the 2013 release, patterns as small as one-twelfth of a degree; plain);{' '}
            <ExternalLink href="https://www3.nasa.gov/vision/universe/starsgalaxies/mather_spotlight.html">NASA: &ldquo;Mather spotlight&rdquo;</ExternalLink> (the discovery at Bell Laboratories and the TV static; plain, undated);{' '}
            <ExternalLink href="https://lambda.gsfc.nasa.gov/education/graphic_history/microwaves.html">NASA LAMBDA: the CMB in microwaves</ExternalLink> (the three generations of satellites; plain);{' '}
            <ExternalLink href="https://science.nasa.gov/photojournal/the-universe-comes-into-sharper-focus">NASA/JPL: &ldquo;The Universe Comes into Sharper Focus&rdquo;</ExternalLink> (the picture above, with its credit and terms);{' '}
            <ExternalLink href="https://arxiv.org/abs/1807.06209">Planck 2018 results VI</ExternalLink> (the table behind the redshift of about 1,090, Table 2; technical);{' '}
            <ExternalLink href="https://commons.wikimedia.org/wiki/File:Horn_Antenna-in_Holmdel,_New_Jersey.jpeg">the Horn Antenna photograph</ExternalLink> (the introduction&rsquo;s picture, with its credit). Checked on 30 November 2026. No plain official page was
            found that explains recombination and last scattering separately, why the release time is quoted as 370,000 to 380,000 years, or the 1965 paper (searched 30 November 2026; the pigeons and the Princeton connection are told in the field guide below, from pages of the American Institute of Physics). &ldquo;About 1% of TV static&rdquo; is not used: no
            official page gives a percentage.
          </p>
          <CosmicMicrowaveBackgroundFieldGuide />
        </div>
      )}
    </div>
  )
}
