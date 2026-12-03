import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Evidence and Imagination, Experiment 1, audit (Gravity 7 pass), Stage 1: the ESO artist's picture of a folded sheet and a shortcut.
// Wording in docs/audit/evidence-and-imagination/01-draft-wording.md, section 1 (Image 1). ESO's image page (supernova.eso.org/exhibition/images/1209b-wormhole_cc),
// credit "ESO/L. Calçada"; ESO's usage page says its images are CC BY 4.0 unless noted, and this page notes nothing different (both read 2026-12-03).
// ESO's 2000 x 2000 large JPEG scaled to 1200 x 1200, no other change. Viewed on 2026-12-03: a blue wireframe sheet folded over, a narrow neck joining the
// two layers, a long red arrow round the fold and a short red arrow up through the neck. ESO's text does not explain the arrows; the caption says what the
// picture shows. It carries no guess mark and gives no answer to either prediction (CLAUDE.md §12). Nothing here is white (CLAUDE.md §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function WormholeFoldedSheetFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-wormhole/eso-wormhole.jpg`}
        alt="A blue wireframe sheet on a dark background, folded over on itself. A narrow neck joins the upper and lower layers. A long red curved arrow follows the sheet round the fold, and a short red arrow points straight up through the neck."
        width={1200}
        height={1200}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 520px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A folded sheet and a shortcut.</strong>{' '}
        <em>
          Credit: ESO/L. Calçada (<ExternalLink href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</ExternalLink>), via{' '}
          <ExternalLink href="https://supernova.eso.org/exhibition/images/1209b-wormhole_cc">ESO</ExternalLink>. Used under{' '}
          <ExternalLink href="https://www.eso.org/public/outreach/copyright/">ESO&rsquo;s terms for images</ExternalLink>. A resized copy (1200 &times; 1200 pixels), with no other change.
        </em>
        <br />
        An artist&rsquo;s picture made by the European Southern Observatory (ESO). Imagine that space were only a flat sheet. Fold the sheet over, and a narrow neck joining the two layers would give a short way from one layer to the other.
        <br />
        &bull; <strong>The blue grid</strong> is the sheet. It stands for space itself, drawn flat so we can see it. Real space has three dimensions, not two, so this is a picture of an idea.
        <br />
        &bull; <strong>The long red arrow</strong> follows the sheet round the fold: the way round.
        <br />
        &bull; <strong>The short red arrow</strong> goes straight through the narrow neck: the way through.
        <br />
        &bull; <strong>The neck</strong> is what this page calls a throat.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Imagined:</em> it is an artist&rsquo;s illustration, not a photograph or a measurement. No wormhole has ever been seen. <em>Measured:</em> nothing. <em>Calculated here:</em> nothing. It carries no guess mark.
      </figcaption>
    </figure>
  )
}

// Part 4, after the tutor's explanation (Decision A, owner-approved 2026-12-03: field-guide placement, not the introduction, because the approved
// Decision 9 says no traveller or "portal" drawings in the pictures). Wikimedia Commons file "Wormhole travel as envisioned by Les Bossinas for NASA.jpg":
// "Digital art by Les Bossinas (Cortez III Service Corp.), 1998", public domain in the United States as a NASA work (NASA's guidelines allow educational
// use and ask that NASA be credited); read 2026-12-03. The original NASA page was not read. Viewed 2026-12-03: a ship inside a ring flying into a glowing
// tunnel, streaks of colour, a galaxy at the far end, the stamp "CD-98-76634". 1200 x 900 as published, no change.
export function WormholeArtFigure() {
  return (
    <figure style={{ margin: '1rem 0 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-wormhole/nasa-bossinas-wormhole-art.jpg`}
        alt="Digital art on a black background. A grey spaceship inside a ring flies towards a round, glowing tunnel with a small galaxy at its far end. Streaks of colour fly past it."
        width={1200}
        height={900}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 600px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A wormhole as an artist imagined it.</strong>{' '}
        <em>
          Credit: Les Bossinas (Cortez III Service Corp.), 1998, for NASA. Public domain (a NASA work), via{' '}
          <ExternalLink href="https://commons.wikimedia.org/wiki/File:Wormhole_travel_as_envisioned_by_Les_Bossinas_for_NASA.jpg">Wikimedia Commons</ExternalLink>. Used under{' '}
          <ExternalLink href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA&rsquo;s media usage guidelines</ExternalLink> (educational use, with NASA acknowledged as the source). Shown at its published size (1200 &times; 900 pixels), with no change.
        </em>
        <br />
        Digital art made for NASA in 1998. It shows a ship in a ring flying towards a glowing tunnel. It is <em>not</em> a picture of anything that has been seen, and it is <em>not</em> what this page&rsquo;s model draws.
        <br />
        &bull; <strong>Imagined:</strong> the ship, the ring, the tunnel and the galaxy at its end. Nobody knows how a ship could be built to cross a wormhole, or whether any wormhole exists.
        <br />
        &bull; <strong>Not in our model:</strong> this page&rsquo;s model has no traveller. It only asks whether a ray of light could cross, and what it would take to hold a throat open.
        <br />
        &bull; <strong>Why it is here:</strong> pictures like this are the reason many people think of a wormhole as a doorway. Compare it with the ESO picture in the introduction, which shows the idea more simply.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Imagined:</em> it is an artist&rsquo;s illustration. <em>Measured:</em> nothing. <em>Calculated here:</em> nothing. It carries no guess mark.
      </figcaption>
    </figure>
  )
}
