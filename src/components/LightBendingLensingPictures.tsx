import type { CSSProperties, ReactNode } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Gravity and Curved Spacetime, Experiment 8: the three lensing pictures under the tutor's point 6, added in the "added detail" pass
// (docs/audit/gravity-and-curved-spacetime/08-enrichment-draft-wording.md, approved by the owner on 2026-11-27). The files and their credit
// lines are the ones the Cosmology chapter's lensing experiment already uses (ESA/Hubble images are Creative Commons Attribution 4.0,
// https://esahubble.org/copyright/; NASA images are generally not subject to copyright), shown unchanged. The captions are new, written for
// this page after each picture was viewed. None carries a guess mark (CLAUDE.md §14). They sit in the explanation, after the learner has
// guessed (§12).

const BASE = import.meta.env.BASE_URL
const imgStyle: CSSProperties = { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

function Figure({ src, alt, width, height, maxWidth, children }: { src: string; alt: string; width: number; height: number; maxWidth: number; children: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img src={src} alt={alt} width={width} height={height} style={{ ...imgStyle, width: `min(100%, ${maxWidth}px)` }} />
      <figcaption style={captionStyle}>{children}</figcaption>
    </figure>
  )
}

// Picture A: NASA's lensing diagram. Viewed: a slanted box; the distant galaxy at the upper left, Earth at the lower right, the cluster
// (small orange galaxies) in the middle; three white paths from the galaxy to Earth, the middle one straight and the other two each bending
// once near the cluster, with dashed grey arrows showing where each would have gone without the bend.
export function LensingDiagramFigure() {
  return (
    <Figure
      src={`${BASE}images/lensing/lensing-diagram-nasa-stsci.png`}
      alt="A slanted box. A distant galaxy sits at the upper left and the Earth at the lower right, with a cluster of small orange galaxies in the middle. Three white lines run from the galaxy to the Earth: one straight through the middle, and one above and one below that each bend once near the cluster. Dashed grey arrows show where the two bent lines would have gone without the bend, missing the Earth."
      width={1200}
      height={840}
      maxWidth={600}
    >
      <strong>A picture of the idea (NASA).</strong>{' '}
      <em>
        Credit: NASA, ESA, Ann Feild (STScI), Frank Summers (STScI). Source:{' '}
        <ExternalLink href="https://science.nasa.gov/asset/webb/gravitational-lensing-diagram/">NASA, &ldquo;Gravitational Lensing Diagram&rdquo;</ExternalLink>. NASA
        images are generally not subject to copyright; shown at a smaller size, with no other change. An illustration, not to scale.
      </em>
      <br />
      <strong>How to read this diagram.</strong> The distant galaxy is at the upper left. The galaxy cluster, the small orange galaxies, is in the middle, and the Earth is at the lower
      right. Three white lines are paths of light from the galaxy. The middle one goes straight to us. The other two, one on each side of the cluster, bend once near it and then reach us.
      To keep the picture simple, each bend is drawn as a single sharp turn. The dashed grey arrows show where those two paths would have gone without the bend.
      <br />
      <strong>Look at:</strong> the two bent paths and the dashed arrows beside them. <strong>What it means:</strong> without the cluster, that light would have gone straight on and
      missed the Earth. The cluster&rsquo;s gravity turns some of it toward us. <strong>Why it matters:</strong> it is the bend you measured, at the scale of a galaxy cluster, and it is why
      light from one galaxy can reach us along more than one route.
      <br />
      <strong>Look at:</strong> where the three white paths meet at the Earth. <strong>What it means:</strong> the light arrives from three different directions, so an observer on Earth
      sees the one galaxy in more than one place. <strong>Why it matters:</strong> that is why astronomers see copies, arcs and rings, as the next two pictures show.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> an illustration made by NASA. It is not a measurement, and it carries no guess mark.
    </Figure>
  )
}

// Picture B: the Cosmic Horseshoe. Viewed: a nearly complete thin blue ring around a bright orange galaxy, faint across the top, on a dark
// background with a few small galaxies. ESA/Hubble's own caption says "nearly complete", and gives no gap; the caption says only "faint".
export function CosmicHorseshoeFigure() {
  return (
    <Figure
      src={`${BASE}images/lensing/cosmic-horseshoe-esa-hubble-potw1151a-crop.jpg`}
      alt="A nearly complete thin blue ring of light around a bright orange galaxy, on a dark background with a few small distant galaxies."
      width={420}
      height={420}
      maxWidth={420}
    >
      <strong>A real Einstein ring: the &ldquo;Cosmic Horseshoe&rdquo;.</strong>{' '}
      <em>
        Credit: ESA/Hubble &amp; NASA. Source: <ExternalLink href="https://esahubble.org/images/potw1151a/">ESA/Hubble, potw1151a</ExternalLink>, licensed{' '}
        <ExternalLink href="https://esahubble.org/copyright/">CC BY 4.0</ExternalLink>. Cropped; no other change.
      </em>
      <br />
      <strong>How to read this picture.</strong> The thin blue ring is a distant galaxy whose light has been stretched into a nearly complete ring by the gravity of the massive orange
      galaxy in its middle (the orange dot). ESA/Hubble calls it one of the best examples of an Einstein ring. Here the lens is one massive galaxy and not a whole cluster, but the idea is
      the same.
      <br />
      <strong>Look at:</strong> the blue ring around the orange galaxy. <strong>What it means:</strong> the distant galaxy, the orange galaxy and we are lined up almost exactly, so light
      reached us from nearly every side of the orange galaxy at once. <strong>Why it matters:</strong> a ring is what the bend makes when the line-up is exact, the case that
      &ldquo;Rings&rdquo; describes above.
      <br />
      <strong>Look at:</strong> the faint stretch of the ring across the top. <strong>What it means:</strong> the ring is not quite complete there, so the line-up is close to exact but
      not perfect. <strong>Why it matters:</strong> the more exact the line-up, the more complete the ring, so a picture like this tells astronomers how the galaxies are placed.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> photographed by the Hubble Space Telescope. It is a real picture, not a drawing, and it carries no guess mark.
    </Figure>
  )
}

// Picture C: cluster 0024+1654. Viewed: a crowded field of yellow and orange galaxies, a larger bright group in the middle, and several thin
// blue streaks, some curved, scattered on different sides of the cluster. ESA/Hubble says they are multiple images of one background galaxy.
export function Cluster0024Figure() {
  return (
    <Figure
      src={`${BASE}images/lensing/cluster-0024-1654-esa-hubble-opo9610a.jpg`}
      alt="A cluster of yellow and orange galaxies in the middle of a dark background. Around it, on several sides, are thin blue streaks, some curved, which are repeated images of one distant galaxy."
      width={1280}
      height={1280}
      maxWidth={500}
    >
      <strong>One galaxy, several images (ESA/Hubble).</strong>{' '}
      <em>
        Credit: W.N. Colley and E. Turner (Princeton University), J.A. Tyson (Bell Labs, Lucent Technologies) and NASA / ESA. Source:{' '}
        <ExternalLink href="https://esahubble.org/images/opo9610a/">ESA/Hubble, opo9610a</ExternalLink>, licensed{' '}
        <ExternalLink href="https://esahubble.org/copyright/">CC BY 4.0</ExternalLink>. Shown at a smaller size; no other change.
      </em>
      <br />
      <strong>How to read this picture.</strong> The yellow and orange blobs are galaxies, and the big bright group in the middle is a galaxy cluster, called 0024+1654. The thin blue
      streaks, some of them curved, are on several sides of it. According to ESA/Hubble they are several images of the same, much more distant galaxy, copied by the cluster&rsquo;s gravity.
      <br />
      <strong>Look at:</strong> the blue streaks around the cluster. <strong>What it means:</strong> they are copies of one galaxy, seen along different routes round the cluster, and
      stretched as &ldquo;(c) Why the images are stretched into arcs&rdquo; explains. <strong>Why it matters:</strong> this is the &ldquo;two routes&rdquo; idea of the diagram, found in a real
      photograph.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> photographed by the Hubble Space Telescope. It is a real picture, and it carries no guess mark.
    </Figure>
  )
}
