import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 3: the four pictures added to the introduction in the re-audit (docs/audit/cosmic-horizons/03-reaudit-draft-wording.md,
// section B; owner's "approve" on 2026-12-08). All four were fetched and viewed on 2026-12-08 before the captions were written; the ESO, ESA/Hubble
// and NOIRLab licences (CC BY 4.0) were read on their copyright pages. None shows or says what KiDS-Legacy or DES found, so all four can sit in the
// introduction before the predictions (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const figureStyle: CSSProperties = { margin: '0.75rem 0', padding: 0 }
const imageStyle: CSSProperties = { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }

export function CosmosMapFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmic-horizons-3/cosmos-dark-matter-map-heic0701a.jpg`}
        alt="An artist's impression on a dark blue background. At the left a small drawing of the Hubble Space Telescope looks along a line through three flat blue panels labelled 3.5 billion years ago, 5 billion years ago and 6,5 billion years ago, each speckled with brighter blue clumps. Below them is a blue transparent box holding a clumpy, stranded blue shape."
        width={1096}
        height={1200}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 440px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A map of invisible dark matter, from the Hubble Space Telescope.</strong>
        <br />
        <em>
          Credit: NASA, ESA and R. Massey (California Institute of Technology). Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
          <ExternalLink href="https://esahubble.org/copyright/">esahubble.org/copyright</ExternalLink>. Source:{' '}
          <ExternalLink href="https://esahubble.org/images/heic0701a/">ESA/Hubble, &ldquo;Three-dimensional distribution of dark matter in the Universe (artist&rsquo;s impression)&rdquo;</ExternalLink>{' '}
          (7 January 2007). We made a smaller copy (1096 &times; 1200 pixels) and changed nothing else.
        </em>
        <br />
        <strong>How to read this picture.</strong> An artist&rsquo;s impression, built from a real map made with the Hubble Space Telescope.
        <br />
        &bull; <strong>The small drawing of the Hubble Space Telescope</strong> at the left is the viewpoint.
        <br />
        &bull; <strong>The three flat blue panels</strong> are slices through space at three distances, labelled &ldquo;3.5 billion years ago&rdquo;, &ldquo;5 billion years ago&rdquo; and &ldquo;6,5 billion years ago&rdquo; (the picture writes the last with a comma). The brighter the blue, the more matter there is. Dark matter is invisible, so
        the blue is drawn to show where it is.
        <br />
        &bull; <strong>The blue box at the bottom</strong> is a 3D view of the same dark matter, as a clumpy scaffold of strands and knots.
        <br />
        <strong>Look at</strong> how the blue clumps look in the three slices. <strong>What it means:</strong> the matter is not spread evenly. It gathers in knots and strands. <strong>Why it matters:</strong> &ldquo;how lumpy&rdquo; is exactly what this experiment measures.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the map comes from Hubble&rsquo;s measurement of the weak lensing of about half a million galaxies (ESA/Hubble&rsquo;s page, read on 8 December 2026). <em>Calculated here:</em> nothing.{' '}
        <em>Imagined for the question:</em> the drawing is an artist&rsquo;s impression of that map. The picture gives no figures.
      </figcaption>
    </figure>
  )
}

export function VstFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmic-horizons-3/vst-paranal-l1002283.jpg`}
        alt="A photograph of a tall silver-grey telescope building under a deep blue sky on a bare, gravelly mountain plateau, with a pale road curving in front and a few small white domes and fences to the right."
        width={1200}
        height={798}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The VLT Survey Telescope at Paranal, Chile.</strong>
        <br />
        <em>
          Credit: ESO. Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
          <ExternalLink href="https://www.eso.org/public/outreach/copyright/">ESO&rsquo;s copyright page</ExternalLink>. Source:{' '}
          <ExternalLink href="https://www.eso.org/public/images/l1002283/">ESO, &ldquo;The VST at Paranal Observatory&rdquo;</ExternalLink> (26 April 2013). We made a smaller copy (1200 &times; 798 pixels) and changed nothing else.
        </em>
        <br />
        <strong>How to read this picture.</strong> A photograph of the telescope building at Cerro Paranal, in Chile.
        <br />
        &bull; <strong>The tall, silver-grey building</strong> at the left houses the VLT Survey Telescope, the VST. The KiDS website says KiDS used the VST to map 1,350 square degrees of sky.
        <br />
        &bull; <strong>The small white domes</strong> at the right are other, smaller buildings on the same mountain.
        <br />
        &bull; <strong>The pale road and the gravel</strong> in front show the bare, dry plateau.
        <br />
        <strong>Look at</strong> how bare the surroundings are. <strong>What it means:</strong> the telescope stands on a dry mountain in Chile. <strong>Why it matters:</strong> a survey that measures tiny changes in galaxy shapes needs a site like this, with clear, steady air.
        (That last link is our summary, not a sentence from ESO&rsquo;s page.)
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. It is a photograph. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}

