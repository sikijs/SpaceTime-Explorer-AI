import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Evidence and Imagination, Experiment 2, audit (Gravity 7 pass), Stage 1: two credited pictures for the introduction.
// Wording approved by the owner on 2026-12-03 ("all defaults"): docs/audit/evidence-and-imagination/02-draft-wording.md, section 1.
// Picture 1: NASA SVS "Global Navigation Satellite System (GNSS) Fleet" (svs.gsfc.nasa.gov/5627), the USA (GPS) still, 1920 x 1080 preview as published, no change.
// NASA's media guidelines allow educational use and ask that NASA be acknowledged (read by a helper agent 2026-12-03; not re-read here). Viewed 2026-12-03: a small
// Earth inside many teal orbit rings; no satellite body and no clock is drawn, and the caption says so.
// Picture 2: the ESO folded sheet, the same file as Evidence 1 (CC BY 4.0, ESO/L. Calçada, read for Evidence 1 on 2026-12-03; not re-fetched here).
// Neither caption gives an answer to either prediction, and nothing is white (CLAUDE.md §12, §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function TimeTravelGpsFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-time-travel/nasa-gps-orbits.jpg`}
        alt="A small Earth in the middle of a black star field, surrounded by many thin teal rings that cross one another. Each ring is the orbit of one GPS satellite. No satellites or clocks are drawn."
        width={1920}
        height={1080}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The orbits of the GPS satellites.</strong>{' '}
        <em>
          Credit: Visualization by Kel Elkins (Science and Technology Corporation), NASA&rsquo;s Scientific Visualization Studio, via{' '}
          <ExternalLink href="https://svs.gsfc.nasa.gov/5627">NASA SVS</ExternalLink>. NASA content, used for education under{' '}
          <ExternalLink href="https://www.nasa.gov/nasa-brand-center/images-and-media/">NASA&rsquo;s media guidelines</ExternalLink>, with NASA acknowledged as the source. A copy at the size NASA published (1920 &times; 1080 pixels), with no other change.
        </em>
        <br />A computer drawing made by NASA&rsquo;s Scientific Visualization Studio. The small ball in the middle is the Earth. Each thin teal ring is the path of one GPS navigation satellite going round it (NASA’s own caption calls the colour of the US satellites cyan).
        <br />
        &bull; <strong>The rings</strong> are orbits, drawn to show where the satellites go. <strong>The satellites themselves and the clocks inside them are not drawn.</strong>
        <br />
        &bull; <strong>Why it is here:</strong> NASA&rsquo;s Space Place page says clocks on satellites and aircraft run at a different speed from clocks on the ground, and that GPS has to allow for this. These rings are the paths of such clocks.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Calculated</em> by NASA from the satellites&rsquo; orbits, as a visualization. It is not a photograph. The clock difference itself is <em>not</em> in the picture; this page&rsquo;s source for it is NASA Space Place.
      </figcaption>
    </figure>
  )
}

export function TimeTravelFoldedSheetFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-wormhole/eso-wormhole.jpg`}
        alt="A blue wireframe sheet on a dark background, folded over on itself. A narrow neck joins the upper and lower layers. A long red curved arrow follows the sheet round the fold, and a short red arrow goes straight up through the neck."
        width={1200}
        height={1200}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 520px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A folded sheet and a shortcut (from Experiment 1).</strong>{' '}
        <em>
          Credit: ESO/L. Calçada (<ExternalLink href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</ExternalLink>), via{' '}
          <ExternalLink href="https://supernova.eso.org/exhibition/images/1209b-wormhole_cc">ESO</ExternalLink>. Used under{' '}
          <ExternalLink href="https://www.eso.org/public/outreach/copyright/">ESO&rsquo;s terms for images</ExternalLink>. A resized copy (1200 &times; 1200 pixels), with no other change.
        </em>
        <br />
        An artist&rsquo;s picture made by the European Southern Observatory (ESO). Imagine that space were only a flat sheet. Fold it over, and a narrow neck joining the two layers would be a short way from one layer to the other.
        <br />
        &bull; <strong>The narrow neck</strong> stands for the wormhole&rsquo;s tunnel. <strong>Its two ends</strong>, one on the upper layer and one on the lower, stand for the two mouths this page calls A and B.
        <br />
        &bull; <strong>The blue grid</strong> is space, drawn flat. Real space has three dimensions, so this is a picture of an idea.
        <br />
        &bull; <strong>Not drawn here:</strong> time. This picture shows only the shortcut through space. How a clock difference between the mouths turns it into a path in time is what Pictures 1 to 3 draw.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Imagined:</em> an artist&rsquo;s illustration, not a photograph or a measurement. No wormhole has ever been seen.
      </figcaption>
    </figure>
  )
}
