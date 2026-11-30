import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 2: the map added in the added-detail pass (docs/audit/cosmology/02-enrichment-draft-wording.md, section 1, wording
// approved by the owner on 2026-11-30). ESA's "Planck CMB" (esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB), credit "ESA and the Planck
// Collaboration"; ESA's terms allow educational use with the (c)ESA credit (and the page also offers CC BY-SA 3.0 IGO); ESA's own 1920 x 960 image
// scaled to 1400 x 700, no other change. Viewed on 2026-11-30 before the caption was written: an oval whole-sky map speckled with blue and orange
// patches, no labels, no scale, no colour key. The caption therefore does not say which colour is warmer. It prints no age of the universe and shows
// nothing about this page's answers (CLAUDE.md §12). Nothing here is white (CLAUDE.md §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function BigBangGlowFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-bigbang/planck-cmb.jpg`}
        alt="An oval map of the whole sky, filled with small blue and orange patches that give it a speckled look, on a pale background. There are no labels, stars or galaxies."
        width={1400}
        height={700}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 700px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The glow, as Planck saw it.</strong>{' '}
        <em>
          Credit: ESA and the Planck Collaboration (&copy;ESA). Source: <ExternalLink href="https://www.esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB">ESA, &ldquo;Planck CMB&rdquo;</ExternalLink>. Used under{' '}
          <ExternalLink href="https://www.esa.int/terms-and-conditions/terms-and-conditions-for-images-and-videos">ESA&rsquo;s terms for images and videos</ExternalLink> (educational use, with this credit), which also offer it
          under CC BY-SA 3.0 IGO. A smaller copy (1400 &times; 700 pixels), with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> This is the &ldquo;glow&rdquo; from step 1 of the puzzle above, drawn as a map by the Planck satellite. ESA&rsquo;s caption says it is &ldquo;a snapshot of the oldest light in our Universe,
        imprinted on the sky when the Universe was just 380 000 years old.&rdquo; The whole sky is on one oval, the way a world map flattens the round Earth onto a rectangle.
        <br />
        &bull; <strong>Each blue or orange patch</strong> is a spot on the sky where the glow is very slightly cooler or warmer than average. The picture has no colour key, so read the colours as &ldquo;a little different&rdquo;, not as exact
        temperatures. ESA says the differences are about 1 part in 100,000.
        <br />
        &bull; <strong>There are no galaxies, stars or labels:</strong> the glow comes from far behind all of them.
        <br />
        <strong>Look at:</strong> the speckle of blue and orange patches. <strong>What it means:</strong> the glow is not perfectly the same everywhere, but nearly. ESA says Planck measures differences of &ldquo;a few millionths of a degree&rdquo;.{' '}
        <strong>Why it matters:</strong> this is the evenness the puzzle above is about, and the unevenness is real, so any explanation has to allow for both.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a map from ESA&rsquo;s Planck satellite, credited above. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. It carries no guess mark.
      </figcaption>
    </figure>
  )
}
