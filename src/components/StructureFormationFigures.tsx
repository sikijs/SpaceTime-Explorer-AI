import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 9: the picture added in the added-detail pass (docs/audit/cosmology/09-enrichment-draft-wording.md, section 1, wording
// approved by the owner on 2026-11-30, all defaults). The picture was viewed on 2026-11-30 before the caption was written: two square false-colour
// maps side by side on black, the left in red and labelled "Visible (Baryonic) Matter", the right in blue and labelled "Dark Matter", bright knots joined
// by fainter ribbons, the two patterns lining up. It prints no growth number and no "dark matter first" statement, but it is shown only in the tutor's
// explanation, after guess 2 has been marked (CLAUDE.md §12). ESA/Hubble images are Creative Commons Attribution 4.0 (esahubble.org/copyright):
// "provided they are clearly and visibly credited ... with the wording unaltered"; the credit is shown unaltered.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function MatterMapsFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-structure/heic0701c-cosmos-matter-maps.jpg`}
        alt="Two square maps of the same patch of sky on a black background. The left map is in red and labelled Visible (Baryonic) Matter: bright white and orange knots joined by fainter red ribbons. The right map is in blue and labelled Dark Matter: bright cyan knots joined by fainter blue threads. The bright knots and ribbons of the two maps lie in much the same places."
        width={1280}
        height={646}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A map of where the matter is.</strong> Both squares show the same patch of sky, about nine times the width of the full Moon, mapped by Hubble&rsquo;s COSMOS survey. The left square shows normal matter (red). The right square shows dark matter (blue). Dark matter gives off no light, so astronomers found it by measuring how its gravity slightly distorts the shapes of about half a million distant galaxies behind it.
        <br />
        <em>
          Credit: NASA, ESA and R. Massey (California Institute of Technology). Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Source:{' '}
          <ExternalLink href="https://esahubble.org/images/heic0701c/">esahubble.org/images/heic0701c</ExternalLink>. We used the 1,280-pixel file ESA/Hubble provides and changed nothing else.
        </em>
        <br />
        <strong>What to look for.</strong>
        <br />
        &bull; <strong>Look at:</strong> the bright knots and the ribbons that join them in the blue square. <strong>What it means:</strong> dark matter is not spread evenly. It has gathered into dense knots joined by thin threads. <strong>Why it matters:</strong> this is what the ripples of your Part 1 graph grow into: the clumps that the page&rsquo;s &ldquo;density excess of 1&rdquo; stands for.
        <br />
        &bull; <strong>Look at:</strong> the red square beside it. <strong>What it means:</strong> the normal matter&rsquo;s pattern is much like the dark matter&rsquo;s pattern. <strong>Why it matters:</strong> normal matter gathers where dark matter has already gathered, which is why the tutor said that a head start matters (point 4).
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> by the Hubble Space Telescope&rsquo;s COSMOS survey and, for the red map, other telescopes (ESA/Hubble says the gas was measured with XMM-Newton), released by ESA/Hubble in 2007. <em>Calculated from measurements:</em> the blue map (from the lensing described above). <em>Imagined for the question:</em> nothing. The picture does not show how fast anything grew.
      </figcaption>
    </figure>
  )
}
