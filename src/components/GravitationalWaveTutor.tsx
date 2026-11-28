import { useState } from 'react'
import { REAL_STRAIN, afterGuessMatches, directionGuessMatches, firstDetectionNumbers, ligoDetectorFacts } from '../physics/gravitationalWaveExperiment'
import { InterferometerCaption, InterferometerDrawing } from './GravitationalWaveIntroPictures'
import { ExternalLink } from './TidalEffectExperiment'
import type { AfterChoice, DirectionChoice } from '../physics/gravitationalWaveExperiment'

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface GravitationalWaveTutorProps {
  directionPrediction: DirectionChoice
  afterPrediction: AfterChoice
  amplitude: number
  frequency: number
  onExplained?: () => void
}

const directionLabels: Record<DirectionChoice, string> = {
  'same-way': 'both arms do the same thing at the same time',
  'opposite-ways': 'the two arms do opposite things',
}

const afterLabels: Record<AfterChoice, string> = {
  longer: 'longer than they started',
  shorter: 'shorter than they started',
  'back-to-original': 'back to their original length',
}

export function GravitationalWaveTutor({
  directionPrediction,
  afterPrediction,
  amplitude,
  frequency,
  onExplained,
}: GravitationalWaveTutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>('observe')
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

  return (
    <div
      style={{
        marginTop: '2rem',
        padding: '1.5rem',
        border: '1px solid #d9e8f5',
        borderRadius: '8px',
        backgroundColor: '#f0f7ff',
      }}
    >
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>
        Let's reflect on what you observed
      </h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333' }}>
            {tutorStep === 'observe' &&
              'Look at the two lines on the graph and at the arms in Picture 1. What did you notice about how the two arms moved while the wave was passing?'}
            {tutorStep === 'compare' &&
              `On the graph, the white boxes marked YOUR GUESS 1 and YOUR GUESS 2 show what you predicted: that ${directionLabels[directionPrediction]}, and that the arms would end up ${afterLabels[afterPrediction]}. Look at the purple and teal lines beside those marks, and at Table 1 in Part 3. What do you notice when you put your guesses next to the real lines?`}
            {tutorStep === 'conceptual' &&
              'The Curved Spacetime experiment showed that curvature can make straight-as-possible paths drift together, even with nothing pushing on them. How is what you just saw similar — and how is it different?'}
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
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>Your guesses, marked.</strong> Guess 1 said {directionLabels[directionPrediction]}. The graph shows the two
            arms doing opposite things, so your guess{' '}
            {directionGuessMatches(directionPrediction, amplitude, frequency) ? 'matched' : 'did not match'}. Guess 2 said the
            arms would end up {afterLabels[afterPrediction]}. Both arms end at 1.000, back to their original length, so your
            guess {afterGuessMatches(afterPrediction, amplitude, frequency) ? 'matched' : 'did not match'}.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>1. A gravitational wave is a ripple of spacetime curvature that travels</strong>,
            caused by a violently accelerating mass — like two black holes spiraling into each
            other.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>2. As it passes, it stretches one direction while squeezing the perpendicular
            direction, then swaps</strong>, because that's the specific shape — called a
            "polarization" — this kind of curvature ripple takes.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>3. This is the same underlying idea as the converging travelers in the
            Curved Spacetime experiment</strong> — a changing separation between free-floating objects, caused by
            curvature and not a force — except now the curvature itself is moving and oscillating,
            rather than staying fixed in place.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>4. This experiment exaggerates the effect enormously</strong>, because the real
            effect is astonishingly small — about 10,000 times smaller than the nucleus of an atom,
            over a real 4-kilometer detector arm.
          </p>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }}>
            <strong>5. LIGO actually measured this in 2015</strong>, from two colliding black holes
            1.3 billion light-years away, confirming a prediction Einstein made in 1916, and has
            detected many more collisions since, including one seen by ordinary telescopes at the
            same time.
          </p>
          <GravitationalWaveHowLigoMeasures />
          <GravitationalWaveFirstDetection />
          <GravitationalWaveWhyItMattered />
          <GravitationalWaveLinks />
        </div>
      )}
    </div>
  )
}


// ---- Added detail, 2026-11-28 (docs/audit/gravitational-waves/01-enrichment-draft-wording.md, approved by the owner with "all defaults") ----
// Points 6 to 8 and the links after the tutor. Shown only in the explanation, so nothing gives away a guess (CLAUDE.md §12). Every number comes
// from the physics module (§9). The Nobel Prize's pages forbid copying their text and images, so point 8 gives the facts in the page's own words
// and links to them.

const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹'
const pow10 = (value: number) => {
  const e = Math.round(Math.log10(value))
  return `10${e < 0 ? '⁻' : ''}${String(Math.abs(e)).replace(/\d/g, (d) => SUP[Number(d)])}`
}

