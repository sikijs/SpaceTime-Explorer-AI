import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Gravitational Waves, Experiment 7: the photograph added in the added-detail pass (docs/audit/gravitational-waves/07-enrichment-draft-wording.md,
// section 1, wording approved by the owner on 2026-11-30). ESA/Hubble's heic1717c, "NGC 4993 seen with Hubble", licence Creative Commons
// Attribution 4.0 (esahubble.org/copyright, read 2026-11-30), credit "NASA and ESA" as the page gives it. Viewed on 2026-11-30 before the caption was
// written: a bright, soft-edged galaxy with a dark dust lane beside its core, on a dark field of stars. ESA/Hubble's caption says the collision's flash is
// "to the upper left of the galactic centre"; it could not be picked out by eye, so no arrow is drawn. Shown scaled to 936 x 1000, no other change.
// It shows nothing about near or far, or about whether distance can be found (CLAUDE.md §12). Nothing here is white (CLAUDE.md §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function HostGalaxyFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/gw-sirens/ngc4993-heic1717c.jpg`}
        alt="A Hubble Space Telescope photograph of a galaxy on a dark background. A bright, glowing ball sits at the centre with a dark thread of dust beside it, and its soft glow fades outwards into the dark. Small stars and far smaller galaxies are scattered across the field."
        width={936}
        height={1000}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 420px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>NGC 4993, the galaxy where GW170817 happened.</strong>{' '}
        <em>
          Credit: NASA and ESA (ESA/Hubble, image heic1717c). Source: <ExternalLink href="https://esahubble.org/images/heic1717c/">ESA/Hubble, &ldquo;NGC 4993 seen with Hubble&rdquo;</ExternalLink>. Licence:{' '}
          <ExternalLink href="https://esahubble.org/copyright/">Creative Commons Attribution 4.0</ExternalLink>. Shown at a smaller size, with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> This is a photograph taken by the Hubble Space Telescope of NGC 4993, the galaxy in which the two neutron stars of GW170817 collided. ESA/Hubble says it is about 130 million
        light-years from Earth, which is about 40 Mpc (the unit explained above).
        <br />
        &bull; <strong>The bright, glowing ball in the middle</strong> is the galaxy&rsquo;s core; its soft glow fades into the dark. <strong>The dark thread beside the core</strong> is a lane of dust. <strong>The small dots and the few
        spiky-looking points around it</strong> are stars of our own galaxy and far more distant galaxies.
        <br />
        &bull; ESA/Hubble&rsquo;s caption says the flash of the collision is visible &ldquo;to the upper left of the galactic centre&rdquo; as a faint spot. This copy has no arrow, and it is hard to pick out by eye.
        <br />
        <strong>Look at:</strong> the galaxy&rsquo;s bright core. <strong>What it means:</strong> the collision took place inside this galaxy, so this galaxy is the wave&rsquo;s home. <strong>Why it matters:</strong> a galaxy has
        its own speed of moving away from us, and that speed is half of what is needed later on this page.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a photograph by the Hubble Space Telescope, credited to NASA and ESA. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. It
        carries no guess mark.
      </figcaption>
    </figure>
  )
}
