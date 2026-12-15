import { useState } from 'react'
import { GravitationalLensingFieldGuide } from './GravitationalLensingFieldGuide'
import {
  OBSERVED_RING_ARCSECONDS,
  OBSERVED_TOTAL_MASS_SOLAR_MASSES,
  PUBLISHED_ANDERSSON_MADEJSKI_2004,
  PUBLISHED_BROADHURST_TEXT,
  PUBLISHED_COE_2010,
  PUBLISHED_LIMOUSIN_2007,
  PUBLISHED_UMETSU_2015,
  VISIBLE_MASS_FRACTION,
  limousinComparison,
  markFourTimesGuess,
  markRingSizeGuess,
  ringComparisonExample,
  ringMassShareOfVirialMass,
  visibleShareRows,
  workedOutVisibleShare,
} from '../physics/gravitationalLensingExperiment'
import type { FourTimesGuess, RingSizeGuess } from '../physics/gravitationalLensingExperiment'
import { BulletClusterFigure } from './GravitationalLensingFigures'
import { massLabel } from './GravitationalLensingPictures'

// Cosmology, Experiment 7, Part 4: the tutor (docs/audit/cosmology/07-draft-wording.md, section 6).
// The observe and compare steps state no outcome and no verdict (CLAUDE.md §12, §13); the explanation marks each guess, and nowhere
// earlier. Every number and every "matches" comes from the physics module.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface GravitationalLensingTutorProps {
  predictedRingSize: RingSizeGuess
  predictedFourTimes: FourTimesGuess
  onExplained?: () => void
}

const ringSizeLabels: Record<RingSizeGuess, string> = {
  larger: 'a larger ring',
  same: 'a ring of the same size',
  smaller: 'a smaller ring',
}
const fourTimesLabels: Record<FourTimesGuess, string> = {
  four: 'four times as wide',
  two: 'twice as wide',
  same: 'about the same width',
}
const ringSizeMarks: Record<RingSizeGuess, string> = {
  larger: 'white arrow pointing outward from the blue ring',
  smaller: 'white arrow pointing inward from the blue ring',
  same: 'small white ring on the blue ring',
}
const fourTimesMarks: Record<FourTimesGuess, string> = {
  four: 'white ring four times the width of the blue ring',
  two: 'white ring twice the width of the blue ring',
  same: 'white ring the same width as the blue ring',
}