export function KidsDarkMatterFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmic-horizons-3/kids-dark-matter-eso1528c.jpg`}
        alt="A black sky field full of small stars and galaxies in many colours, with a large soft pink glow over the centre, brightest over a group of galaxies, and fainter pink patches at the corners."
        width={1200}
        height={1119}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 520px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>Dark matter, drawn over a real sky field by the KiDS team.</strong>
        <br />
        <em>
          Credit: Kilo-Degree Survey Collaboration/A. Tudorica &amp; C. Heymans/ESO. Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
          <ExternalLink href="https://www.eso.org/public/outreach/copyright/">ESO&rsquo;s copyright page</ExternalLink>. Source:{' '}
          <ExternalLink href="https://www.eso.org/public/images/eso1528c/">ESO, &ldquo;First results from the KiDS survey (dark matter)&rdquo;</ExternalLink> (9 July 2015). We made a smaller copy (1200 &times; 1119 pixels) and changed nothing else.
        </em>
        <br />
        <strong>How to read this picture.</strong> A real sky field with the dark matter drawn on top.
        <br />
        &bull; <strong>The many small dots and smudges</strong> are stars and galaxies, in the ordinary light picture.
        <br />
        &bull; <strong>The pink glow</strong> is dark matter, drawn on top by the survey team. ESO&rsquo;s caption says the invisible dark matter is &ldquo;rendered in pink on top of the visible-light image&rdquo;. The brightest part sits over a group of galaxies.
        <br />
        <strong>Look at</strong> where the pink is strongest. <strong>What it means:</strong> dark matter gathers where the galaxies gather, and is thin where there are few. <strong>Why it matters:</strong> this is the kind of map that the lumpiness number is made from.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the lensing signal and the visible-light image, by the KiDS team. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> the pink is a rendering, not a photograph. ESO&rsquo;s caption says the group contains about 30 times more dark than visible matter. The picture itself shows no scale.
      </figcaption>
    </figure>
  )
}

export function BlancoDecamFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmic-horizons-3/blanco-decam-noirlab2027f.jpg`}
        alt="A wide-angle photograph inside an observatory dome: a large blue curved mount and blue tube on the left, white struts in the middle, and on the right a dense assembly of black and white frames, cables and cylinders at the top of the telescope."
        width={1200}
        height={800}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Blanco telescope with the Dark Energy Camera, DECam.</strong>
        <br />
        <em>
          Credit: CTIO/NOIRLab/DOE/NSF/AURA/R. Hahn (Fermi National Accelerator Laboratory). Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
          <ExternalLink href="https://noirlab.edu/public/copyright/">NOIRLab&rsquo;s copyright page</ExternalLink>. Source:{' '}
          <ExternalLink href="https://noirlab.edu/public/images/noirlab2027f/">NOIRLab, &ldquo;Víctor M. Blanco 4-meter Telescope with DECam&rdquo;</ExternalLink> (27 October 2020). We made a smaller copy (1200 &times; 800 pixels) and changed nothing else.
        </em>
        <br />
        <strong>How to read this picture.</strong> A wide-angle photograph inside the dome of the Blanco telescope in Chile.
        <br />
        &bull; <strong>The large blue tube and curved blue frame</strong> on the left are part of the telescope&rsquo;s mount.
        <br />
        &bull; <strong>The black and white structure on the right</strong>, packed with cables and metal frames, holds the camera at the top of the telescope. NOIRLab&rsquo;s title for the picture says the telescope is shown &ldquo;with DECam&rdquo;; the picture itself has no labels.
        <br />
        <strong>Look at</strong> the dense cabling on the right. <strong>What it means:</strong> the camera is a large instrument with many parts. <strong>Why it matters:</strong> the Dark Energy Survey photographed about 669 million galaxies with it (NSF NOIRLab&rsquo;s release, as reposted by AURA, read on 8 December 2026), which gives
        it many galaxy shapes to average. (The link between the camera and the size of the survey is our summary.)
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. It is a photograph. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}
