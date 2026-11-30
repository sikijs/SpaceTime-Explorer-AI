import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 7: the two photographs added in the added-detail pass (docs/audit/cosmology/07-enrichment-draft-wording.md, section 1, wording
// approved by the owner on 2026-11-30, all defaults). Both pictures were viewed on 2026-11-30 before the captions were written.
// The Euclid close-up of the ring round NGC 6505 shows a round ring and a bright disc and nothing about mass or dark matter, so it can sit in the
// introduction (CLAUDE.md §12). Licence on ESA's page: "CC BY-SA 3.0 IGO or ESA Standard Licence"; credit unaltered, licence linked, the resize said.
// The Bullet Cluster composite shows the offset of the lensing mass (blue) from the hot gas (pink), which is the evidence for dark matter, so it is for the
// tutor's explanation only. Chandra's image-use page: "no claim to copyright is being asserted and the material may be used in accordance with NASA
// guidelines. It is requested that use of this work by NASA/SAO be given all appropriate acknowledgement."

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const imageStyle: CSSProperties = {
  display: 'block',
  maxWidth: '100%',
  height: 'auto',
  borderRadius: '8px',
  border: '1px solid var(--border-color, #ccc)',
  backgroundColor: '#000',
}

export function EuclidRingFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/lensing/euclid-ngc6505-ring-closeup.jpg`}
        alt="A close-up from the Euclid space telescope: a very bright white disc in the middle, a thin and almost perfectly round ring of light around it with a few brighter patches along the ring, on a hazy grey background."
        width={800}
        height={800}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 420px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A real Einstein ring, from Euclid.</strong> The very bright disc in the middle is the galaxy NGC 6505, about 590 million light-years away. The thin ring round it is light from a galaxy 4.42 billion light-years away, bent into a ring by the gravity of NGC 6505. ESA describes it as &ldquo;a thin ring of a perfect circular shape and a piercingly bright white disc in its middle&rdquo;.
        <br />
        <em>
          Credit: ESA/Euclid/Euclid Consortium/NASA, image processing by J.-C. Cuillandre, G. Anselmi, T. Li. Licence: CC BY-SA 3.0 IGO (
          <ExternalLink href="https://creativecommons.org/licenses/by-sa/3.0/igo/">creativecommons.org/licenses/by-sa/3.0/igo</ExternalLink>). Source:{' '}
          <ExternalLink href="https://www.esa.int/ESA_Multimedia/Images/2025/02/Close-up_of_the_Einstein_ring_around_galaxy_NGC_6505">ESA, close-up of the Einstein ring around galaxy NGC 6505</ExternalLink>. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>What to look for.</strong>
        <br />
        &bull; <strong>Look at:</strong> how round the ring is. <strong>What it means:</strong> the faraway galaxy, NGC 6505 and Euclid lie almost exactly on one line, so the light is bent equally on every side. <strong>Why it matters:</strong> a round ring is exactly the case this page draws and measures.
        <br />
        &bull; <strong>Look at:</strong> the brighter patches along the ring. <strong>What it means:</strong> the ring is not equally bright all round (our reading of the picture; ESA&rsquo;s description does not say what the patches are). <strong>Why it matters:</strong> a real ring is never as smooth as the one on this page, which uses a smooth ring to keep the sums simple.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real image from ESA&rsquo;s Euclid telescope, processed by the credited scientists. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. The picture does not say how heavy NGC 6505 is.
      </figcaption>
    </figure>
  )
}

export function BulletClusterFigure() {
  return (
    <figure style={{ margin: '0.5rem 0 1rem 1.25rem', padding: 0 }}>
      <img
        src={`${BASE}images/lensing/bullet-cluster-chandra-1e0657.jpg`}
        alt="A composite of two colliding galaxy clusters on a dark sky full of small yellow and white galaxies: a pink glow of hot gas in the middle with a bright arc-shaped front on its right, and blue clouds on the left and right of the pink, not on top of it."
        width={1000}
        height={722}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Bullet Cluster (1E 0657-56).</strong> Two clusters that collided, about 3.8 billion light-years away. <strong>Pink</strong> is hot gas seen by Chandra&rsquo;s X-ray telescope; <strong>white and orange</strong> are galaxies; <strong>blue</strong> is a map of where the mass is, worked out from lensing.
        <br />
        <em>
          Credit: X-ray: NASA/CXC/CfA/M.Markevitch et al.; Optical: NASA/STScI; Magellan/U.Arizona/D.Clowe et al.; Lensing Map: NASA/STScI; ESO WFI; Magellan/U.Arizona/D.Clowe et al. Source:{' '}
          <ExternalLink href="https://chandra.harvard.edu/photo/2006/1e0657/">Chandra, 1E 0657-56</ExternalLink>. Chandra&rsquo;s image-use page says no claim to copyright is asserted and asks for acknowledgement of NASA/SAO. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>What to look for.</strong>
        <br />
        &bull; <strong>Look at:</strong> the blue clouds beside the pink gas, not on it. <strong>What it means:</strong> Chandra says &ldquo;most of the matter in the clusters (blue) is clearly separate from the normal matter (pink)&rdquo;. <strong>Why it matters:</strong> the pink gas is most of the ordinary matter in the clusters. If mass were only ordinary matter, the blue would sit on the pink.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a Chandra, Hubble and Magellan composite; the blue lensing map is the measurement of Clowe and others (2006). <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}
