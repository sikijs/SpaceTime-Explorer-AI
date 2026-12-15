import { useState } from 'react'
import { HubblesLawFieldGuide } from './HubblesLawFieldGuide'
import type { ReactNode } from 'react'
import { HUBBLE_1929, REAL_CLUSTER_VELOCITIES, hubble1929Facts, realClusterFacts, redshiftGuessMatches, speedGuessMatches } from '../physics/hubblesLawExperiment'
import type { HubblePair, RedshiftGuess, SpeedGuess } from '../physics/hubblesLawExperiment'
import { fmtNumber } from './HubblesLawPictures'

// Cosmology, Experiment 1, Part 4: the tutor (docs/audit/cosmology/01-draft-wording.md, section 7, approved by the owner on 2026-11-14).
// The observe and compare steps state no outcome and no verdict (CLAUDE.md §12, §13); the explanation marks each guess, and nowhere
// earlier. Every number and every "matches" comes from the physics module.

type TutorStep = 'observe' | 'compare' | 'conceptual' | 'explained'

interface HubblesLawTutorProps {
  speedGuess: SpeedGuess
  redshiftGuess: RedshiftGuess
  // Part 1's pair: the one the white marks are drawn against.
  pair: HubblePair
  onExplained?: () => void
  // For render tests only: start at a later step (the page never passes it).
  startAt?: TutorStep
}

const speedLabels: Record<SpeedGuess, string> = { twice: 'twice as fast', same: 'the same speed', half: 'half as fast' }
const redshiftLabels: Record<RedshiftGuess, string> = {
  nearer: 'the nearer galaxy (B) would look redder',
  farther: 'the farther galaxy (A) would look redder',
  same: 'there would be no difference in how red they look',
}
const redshiftShort: Record<RedshiftGuess, string> = { nearer: 'the nearer galaxy', farther: 'the farther galaxy', same: 'no difference' }

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const paragraph = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' } as const