const pointStyle = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const listStyle = { ...pointStyle, paddingLeft: '1.25rem' } as const

export function GravitationalWaveHowLigoMeasures() {
  const f = ligoDetectorFacts()
  const strain = pow10(REAL_STRAIN)
  return (
    <>
      <p style={pointStyle}>
        <strong>6. How LIGO measures it.</strong> A real detector does not watch the arms with a ruler. It uses light, in five steps.
      </p>
      <ol style={listStyle}>
        <li>
          <strong>Split.</strong> A {f.wavelengthNanometres}-nanometre (infrared) laser beam is split in half by a beam splitter. Each half goes down one arm.
        </li>
        <li>
          <strong>Bounce.</strong> In each arm the light is bounced back and forth between two mirrors about {f.bounces} times before it comes back, which makes its trip about {f.effectivePathKm.toLocaleString('en-US')} km long instead of {f.armKm} km ({f.armKm} km &times; {f.bounces}; LIGO&rsquo;s page
          gives &ldquo;about 1200 km&rdquo;).
        </li>
        <li>
          <strong>Return.</strong> The two beams come back to the corner and meet.
        </li>
        <li>
          <strong>Cancel.</strong> With both arms the same length, the beams are set up so that they cancel and no light reaches the detector: the screen stays dark.
        </li>
        <li>
          <strong>Compare.</strong> If a wave makes one arm longer and the other shorter, the beams no longer cancel. A little light reaches the detector, and the amount tells how different the arms are.
        </li>
      </ol>
      <div style={{ marginBottom: '1rem' }}>
        <InterferometerDrawing />
        <InterferometerCaption />
      </div>
      <p style={pointStyle}>
        <strong>How small a change.</strong> LIGO says a change in arm length smaller than one ten-thousandth of the width of a proton ({pow10(f.smallestDetectableMetres)} metre) can be detected (LIGO&rsquo;s 2016 press release). The change a real wave of strain {strain} makes in a {f.armKm} km arm is {f.armKm} km &times; {strain} ={' '}
        {(f.realChangeMetres * 1e18).toFixed(0)} &times; 10⁻¹⁸ metres (this page, calculated; the same figure as in Part 3). That is <strong>{Math.round(f.changeOverSmallestDetectable)} times bigger than the smallest change LIGO says it can detect</strong> ({(f.realChangeMetres * 1e18).toFixed(0)} &times; 10⁻¹⁸ &divide;
        10⁻¹⁹), and about <strong>{(f.changeOverWavelength * 1e12).toFixed(0)} trillionths of the laser&rsquo;s wavelength</strong> ({(f.realChangeMetres * 1e18).toFixed(0)} &times; 10⁻¹⁸ &divide; 1.064 &times; 10⁻⁶ &asymp; {(f.changeOverWavelength * 1e12).toFixed(1)} &times; 10⁻¹²).{' '}
        <em>Why the difference matters:</em> the page&rsquo;s model gave Arm X = 1 + strain &divide; 2 and Arm Y = 1 &minus; strain &divide; 2, so the two arms differ by exactly the strain. That difference, and not the size of either arm, is what the light compares.
      </p>
      <p style={pointStyle}>
        <strong>Two limits.</strong> The page&rsquo;s &ldquo;five swings&rdquo; and exaggerated size are made up to be visible; the real change is far smaller and the real wave lasts a fraction of a second. And LIGO&rsquo;s pages give two other figures for the smallest change (1/1,000th and 1/10,000th of a proton&rsquo;s width), so this page quotes only
        the press release.
      </p>
    </>
  )
}

