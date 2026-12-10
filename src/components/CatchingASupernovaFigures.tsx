import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 13, re-audit (2026-12-10): the introduction's picture. Draft wording: docs/audit/cosmic-horizons/13-reaudit-draft-wording.md, section 4
// (owner's "all defaults": the full acknowledgement list as the credit, and the two risky caption lines dropped). The caption describes what is visible in the file as
// saved (opened and looked at, 2026-12-10) and ESA/Hubble's own description. Credit and terms as read on ESA/Hubble's pages (2026-12-10): released under Creative Commons
// Attribution 4.0 International, with the credit clear and unaltered. The Hubble data is overlaid on ground-based images from the Canada-France-Hawaii Telescope and NOAO,
// whose own terms were not read; the acknowledgements ESA/Hubble gives are therefore reproduced in full. The caption does not give the galaxy's distance or the light's
// travel time: they would answer Prediction 2 (§12).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }

export function PinwheelGalaxyFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmic-horizons-13/pinwheel-galaxy-m101-hubble-heic0602a.jpg`}
        alt="A large spiral galaxy seen face-on against black space. A bright, cream-coloured core at the centre, with spiral arms winding outward. The arms are dotted with blue-white knots and crossed by thin dark brown threads of dust. Small orange and white dots are scattered round the galaxy."
        width={1280}
        height={1001}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Pinwheel Galaxy, the home of the supernova.</strong> A Hubble portrait of the galaxy, released in 2006. It does <strong>not</strong> show SN 2023ixf, which exploded in 2023.
        <br />
        <em>
          Credit: Image: European Space Agency &amp; NASA, from ESA/Hubble (<ExternalLink href="https://esahubble.org/images/heic0602a/">esahubble.org</ExternalLink>), 28 February 2006, shown unaltered. Project
          investigators for the original Hubble data: K. D. Kuntz (GSFC), F. Bresolin (University of Hawaii), J. Trauger (JPL), J. Mould (NOAO) and Y.-H. Chu (University of Illinois, Urbana). Image processing: Davide De Martin
          (ESA/Hubble). CFHT image: Canada-France-Hawaii Telescope / J.-C. Cuillandre / Coelum. NOAO image: George Jacoby, Bruce Bohannan, Mark Hanna / NOAO / AURA / NSF. ESA/Hubble releases its images under a Creative
          Commons Attribution 4.0 licence (<ExternalLink href="https://esahubble.org/copyright/">esahubble.org/copyright</ExternalLink>).
        </em>
        <br />
        <strong>How to read this picture.</strong>
        <br />
        &bull; <strong>The bright, cream-coloured heart</strong> at the centre is the galaxy’s core.
        <br />
        &bull; <strong>The spiral arms</strong> wind outward from it. ESA/Hubble calls this a “grand design” spiral, the kind with clear, sweeping arms, and one of the best-known examples.
        <br />
        &bull; <strong>The blue-white knots along the arms</strong> are regions where many stars are being born, which ESA/Hubble calls the galaxy’s “supergiant star-forming regions”.
        <br />
        &bull; <strong>The dark brown threads</strong> between the arms are lanes of dust that block the light behind them.
        <br />
        <strong>What to look for</strong>
        <br />
        &bull; <strong>Look at</strong> the blue-white knots along the spiral arms. <strong>What it means:</strong> the galaxy is still making stars. <strong>Why it matters:</strong> the star that exploded was one of the heaviest kind, which live short lives, so supernovas
        happen in galaxies that keep making new stars, as this one does. (NASA’s page says stars of about eight to twenty times the Sun’s mass end by exploding; the link to the star-forming knots is our own.)
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real Hubble image from 2006 (blue, green and infrared filters), combined with ground-based images, with colours chosen for display. <em>Calculated here:</em> nothing.
        <em>Imagined:</em> nothing. It shows no supernova, because it was taken years before.
      </figcaption>
    </figure>
  )
}