export function HubblesLawTutor({ speedGuess, redshiftGuess, pair, onExplained, startAt = 'observe' }: HubblesLawTutorProps) {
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
  const h = hubble1929Facts()
  const r = realClusterFacts()
  const speedMatches = speedGuessMatches(speedGuess, pair)
  const redshiftMatches = redshiftGuessMatches(redshiftGuess, pair)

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
              'Look at the two speed bars and the two rings round Earth. What do you notice about how they differ between Galaxy B and Galaxy A?'}
            {tutorStep === 'compare' &&
              `You guessed that Galaxy A's speed would be ${speedLabels[speedGuess]} compared with Galaxy B's, and that ${redshiftLabels[redshiftGuess]}. Look at your white dashed bar and your white ring or bracket beside the real bars and rings. What do you notice?`}
            {tutorStep === 'conceptual' &&
              'If, in every direction we look, distant galaxies’ light is stretched toward red, and the farther ones are stretched more, what might that suggest about the universe as a whole?'}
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
            <strong>1. Hubble&rsquo;s Law:</strong> a galaxy&rsquo;s speed away from us, and its redshift, are in proportion to its distance. Here, Galaxy B at {pair.near.distanceMpc} Mpc moves at {fmtNumber(pair.near.recessionSpeedKmPerS)} km/s and Galaxy A at{' '}
            {pair.far.distanceMpc} Mpc at {fmtNumber(pair.far.recessionSpeedKmPerS)} km/s: twice the distance, twice the speed.
          </p>
          <p style={paragraph}>
            <strong>Your first guess</strong> was that Galaxy A would move {speedLabels[speedGuess]}. {speedMatches ? 'That matches the real bars.' : 'That does not match the real bars.'}
          </p>
          <p style={paragraph}>
            The farther galaxy&rsquo;s light is also more stretched: z = {pair.far.redshift.toFixed(5)} for Galaxy A against {pair.near.redshift.toFixed(5)} for Galaxy B. <strong>Your second guess</strong> was {redshiftShort[redshiftGuess]}.{' '}
            {redshiftMatches ? 'That matches the real rings.' : 'That does not match the real rings.'}
          </p>
          <p style={paragraph}>
            <strong>2. The cause is space itself stretching</strong> while the light travels, stretching its wavelength along with it. Imagine raisins in rising dough. A raisin 2 cm from you ends up 1 cm farther away, and one 4 cm away ends up 2 cm farther, though no
            raisin walks. Light crossing stretching space is stretched along with it, and the longer the trip, the more. This is different from a galaxy moving through space the way Gravitational Waves Experiment 5&rsquo;s source did (that motion-caused stretching is called
            the <strong>Doppler effect</strong>). They are genuinely different mechanisms, even though they can look similar in the numbers for nearby galaxies. NASA&rsquo;s page says: &ldquo;As space expands, galaxies move farther away from each other, and their light elongates while becoming a redder color.&rdquo; The rubber band and the dough are this page&rsquo;s own comparisons.
          </p>
          <p style={paragraph}>
            <strong>3. This is why the Hubble constant is worth measuring</strong> &mdash; first named in Gravitational Waves Experiment 7. It tells how fast space is stretching.
          </p>
          <p style={paragraph}>
            <strong>4. The real Hubble constant&rsquo;s precise value is still actively debated</strong> by astronomers. Two methods give about 73 and about 67 km/s per Mpc (see the check-up in Part 3), a disagreement known as the &ldquo;Hubble tension.&rdquo; The chapter &ldquo;Cosmic Horizons 1&rdquo; is about that disagreement.
          </p>
          <p style={paragraph}>
            <strong>5. This experiment&rsquo;s formula is only accurate for relatively nearby galaxies.</strong> At very large distances, the real relationship between distance and redshift is more complicated &mdash; a later topic.
          </p>
          <p style={paragraph}>
            <strong>6. Hubble&rsquo;s own data.</strong> In 1929 Hubble had speeds for {HUBBLE_1929.velocityObjects} of what his paper calls &ldquo;extra-galactic nebulae&rdquo; (we now call them galaxies) but could estimate distances for only{' '}
            {HUBBLE_1929.distanceObjects}. Those distances ran from {HUBBLE_1929.minDistanceMpc} to {HUBBLE_1929.maxDistanceMpc.toFixed(1)} million parsecs, that is, up to {HUBBLE_1929.maxDistanceMpc} Mpc, worked out from stars such as Cepheid
            variables, novae and blue stars; the speeds ran from &minus;{Math.abs(HUBBLE_1929.minVelocityKmPerS)} km/s (a few of the nearest were moving <em>toward</em> us) to +{HUBBLE_1929.maxVelocityKmPerS.toLocaleString('en-US')} km/s. He fitted
            a straight line two ways and got {HUBBLE_1929.kObjects.value} and {HUBBLE_1929.kGroups.value} km/s per million parsecs, and suggested the round figure {HUBBLE_1929.kRecommended}. Beside this page&rsquo;s 70, that is {h.kRatio.toFixed(1)} times
            bigger. His four farthest galaxies were in the Virgo Cluster, which he put at {HUBBLE_1929.virgoDistanceMpc} Mpc; this page uses {pair.near.distanceMpc} Mpc, about {Math.round(h.virgoRatio)} times farther. A distance
            that is {Math.round(h.virgoRatio)} times too small makes &ldquo;speed &divide; distance&rdquo; about {Math.round(h.virgoRatio)} times too big, which is the size of the gap. (The paper does not say why its distances were small; later work found larger ones.) Hubble himself called his
            data &ldquo;scanty material, so poorly distributed&rdquo;, and wrote that the results were &ldquo;fairly definite&rdquo; all the same.
          </p>
          <p style={paragraph}>
            <strong>7. Real clusters, beside the page&rsquo;s numbers.</strong> On this page, Coma at {REAL_CLUSTER_VELOCITIES.coma.distanceMpc} Mpc is calculated to recede at {r.comaCalculatedKmPerS.toLocaleString('en-US')} km/s; the NASA/IPAC database
            lists {REAL_CLUSTER_VELOCITIES.coma.nedKmPerS.toLocaleString('en-US')} km/s for the cluster, {(r.comaDifferenceShare * 100).toFixed(1)}% more. Virgo at 16.5 Mpc is calculated at {Math.round(r.virgoCalculatedKmPerS).toLocaleString('en-US')} km/s;
            the same database lists {REAL_CLUSTER_VELOCITIES.virgo.nedKmPerS.toLocaleString('en-US')} km/s and an astronomer&rsquo;s essay gives about {REAL_CLUSTER_VELOCITIES.virgo.essayKmPerS.toLocaleString('en-US')} km/s and a distance of about{' '}
            {REAL_CLUSTER_VELOCITIES.virgo.essayDistanceMpc} Mpc, within a range of {REAL_CLUSTER_VELOCITIES.virgo.essayDistanceRangeMpc[0]} to {REAL_CLUSTER_VELOCITIES.virgo.essayDistanceRangeMpc[1]}; at {REAL_CLUSTER_VELOCITIES.virgo.essayDistanceMpc} Mpc
            this page&rsquo;s rule gives {r.virgoCalculatedAtEssayDistanceKmPerS.toLocaleString('en-US')} km/s. A nearby cluster&rsquo;s galaxies also have motions of their own, on top of the stretching of space (Hubble noted the Virgo ones
            &ldquo;sharing the peculiar motion of the cluster&rdquo;), so a single galaxy can be off the line. These database figures are single numbers, not a test of the rule.
          </p>
          <p style={{ ...paragraph, marginBottom: 0 }}>
            <strong>To read more.</strong> <ExternalLink href="https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-cosmological-redshift/">NASA: Hubble Cosmological Redshift</ExternalLink> (how expanding space stretches the
            light of distant galaxies into redder colours, and how Edwin Hubble used it; read in full, page last updated 17 September 2024); <ExternalLink href="https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/">NASA:
            The Hubble Constant and the Hubble Tension</ExternalLink> (what the Hubble constant is, how it was measured with the Hubble Space Telescope and why two ways of measuring it disagree; page last updated 4 August 2025);{' '}
            <ExternalLink href="https://science.nasa.gov/solar-system/cosmic-distances/">NASA Science: &ldquo;Cosmic Distances&rdquo;</ExternalLink> (a parsec is 3.26 light-years and a megaparsec is a million parsecs; plain);{' '}
            <ExternalLink href="https://esahubble.org/images/opo1812a/">ESA/Hubble: &ldquo;Three steps to the Hubble constant&rdquo;</ExternalLink> (the distance ladder as a picture, from nearby stars to far supernovae; plain);{' '}
            <ExternalLink href="https://science.nasa.gov/centers-and-facilities/goddard/hubble-reaches-new-milestone-in-mystery-of-universes-expansion-rate/">NASA: &ldquo;Hubble Reaches New Milestone in Mystery of Universe&rsquo;s Expansion Rate&rdquo;</ExternalLink> (how
            Hubble Space Telescope teams brought the measurement to about 10% accuracy; plain); <ExternalLink href="https://esahubble.org/images/heic0813a/">ESA/Hubble: &ldquo;The Coma Galaxy Cluster as seen by Hubble&rdquo;</ExternalLink> (the photograph, with
            its credit and licence); NASA/IPAC NED object pages for the <ExternalLink href="https://ned.ipac.caltech.edu/cgi-bin/objsearch?objname=Virgo+Cluster&extend=no&of=ascii_bar">Virgo Cluster</ExternalLink> and{' '}
            <ExternalLink href="https://ned.ipac.caltech.edu/cgi-bin/objsearch?objname=Abell+1656&extend=no&of=ascii_bar">Abell 1656 (the Coma Cluster)</ExternalLink> (the database values in point 7; tables, not plain). Checked on 30 November 2026.
            No plain page from NASA, ESA or ESO says that galaxies are not moving through space (NASA&rsquo;s says that space expanding stretches the light), so this page keeps its own comparisons. No plain official page gives the Virgo or Coma
            redshifts in words; the database values are tables.
          </p>
          <HubblesLawFieldGuide />
        </div>
      )}
    </div>
  )
}
