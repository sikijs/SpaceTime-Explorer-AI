import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 2: the three pictures added to the introduction in the re-audit (docs/audit/cosmic-horizons/02-reaudit-draft-wording.md,
// section B; owner's "all defaults" on 2026-12-08). The two NOIRLab photographs were fetched and viewed on 2026-12-08 before the captions were
// written; NOIRLab's asset pages carry only a title and a credit line, so the captions say what is visible and name only facts read on other pages.
// The supernova photograph is reused from the Cosmology pages with its approved credit line. None shows or says how small the distance difference
// is, what the recalibration did or what DESI's July 2026 analysis found, so all three can sit in the introduction (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const figureStyle: CSSProperties = { margin: '0.75rem 0', padding: 0 }
const imageStyle: CSSProperties = { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }

export function DesiOnMayallFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmic-horizons-2/desi-on-mayall-telescope-noirlab-mayall-desi-1.jpg`}
        alt="A photograph taken inside an observatory dome: a large telescope tilted up, with a big blue half-ring mount on the right, a black barrel at the upper left, long white struts and a round mirror in the middle, and a very small person standing far below."
        width={1200}
        height={800}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 640px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Dark Energy Spectroscopic Instrument on the Mayall telescope.</strong>
        <br />
        <em>
          Credit: KPNO/NOIRLab/NSF/AURA/P. Marenfeld. Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
          <ExternalLink href="https://noirlab.edu/public/copyright/">NOIRLab&rsquo;s copyright page</ExternalLink>. Source:{' '}
          <ExternalLink href="https://noirlab.edu/public/images/noirlab-mayall-desi-1">NOIRLab, &ldquo;The Dark Energy Spectroscopic Instrument Installed on the Nicholas U. Mayall 4-meter Telescope&rdquo;</ExternalLink>.
          We made a smaller copy (1200 &times; 800 pixels) and changed nothing else.
        </em>
        <br />
        <strong>How to read this picture.</strong> This is a photograph taken inside the dome of the Mayall telescope.
        <br />
        &bull; <strong>The large blue half-ring</strong> on the right is part of the telescope&rsquo;s mount, the frame that lets it swing across the sky.
        <br />
        &bull; <strong>The black barrel at the upper left</strong> carries the Dark Energy Spectroscopic Instrument, DESI, the survey that measured the galaxies.
        <br />
        &bull; <strong>The long white struts</strong> hold the barrel and the big round mirror in the middle in place.
        <br />
        &bull; <strong>The very small person</strong> far below, near the bottom of the picture, shows how big the machine is.
        <br />
        <strong>Look at</strong> how big the machine is next to the small person. <strong>What it means:</strong> a survey of this kind needs a large, steady instrument that can be pointed at the same patch of sky for hours.{' '}
        <strong>Why it matters:</strong> the numbers behind this page come from a real machine in a real dome, not from a model.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. It is a photograph of the instrument. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}

export function DesiFocalPlaneFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmic-horizons-2/desi-focal-plane-noirlab2117c.jpg`}
        alt="A close-up photograph of a dense grid of small black units, each with a short arm and a bright blue dot, packed closely together in rows."
        width={1200}
        height={674}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 640px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>DESI&rsquo;s focal plane: a field of robot-held fibres.</strong>
        <br />
        <em>
          Credit: DESI collaboration. Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
          <ExternalLink href="https://noirlab.edu/public/copyright/">NOIRLab&rsquo;s copyright page</ExternalLink>. Source:{' '}
          <ExternalLink href="https://noirlab.edu/public/images/noirlab2117c">NOIRLab, &ldquo;DESI Focal Plane&rdquo;</ExternalLink> (released 17 May 2021). We made a smaller copy (1200 &times; 674 pixels) and changed nothing else.
        </em>
        <br />
        <strong>How to read this picture.</strong> A close-up of the part of DESI where the telescope&rsquo;s light arrives, called the focal plane.
        <br />
        &bull; <strong>The many small black units</strong>, each with a short arm and a bright blue dot, are <strong>robotic positioners</strong>, as NOIRLab&rsquo;s title for the picture says. Each holds one optical fibre. <strong>The blue dots</strong> are the fibres, lit from behind.
        <br />
        <strong>Look at</strong> how closely packed they are. <strong>What it means:</strong> each unit can move its fibre onto a different galaxy, so many galaxies are measured at the same time. <strong>Why it matters:</strong> this is how a survey can reach millions of galaxies
        in a few years, and the number of galaxies is what makes its map precise.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. It is a photograph. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. That each fibre goes to one galaxy comes from DESI&rsquo;s own guide to its results, not from the picture.
      </figcaption>
    </figure>
  )
}

export function SupernovaFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmology-darkenergy/sn1994d-opo9919i.jpg`}
        alt="A Hubble Space Telescope photograph of the galaxy NGC 4526 seen from the side as a flat tilted disc: a bright pink-white glow in the middle, a dark band of dust across it, and a faint haze around it on a dark sky. A single bright white point with four thin spikes sits at the lower left, outside the disc: this is the exploding star, supernova 1994D."
        width={1280}
        height={1280}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 420px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A real Type Ia supernova beside its home galaxy.</strong> The galaxy is NGC 4526, about 50 million light-years away, photographed by the Hubble Space Telescope.
        <br />
        <em>
          Credit: NASA/ESA, The Hubble Key Project Team and The High-Z Supernova Search Team. Licence: Creative Commons Attribution 4.0 (CC BY 4.0). Source:{' '}
          <ExternalLink href="https://esahubble.org/images/opo9919i">esahubble.org/images/opo9919i</ExternalLink>. We resized it for this page and changed nothing else.
        </em>
        <br />
        <strong>What you are looking at.</strong> We see the galaxy from the side, so it looks like a flat, tilted disc with a dark band of dust across a glowing centre. The bright point with four spikes at the lower left is{' '}
        <strong>supernova 1994D</strong>, a Type Ia explosion inside that galaxy. The four spikes are an effect of the telescope&rsquo;s mirror and its supports, not part of the explosion.
        <br />
        <strong>Look at</strong> the bright four-spiked point at the lower left. <strong>What it means:</strong> this one exploding white dwarf is as easy to see in the picture as the glowing centre of the galaxy it sits in. <strong>Why it matters:</strong> that is why Type Ia
        supernovae work as standard candles far away: they are so bright that we can see them in galaxies far beyond the reach of the Cepheids. How bright one <em>looks</em> is what this experiment turns into a distance.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph from the Hubble Space Telescope (NASA/ESA), released by ESA/Hubble in 1999, with the distance (50 million light-years) as ESA/Hubble gives it. <em>Calculated here:</em> nothing.{' '}
        <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}
