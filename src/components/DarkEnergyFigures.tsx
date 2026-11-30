import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 5: the photograph added in the added-detail pass (docs/audit/cosmology/05-enrichment-draft-wording.md, section 1, wording
// approved by the owner on 2026-11-30 with "go ahead with the draft", all defaults). The picture was viewed on 2026-11-30 before the caption
// was written: a spiral galaxy seen edge-on, a dark dust band across a glowing centre, and one bright four-spiked point at the lower left.
// ESA/Hubble opo9919i, "Supernova 1994D" (25 May 1999): "Hubble Space Telescope image of supernova 1994D in galaxy NGC 4526"; the page's metadata
// gives a distance of 50 million light-years and "Type Ia supernova in a spiral galaxy". Licence: Creative Commons Attribution 4.0
// (esahubble.org/copyright), whose credit rule asks for the credit line to be shown unaltered. It shows no dimming and no distance comparison, so it
// can sit in the introduction (CLAUDE.md §12). Decision A (default): no sentence compares the supernova with "billions of stars" (no source read).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function SupernovaFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-darkenergy/sn1994d-opo9919i.jpg`}
        alt="A Hubble Space Telescope photograph of the galaxy NGC 4526 seen from the side as a flat tilted disc: a bright pink-white glow in the middle, a dark band of dust across it, and a faint haze around it on a dark sky. A single bright white point with four thin spikes sits at the lower left, outside the disc: this is the exploding star, supernova 1994D."
        width={1280}
        height={1280}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 480px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A real Type Ia supernova beside its home galaxy.</strong> The galaxy is NGC 4526, about 50 million light-years away, photographed by the Hubble Space Telescope.
        <br />
        <em>
          Credit: NASA/ESA, The Hubble Key Project Team and The High-Z Supernova Search Team. Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Source:{' '}
          <ExternalLink href="https://esahubble.org/images/opo9919i">esahubble.org/images/opo9919i</ExternalLink>. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>What you are looking at.</strong> We see the galaxy from the side, so it looks like a flat, tilted disc with a dark band of dust across a glowing centre. The bright point with four spikes at the lower left is not a star in our own sky. It is{' '}
        <strong>supernova 1994D</strong>, a Type Ia explosion inside that galaxy. The four spikes are an effect of the telescope&rsquo;s mirror and its supports, not part of the explosion.
        <br />
        <strong>What to look for.</strong>
        <br />
        &bull; <strong>Look at:</strong> the bright four-spiked point at the lower left. <strong>What it means:</strong> this one exploding white dwarf is as easy to see in the picture as the glowing centre of the galaxy it sits in. <strong>Why it matters:</strong> that
        is why Type Ia supernovae work as standard candles far away. NASA says they &ldquo;are so bright they are used to measure cosmic distances far beyond the range of the Cepheids&rdquo;. How bright one <em>looks</em> is the thing this experiment turns into a distance.
        <br />
        &bull; <strong>Look at:</strong> the dark band across the galaxy. <strong>What it means:</strong> it is dust, which blocks some of the light from behind it. <strong>Why it matters:</strong> ESA/Hubble notes that dust can make a supernova look fainter and redder than it
        really is, so astronomers have to allow for it. This experiment leaves dust out, one of the simplifications the tutor lists at the end.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph from the Hubble Space Telescope (NASA/ESA), released by ESA/Hubble in 1999, with the distance (50 million light-years) as ESA/Hubble gives it. <em>Calculated here:</em>{' '}
        nothing. <em>Imagined for the question:</em> nothing. The picture shows one supernova and says nothing about how the expansion of the universe is changing.
      </figcaption>
    </figure>
  )
}
