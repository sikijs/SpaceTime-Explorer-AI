import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 6: the picture added to the introduction in the re-audit (docs/audit/cosmic-horizons/06-reaudit-draft-wording.md, section B;
// the owner's "all defaults" on 2026-12-09). It is the Hubble photograph of NGC 4414 that Cosmology 4 uses (ESA/Hubble potw2444a, Creative Commons
// Attribution 4.0, esahubble.org/copyright, whose credit rule asks for the credit line to be shown unaltered and any change to be noted). The caption is
// new: Cosmology 4's caption is written for its own question (how fast stars move), so it is not reused. The picture was viewed on 2026-11-30 and
// the caption written on 2026-12-09. It shows no counts, limits or significance, so it can sit in the introduction (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function GalaxyWithUnseenMatterFigure() {
  return (
    <figure style={{ margin: '0.75rem 0 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-darkmatter/ngc4414-hubble-potw2444a.jpg`}
        alt="A Hubble Space Telescope photograph of the spiral galaxy NGC 4414: a bright white-orange glow in the middle, curling arms of blue-white stars winding outward from it, reddish-brown lanes of dust threaded through the arms, and a dark sky around it."
        width={1280}
        height={1405}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 420px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A galaxy, as the Hubble Space Telescope sees it.</strong> The spiral galaxy NGC 4414, about 51 million light-years away.
        <br />
        <em>
          Credit: ESA/Hubble &amp; NASA, O. Graur, S. W. Jha, A. Filippenko. Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Source:{' '}
          <ExternalLink href="https://esahubble.org/images/potw2444a/">esahubble.org/images/potw2444a</ExternalLink>. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>How to read this picture.</strong> A photograph of one spiral galaxy: a huge island of stars, gas and dust.
        <br />
        &bull; <strong>The bright white-orange glow in the middle</strong> and <strong>the curling arms</strong> speckled with blue-white stars are the light we can see.
        <br />
        &bull; <strong>The reddish-brown lanes</strong> are dust threaded through the arms.
        <br />
        &bull; <strong>The dark sky around the galaxy</strong> shows no light.
        <br />
        <strong>Look at</strong> the dark sky around the galaxy. <strong>What it means:</strong> a photograph shows only what gives out or reflects light, and dark matter does neither, so it would not show here even if it is there. <strong>Why it matters:</strong> &ldquo;nothing we
        can see&rdquo; is not the same as &ldquo;nothing there&rdquo;, and that is why this experiment has to wait for a particle to bump an atom instead of looking.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph by the Hubble Space Telescope (ESA/NASA). <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. The picture shows no dark matter.
      </figcaption>
    </figure>
  )
}