const paragraph = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const indented = { margin: '0 0 1rem 1.25rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const
const a = (v: number) => v.toFixed(1)

// The question for each step before the explanation. None of them states an outcome or a verdict (§12, §13).
export function tutorPrompt(step: 'observe' | 'compare' | 'conceptual', ringSize: RingSizeGuess, fourTimes: FourTimesGuess): string {
  if (step === 'observe')
    return 'Compare the rings on the picture of the sky: the dashed blue ring (the visible matter alone), the dotted green ring (the observed one) and, if you have used Part 2, your gold ring. Look at your white marks too: where did each one sit against the real rings?'
  if (step === 'compare')
    return `You guessed that more mass would give ${ringSizeLabels[ringSize]} (your ${ringSizeMarks[ringSize]}), and that four times the mass would give a ring ${fourTimesLabels[fourTimes]} (your ${fourTimesMarks[fourTimes]}). What do you notice when you compare each white mark with the real rings and the violet imagined one?`
  return 'The ring of the real cluster is much bigger than the one its visible matter would make. What might explain the difference?'
}

export function GravitationalLensingTutor({ predictedRingSize, predictedFourTimes, onExplained }: GravitationalLensingTutorProps) {
  const [tutorStep, setTutorStep] = useState<TutorStep>('observe')
  const [responseInput, setResponseInput] = useState('')

  const handleContinue = () => {
    if (responseInput.trim() === '') return
    if (tutorStep === 'observe') setTutorStep('compare')
    else if (tutorStep === 'compare') setTutorStep('conceptual')
    else if (tutorStep === 'conceptual') {
      setTutorStep('explained')
      onExplained?.()
    }
    setResponseInput('')
  }

  const isResponseEmpty = responseInput.trim() === ''

  return (
    <div style={{ marginTop: '1rem', padding: '1.5rem', border: '1px solid #d9e8f5', borderRadius: '8px', backgroundColor: '#f0f7ff' }}>
      <h2 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem', color: '#0066cc' }}>Let&rsquo;s reflect on what you observed</h2>

      {(tutorStep === 'observe' || tutorStep === 'compare' || tutorStep === 'conceptual') && (
        <div>
          <p style={{ marginBottom: '1rem', fontSize: '0.95rem', color: '#333' }}>{tutorPrompt(tutorStep, predictedRingSize, predictedFourTimes)}</p>
          <textarea
            value={responseInput}
            onChange={(e) => setResponseInput(e.target.value)}
            placeholder="Type your thoughts here..."
            style={{ width: '100%', minHeight: '100px', padding: '0.75rem', fontSize: '0.875rem', border: '1px solid #ccc', borderRadius: '4px', fontFamily: 'inherit', resize: 'vertical' }}
          />
          <button
            type="button"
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

      {tutorStep === 'explained' && <GravitationalLensingExplanation predictedRingSize={predictedRingSize} predictedFourTimes={predictedFourTimes} />}
    </div>
  )
}

// The explanation, as its own piece so that its marking can be checked for every pair of guesses.
export function GravitationalLensingExplanation({ predictedRingSize, predictedFourTimes }: { predictedRingSize: RingSizeGuess; predictedFourTimes: FourTimesGuess }) {
  const first = markRingSizeGuess(predictedRingSize)
  const second = markFourTimesGuess(predictedFourTimes)
  const e = ringComparisonExample()
  const share = workedOutVisibleShare()
  const visiblePercent = Math.round(VISIBLE_MASS_FRACTION * 100)
  const limousin = limousinComparison()
  const rows = visibleShareRows()
  const coe = PUBLISHED_COE_2010
  return (
    <div>
      <p style={paragraph}>
        <strong>1. Mass bends light, so a lined-up source becomes a ring.</strong> This is the idea from Gravity and Curved Spacetime Experiment 8: light passing a mass is bent toward it. If the distant galaxy, the cluster and Earth are lined up almost perfectly, light that passes the cluster on every side is bent toward us, and we see the galaxy smeared into a ring around the cluster.
      </p>
      <p style={paragraph}>
        <strong>2. More mass gives a larger ring.</strong> You guessed that more mass would give {ringSizeLabels[predictedRingSize]} (the {ringSizeMarks[predictedRingSize]}). The real rings show it: the cluster&rsquo;s visible matter alone makes a ring of {a(first.visibleRingArcseconds)} arcseconds (the blue ring) and the observed cluster, with more mass, makes {a(first.observedRingArcseconds)} (the green ring).{' '}
        <strong>{first.matches ? 'That is what you guessed.' : 'That is not what you guessed.'}</strong> More mass bends light more strongly, so light is pulled in from farther out and the ring is larger.
      </p>
      <p style={paragraph}>
        <strong>3. The ring grows as the square root of the mass.</strong> You guessed that four times the mass would give a ring {fourTimesLabels[predictedFourTimes]} (the {fourTimesMarks[predictedFourTimes]}). The violet imagined ring, for four times the visible mass, is {a(second.fourTimesRingArcseconds)} arcseconds against the blue ring&rsquo;s {a(second.visibleRingArcseconds)}: exactly {second.multiple.toFixed(0)} times as wide, because the square root of 4 is 2.{' '}
        <strong>{second.matches ? 'That is what you guessed.' : 'That is not what you guessed.'}</strong> Nine times the mass would make the ring three times as wide. A familiar comparison: a square garden with four times the area is only twice as wide. The ring works the same way, with the cluster&rsquo;s mass playing the part of the garden&rsquo;s area and the ring&rsquo;s width the part of the garden&rsquo;s width. So each extra bit of mass buys a smaller gain in the ring.
      </p>
      <p style={paragraph}>
        <strong>4. So the ring weighs the cluster, whatever the mass is made of.</strong> Gravity bends light the same way for any kind of mass, glowing or dark. That is why measuring the ring tells us how much mass is inside it, much as the sag of a shelf tells you the weight of what sits on it without opening the bag.
      </p>
      <p style={paragraph}>
        <strong>5. For the real cluster, most of the mass is unseen.</strong> The observed ring is {OBSERVED_RING_ARCSECONDS} arcseconds. Visible matter, about {visiblePercent} percent of the total, could make a ring of only {a(e.visibleRingArcseconds)}. The observed ring is about {e.ratio.toFixed(1)} times as wide, and since the ring grows as the square root of the mass, that needs about {e.massRatio.toFixed(1)} times the visible mass ({e.ratio.toFixed(1)} × {e.ratio.toFixed(1)} ≈ {e.massRatio.toFixed(1)}). So most of the cluster&rsquo;s mass is something we cannot see. The {visiblePercent} percent is worked out here from two papers (the universe has about {share.universalPercent.toFixed(1)} percent ordinary matter by Planck&rsquo;s numbers, and big clusters hold about 7 percent less, {share.clusterPercent.toFixed(1)}), not quoted from a page.
      </p>
      <p style={paragraph}>
        <strong>6. This is a second, independent line of evidence for dark matter.</strong> In Cosmology 4 the evidence came from the speeds of stars in a galaxy. Here it comes from the bending of light by a whole cluster, with no star&rsquo;s speed measured at all. Two different methods pointing to the same unseen mass is what makes the case strong.
      </p>
      <p style={paragraph}>
        <strong>7. Lensing says how much mass there is, and where, but not what it is made of.</strong> No source read for this page says what dark matter is made of, and nothing in this experiment tells us.
      </p>
      <p style={paragraph}>
        <strong>8. How astronomers really weigh a cluster.</strong> The ring weighs only the middle. In this page the mass inside the ring is {massLabel(OBSERVED_TOTAL_MASS_SOLAR_MASSES)} solar masses, and the ring&rsquo;s radius, {OBSERVED_RING_ARCSECONDS} arcseconds, is about {coe.einsteinRadiusKpc} kiloparsecs (kpc) from the cluster&rsquo;s centre (Coe and others 2010; 1 kpc is 3,260 light-years). Their model puts about {massLabel(coe.virialMassSolarMasses)} solar masses inside the cluster&rsquo;s whole virial radius of {coe.virialRadiusMpc.toFixed(1)} Mpc, <strong>about {Math.round(1 / ringMassShareOfVirialMass())} times as much</strong> (a different region, from a model that also uses weak lensing). ESA/Hubble puts it this way: &ldquo;Strong lensing gives a much more precise indication of the mass at the cluster&rsquo;s core whilst weak lensing provides valuable information about the mass surrounding the cluster core.&rdquo; Strong lensing is the rings, arcs and multiple images of this page. Weak lensing is the tiny stretching of the shapes of many faraway galaxies; it reaches farther out and is the method behind the large mass maps.
        <em> A map picture:</em> strong lensing is like measuring a mountain&rsquo;s peak from a helicopter close to the top, weak lensing like estimating the whole mountain&rsquo;s size from how far away its shadow falls.
      </p>
      <p style={paragraph}>
        <strong>9. How sure are the numbers?</strong> The {OBSERVED_RING_ARCSECONDS} arcseconds is not a guess: Coe and others (2010) and Umetsu and others (2015) both give <strong>{coe.einsteinRadiusArcseconds.toFixed(1)} &plusmn; {coe.uncertaintyArcseconds.toFixed(1)} arcseconds</strong> for a lensed galaxy at redshift {coe.sourceRedshift}, and Broadhurst and others (2005) give approximately {PUBLISHED_BROADHURST_TEXT.einsteinRadiusArcseconds} ({PUBLISHED_BROADHURST_TEXT.lowArcseconds} to {PUBLISHED_BROADHURST_TEXT.highArcseconds}) in their text. The Einstein radius depends on how far away the lensed galaxy is. The mass: Limousin and others (2007) give <strong>{(PUBLISHED_LIMOUSIN_2007.massSolarMasses / 1e14).toFixed(2)} &plusmn; {(PUBLISHED_LIMOUSIN_2007.uncertaintySolarMasses / 1e14).toFixed(2)} &times; 10¹⁴</strong> solar masses inside {PUBLISHED_LIMOUSIN_2007.radiusArcseconds} arcseconds, against this page&rsquo;s {massLabel(limousin.pageMassSolarMasses)} inside {OBSERVED_RING_ARCSECONDS}. Because the mass inside a ring grows as the ring&rsquo;s radius squared, the {(PUBLISHED_LIMOUSIN_2007.massSolarMasses / 1e14).toFixed(2)} at {PUBLISHED_LIMOUSIN_2007.radiusArcseconds} would be about {(limousin.scaledMassSolarMasses / 1e14).toFixed(2)} &times; 10¹⁴ at {OBSERVED_RING_ARCSECONDS} (calculated here). Close, with different assumptions behind each. The visible share is the least certain: this page uses {visiblePercent} percent; for Abell 1689 the X-ray gas alone is <strong>{(PUBLISHED_ANDERSSON_MADEJSKI_2004.gasFraction * 100).toFixed(1)} &plusmn; {(PUBLISHED_ANDERSSON_MADEJSKI_2004.uncertainty * 100).toFixed(1)} percent</strong> (Andersson and Madejski 2004) or about <strong>{Math.round(PUBLISHED_UMETSU_2015.gasFraction * 100)} percent</strong> inside {PUBLISHED_UMETSU_2015.radiusMpc} Mpc (Umetsu and others 2015), and stars add some more (no number was read for this cluster).
      </p>
      <p style={indented}>
        <em>What it would change</em> (calculated here, with the ring formula): a visible share of {rows.map((r) => `${(r.share * 100).toFixed(r.share === 0.072 ? 1 : 0)}`).join(', ')} percent gives a visible-only ring of {rows.map((r) => r.visibleOnlyRingArcseconds.toFixed(1)).join(', ')} arcseconds, so the real ring ({OBSERVED_RING_ARCSECONDS}) is {rows.map((r) => r.ringRatio.toFixed(1)).join(', ')} times as wide and the cluster needs {rows.map((r) => Math.round(r.massRatio * 10) / 10).map((m) => (Number.isInteger(m) ? String(m) : m.toFixed(1))).join(', ')} times the visible mass. <strong>The conclusion that most of the mass is unseen does not depend on which share is right.</strong>
      </p>
      <p style={paragraph}>
        <strong>10. The Bullet Cluster.</strong> Clowe and others (2006) used lensing maps of two clusters that collided: the hot gas, &ldquo;the dominant baryonic mass component&rdquo;, was slowed by the collision, but the lensing mass was not: it &ldquo;approximately traces the distribution of galaxies&rdquo;. An &ldquo;8-sigma significance spatial offset&rdquo; between the centre of the total mass and the centre of the ordinary matter &ldquo;cannot be explained with an alteration of the gravitational force law, and thus proves that the majority of the matter in the system is unseen&rdquo; (the abstract). Whether gravity might change instead is the question of Cosmic Horizons 7.
      </p>
      <BulletClusterFigure />
      <p style={paragraph}>
        <strong>11. How lensing was found.</strong> Einstein worked out the idea in 1936 and at first declined to publish it, because the effect &ldquo;was unobservable&rdquo;. Fritz Zwicky then asked whether other galaxies could act as lenses. The first real gravitational lens was found in 1979, when Walsh, Carswell and Weymann showed that the double quasar Q0957+561 is two images of one quasar (Albert Einstein Institute).
      </p>
      <p style={paragraph}>
        <strong>12. Where to go next.</strong> Cosmology 4 weighed a galaxy from the speeds of its stars; this page weighed a cluster from its light, with no star speeds. Cosmic Horizons 6 asks what a search that finds nothing teaches about what dark matter is made of. Cosmic Horizons 7 asks whether gravity itself might change instead. Cosmic Horizons 3 uses the weak lensing of point 8 to ask how lumpy the universe is. Cosmology 9 asks how galaxies and clusters grew.
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }}>
        <strong>13. Not covered here:</strong> what dark matter is made of, arcs and multiple images beyond the one ring, lensing by single stars, the time delays between images, and how the mass maps are built. Remember too that this experiment used a perfectly round cluster with a perfect line-up, fixed rounded distances, and given reference values for the observed ring and the visible share.
      </p>
      <GravitationalLensingFieldGuide />
    </div>
  )
}
