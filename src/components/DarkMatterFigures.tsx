import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 4: the photograph added in the added-detail pass (docs/audit/cosmology/04-enrichment-draft-wording.md, section 1, wording approved
// by the owner on 2026-11-30). The picture was viewed on 2026-11-30 before the caption was written.
// ESA/Hubble potw2444a, "Revisiting an old beauty": the spiral galaxy NGC 4414, which that page puts about 51 million light-years away (another ESA/Hubble
// page, opo9925a, says 60 million). Licence: Creative Commons Attribution 4.0 (esahubble.org/copyright), whose credit rule asks for the credit line
// to be shown unaltered and for any change to be noted after it. It shows no speed and no rotation, so it can sit in the introduction (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function SpiralGalaxyFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-darkmatter/ngc4414-hubble-potw2444a.jpg`}
        alt="A Hubble Space Telescope photograph of the spiral galaxy NGC 4414: a bright white-orange glow in the middle, curling arms of blue-white stars winding outward from it, reddish-brown lanes of dust threaded through the arms, and a dark sky with a few small stars around it."
        width={1280}
        height={1405}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 480px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A spiral galaxy.</strong> NGC 4414, a spiral galaxy about 51 million light-years away, photographed by the Hubble Space Telescope.
        <br />
        <em>
          Credit: ESA/Hubble &amp; NASA, O. Graur, S. W. Jha, A. Filippenko. Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Source:{' '}
          <ExternalLink href="https://esahubble.org/images/potw2444a/">esahubble.org/images/potw2444a</ExternalLink>. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>What you are looking at.</strong> A galaxy is a huge island of stars, gas and dust. In this one, a very bright white-orange glow fills the middle, and curling arms wind outward from it. The arms are speckled blue-white with stars, and threaded with
        reddish-brown lanes of dust. Our own Milky Way is also a spiral galaxy: the Sun lies on one of its arms, about 8 kpc (kiloparsecs) from the centre, where 1 kpc is 3,260 light-years (NASA).
        <br />
        <strong>What to look for.</strong>
        <br />
        &bull; <strong>Look at:</strong> the bright glow in the middle. <strong>What it means:</strong> most of the starlight we can see is packed near the centre. <strong>Why it matters:</strong> the page asks how fast stars farther out move, and this picture shows
        where the light you can see is.
        <br />
        &bull; <strong>Look at:</strong> the arms, far from the glow. <strong>What it means:</strong> there are stars all the way out, though they thin out. <strong>Why it matters:</strong> those are the stars whose orbits you will compare with the inner ones.
        <br />
        &bull; <strong>Look at:</strong> the dark sky around the galaxy. <strong>What it means:</strong> the picture shows no light there. <strong>Why it matters:</strong> &ldquo;nothing we can see&rdquo; is different from &ldquo;nothing there&rdquo;, and that
        difference is what this page is about.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph by the Hubble Space Telescope (ESA/NASA). <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. The picture shows no motion. The galaxy
        turns, but a photograph cannot show that.
      </figcaption>
    </figure>
  )
}