export function GravitationalWaveFirstDetection() {
  const d = firstDetectionNumbers()
  return (
    <>
      <p style={pointStyle}>
        <strong>7. The first detection.</strong> At {d.utcTime} UTC on 14 September {d.detectedYear} both LIGO detectors saw the same signal (the paper&rsquo;s time; the press release rounds it to 09:51). It lasted about {d.durationSeconds} seconds. The researchers worked out that it came from two black holes
        spiralling into each other and merging.
      </p>
      <ul style={listStyle}>
        <li>
          <strong>The masses.</strong> About {d.initialMassesSolar[0]} and {d.initialMassesSolar[1]} times the mass of the Sun joined to make one black hole of about {d.finalMassSolar} solar masses. {d.initialMassesSolar[0]} + {d.initialMassesSolar[1]} = {d.initialMassesSolar[0] + d.initialMassesSolar[1]}, and{' '}
          {d.initialMassesSolar[0] + d.initialMassesSolar[1]} &minus; {d.finalMassSolar} = {d.radiatedSolarMasses}, so about <strong>{d.radiatedSolarMasses} solar masses</strong> of mass were turned into gravitational waves (the paper: {d.radiatedSolarMassesPaper.toFixed(1)} &plusmn; 0.5 solar masses of energy, with 36
          (+5/&minus;4), 29 (+4/&minus;4) and 62 (+4/&minus;4); every uncertainty is a 90 percent range).
        </li>
        <li>
          <strong>How far.</strong> The paper puts it {d.distanceMegaparsecs} million parsecs away (a parsec is 3.26 light-years), about {d.distanceBillionLightYears.toFixed(1)} billion light-years: {d.distanceMegaparsecs} million &times; 3.26 &asymp; {d.distanceBillionLightYears.toFixed(2)} billion. The paper&rsquo;s range is wide
          (+160/&minus;180 million parsecs).
        </li>
        <li>
          <strong>How sure.</strong> The researchers said a chance match like this should happen less than once in {d.falseAlarmYears.toLocaleString('en-US')} years of data, which is more than {d.sigma} standard deviations, the level scientists call a discovery. They announced it on 11 February 2016.
        </li>
      </ul>
      <p style={pointStyle}>
        <strong>Two limits.</strong> The masses, the distance and the energy are the researchers&rsquo; best estimates from a model fitted to the signal, not direct measurements, which is why each has a range. And &ldquo;less than once in {d.falseAlarmYears.toLocaleString('en-US')} years&rdquo; is for the search for merging pairs;
        the paper gives other, less strict figures for the more general search.
      </p>
    </>
  )
}

export function GravitationalWaveWhyItMattered() {
  const d = firstDetectionNumbers()
  return (
    <p style={pointStyle}>
      <strong>8. Why it mattered.</strong> Einstein predicted gravitational waves in {d.predictedYear} and, according to Rainer Weiss, wrote near the end of that paper that the waves were so small they would never matter. The signal arrived in {d.detectedYear}: <strong>{d.yearsWaited} years later</strong> (
      {d.detectedYear} &minus; {d.predictedYear}). In 2017 the Nobel Prize in Physics went to Rainer Weiss, Barry Barish and Kip Thorne for decisive contributions to the LIGO detector and the observation of gravitational waves. (These are facts from the Nobel Prize&rsquo;s press release, put in this page&rsquo;s own words; the page
      links to it and does not copy it.)
    </p>
  )
}

const AFTER_LINKS: Array<{ href: string; label: string; what: string }> = [
  {
    href: 'https://www.ligo.caltech.edu/page/what-is-interferometer',
    label: 'LIGO Lab: "What is an Interferometer?"',
    what: 'the laser, beam splitter, two arms and photodetector of point 6, with the idea that the beams cancel when the arms match. (No date on the page; read 28 November 2026.)',
  },
  {
    href: 'https://www.ligo.caltech.edu/page/ligos-ifo',
    label: 'LIGO Lab: "LIGO\'s Interferometer"',
    what: 'the 4 km arms, the bounces ("about 300 times") and the effective 1,200 km. (No date on the page; read 28 November 2026.)',
  },
  {
    href: 'https://www.ligo.caltech.edu/page/press-release-gw150914',
    label: 'LIGO Lab press release: "LIGO Opens New Window on the Universe…"',
    what: 'the announcement of 11 February 2016, with the masses, the 1.3 billion years and "smaller than one-ten-thousandth the diameter of a proton". (No date shown on the page; read 28 November 2026.)',
  },
  {
    href: 'https://www.nobelprize.org/prizes/physics/2017/press-release/',
    label: 'The Nobel Prize in Physics 2017: press release',
    what: 'who won and what for. A page to read; its text and pictures are not reused here. (3 October 2017.)',
  },
  {
    href: 'https://science.mit.edu/100-years-gravitational-waves',
    label: 'MIT: "100 Years of Gravitational Waves"',
    what: 'by Rainer Weiss: Einstein\'s 1916 prediction and why he thought the waves could never be measured. (Read 28 November 2026.)',
  },
]

export function GravitationalWaveLinks() {
  return (
    <div style={{ marginTop: '1.5rem', fontSize: '0.875rem', color: '#333' }}>
      <p style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>Want to know more?</p>
      <p style={{ marginTop: 0, fontSize: '0.75rem' }}>
        Each link opens in a new tab. They are listed here, after the tutor, because they say how a wave changes the arms. They were read through summaries on 28 November 2026, so a quotation should be checked against the live page.
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        {AFTER_LINKS.map((l) => (
          <li key={l.href} style={{ marginBottom: '0.5rem' }}>
            <ExternalLink href={l.href}>{l.label}</ExternalLink>: {l.what}
          </li>
        ))}
      </ul>
    </div>
  )
}
