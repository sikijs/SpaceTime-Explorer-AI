import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Evidence and Imagination, Experiment 3, audit (Gravity 7 pass), Stage 1: one credited picture for the introduction.
// Wording approved by the owner on 2026-12-04 ("all defaults"): docs/audit/evidence-and-imagination/03-draft-wording.md, section 1.2.
// Picture: NASA's one-year Fermi LAT all-sky gamma-ray map (nasa.gov "Fermi Telescope Caps First Year With Glimpse of Space-Time", 28 Oct 2009), credit "NASA/DOE/Fermi LAT Collaboration"
// as printed on that page. The original (7 MB) was downloaded 2026-12-04 and viewed: an oval map, a bright orange-yellow band across the middle, bright dots, a Fermi logo bottom left.
// This copy is resized to 1600 pixels wide, with no other change. The NASA page states no licence of its own; NASA's media guidelines were read second-hand (a helper agent, 2026-12-03).
// The caption does not say how long the data were taken beyond "one year" (the dates August 2008 to July 2009 are from a different caption on NASA's Imagine page, so they are not used).
// Nothing here gives an answer to either prediction, and nothing is white (CLAUDE.md §12, §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function AddingSpeedsFermiFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-adding-speeds/fermi-all-sky.jpg`}
        alt="An oval map of the whole sky on a black background. A bright orange and yellow band runs across the middle, with scattered bright dots, and a blue and purple glow elsewhere. The Fermi Gamma-ray Space Telescope logo is at the bottom left."
        width={1600}
        height={954}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The whole sky seen in gamma rays.</strong>{' '}
        <em>
          Credit: NASA/DOE/Fermi LAT Collaboration, via{' '}
          <ExternalLink href="https://www.nasa.gov/universe/fermi-telescope-caps-first-year-with-glimpse-of-space-time">NASA</ExternalLink>. NASA content, used for education under{' '}
          <ExternalLink href="https://www.nasa.gov/multimedia/guidelines/index.html">NASA&rsquo;s media guidelines</ExternalLink>, with NASA acknowledged as the source. A resized copy (1600 &times; 954 pixels), with no other change.
        </em>
        <br />A map made by NASA&rsquo;s Fermi Gamma-ray Space Telescope from one year of observations. The oval is the entire sky laid flat, like a world map. Brighter colours mean more gamma rays arrive from that direction.
        <br />
        &bull; <strong>The bright band across the middle</strong> is our own galaxy, the Milky Way, seen edge-on. <strong>The bright dots</strong> are single objects that give out a lot of gamma rays.
        <br />
        &bull; <strong>Why it is here:</strong> this page uses gamma rays in one of its two real tests (1964). This is what gamma rays look like when a telescope in space collects them. The 1964 gamma rays were made in a laboratory, not in space.
        <br />
        &bull; <strong>Not drawn here:</strong> speeds. The map says nothing about how fast a gamma ray travels.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured</em> by Fermi&rsquo;s Large Area Telescope; the colours are added to show how many gamma rays arrived. It is not a photograph of what the eye would see.
      </figcaption>
    </figure>
  )
}
