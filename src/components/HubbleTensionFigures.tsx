import type { CSSProperties } from 'react'
import { DISTANCE_LADDER } from '../physics/hubbleTension'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmic Horizons, Experiment 1: the four pictures added to the introduction in the re-audit (docs/audit/cosmic-horizons/01-reaudit-draft-wording.md,
// section B; owner's "all defaults" on 2026-12-08). The two new pictures were fetched and viewed on 2026-12-08 before the captions were written; the two
// others are reused from the Cosmology pages with their approved credit lines. None shows or says what the measurements are, so all four can sit in the
// introduction before the predictions (CLAUDE.md §12). The ladder's ranges in the first caption are read from the physics module (DISTANCE_LADDER).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6, color: 'var(--text-muted)' }
const figureStyle: CSSProperties = { margin: '0.75rem 0', padding: 0 }
const imageStyle: CSSProperties = { display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }

const thousand = (n: number) => `${n / 1_000} thousand`
const million = (n: number) => `${n / 1_000_000} million`
const billion = (n: number) => `${n / 1_000_000_000} billion`

export function DistanceLadderFigure() {
  const [parallax, cepheids, supernovae] = DISTANCE_LADDER
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmic-horizons-1/three-steps-to-hubble-constant.jpg`}
        alt="An illustration titled Three steps to the Hubble Constant. On the left, a spiral galaxy with a dashed circle around the Sun, Earth drawn in June and in December and a Cepheid star, labelled Parallax of Cepheids in the Milky Way. In the middle, a cluster of galaxies labelled Galaxies hosting Cepheids and Type Ia supernovae. On the right, distant galaxies with arrows pointing away from each other, labelled Distant galaxies in the expanding universe hosting Type Ia supernovae. A wavy line between the last two is labelled Light redshifted (stretched) by expansion of space. A bar along the bottom shows three distance ranges."
        width={1400}
        height={910}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 700px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>Three steps to the Hubble Constant: the distance ladder.</strong>
        <br />
        <em>
          Credit: NASA, ESA, A. Feild (STScI), and A. Riess (STScI/JHU). Source:{' '}
          <ExternalLink href="https://science.nasa.gov/asset/hubble/three-steps-to-hubble-constant-artists-illustration/">NASA, &ldquo;Three Steps to Hubble Constant (Artist&rsquo;s Illustration)&rdquo;</ExternalLink>{' '}
          (released 2 June 2016). NASA&rsquo;s page says NASA-produced materials are generally in the public domain. We made a smaller copy (1400 &times; 910 pixels) and changed nothing else.
        </em>
        <br />
        <strong>How to read this picture.</strong> This is an artist&rsquo;s illustration of the distance ladder, in three steps from left to right. The distance ranges are the ones written on the picture.
        <br />
        &bull; <strong>Left, &ldquo;Parallax of Cepheids in the Milky Way&rdquo;, {parallax.fromLightYears} to {thousand(parallax.toLightYears)} light-years.</strong> The Sun is drawn with Earth shown twice,
        in June and in December, and one Cepheid star. A nearby star seems to shift a little against the far background as Earth goes round the Sun, and the size of the shift tells you how far away it is. The two dashed circles, marked &ldquo;old parallax limit&rdquo; and
        &ldquo;new parallax limit&rdquo;, show how far this trick could reach in 2016.
        <br />
        &bull; <strong>Middle, &ldquo;Galaxies hosting Cepheids and Type Ia supernovae&rdquo;, {thousand(cepheids.fromLightYears)} to {million(cepheids.toLightYears)} light-years.</strong> This step uses the Cepheids, and the same galaxies also hold Type Ia supernovae.
        <br />
        &bull; <strong>Right, &ldquo;Distant galaxies in the expanding universe hosting Type Ia supernovae&rdquo;, {million(supernovae.fromLightYears)} to {billion(supernovae.toLightYears)} light-years.</strong> The arrows point away from one another, because the galaxies are moving apart. The wavy line
        between the last two steps is labelled &ldquo;Light redshifted (stretched) by expansion of space&rdquo;. <em>Redshift</em> means light stretched to longer, redder waves.
        <br />
        <strong>Look at</strong> the bar along the bottom with its three ranges. <strong>What it means:</strong> each step covers a much bigger range of distance than the one before it, and each step is used to check the next. <strong>Why it matters:</strong> the last step reaches the farthest, but
        it is only as good as the steps under it. That is why astronomers keep checking the lower rungs.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing. It is an illustration. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. The ranges are NASA&rsquo;s 2016 figures, and the parallax limit has moved since then.
      </figcaption>
    </figure>
  )
}

export function RsPuppisFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmic-horizons-1/rs-puppis-heic1323a.jpg`}
        alt="A Hubble photograph of one very bright white star at the centre of a swirling, wispy cloud of pale blue and brown dust, with thin orange lines crossing the picture up-down and left-right through the star, and many small blue and orange stars scattered on a dark background."
        width={1000}
        height={982}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 460px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>RS Puppis, a Cepheid star in our own galaxy.</strong>
        <br />
        <em>
          Credit: NASA, ESA, and the Hubble Heritage Team (STScI/AURA)-Hubble/Europe Collaboration. Acknowledgment: H. Bond (STScI and Penn State University). Licence: Creative Commons Attribution 4.0 (CC BY 4.0), as stated on{' '}
          <ExternalLink href="https://esahubble.org/copyright/">esahubble.org/copyright</ExternalLink>. Source:{' '}
          <ExternalLink href="https://esahubble.org/images/heic1323a/">esahubble.org/images/heic1323a</ExternalLink> (17 December 2013). We made a smaller copy (1000 &times; 982 pixels) and changed nothing else.
        </em>
        <br />
        <strong>How to read this picture.</strong> This is a photograph of one Cepheid star, RS Puppis, taken by the Hubble Space Telescope.
        <br />
        &bull; <strong>The brilliant white star in the middle</strong> is the Cepheid. The thin lines running across the whole picture, up-down and left-right, are an effect of the telescope&rsquo;s mirror and its supports, not part of the star.
        <br />
        &bull; <strong>The glowing, wispy cloud around it</strong> is dust. Light from the star&rsquo;s pulses lights the dust up, and ESA/Hubble calls this a &ldquo;light echo&rdquo;.
        <br />
        &bull; <strong>The many small blue and orange points</strong> are other stars in the same part of the sky.
        <br />
        <strong>Look at</strong> how bright the central star is next to its neighbours. <strong>What it means:</strong> a Cepheid is a very luminous star, so we can see it from far away. <strong>Why it matters:</strong> its steady rhythm of brightening and dimming, together with how bright it looks,
        is what lets astronomers work out its distance. That is the second step of the ladder.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a photograph from the Hubble Space Telescope. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing.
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
        <strong>Look at</strong> the bright four-spiked point at the lower left. <strong>What it means:</strong> this one exploding white dwarf is as easy to see in the picture as the glowing centre of the galaxy it sits in. <strong>Why it matters:</strong> that is why Type Ia supernovae work as
        standard candles far away: they are so bright that we can see them in galaxies far beyond the reach of the Cepheids. How bright one <em>looks</em> is what the nearby-universe teams turn into a distance.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a real photograph from the Hubble Space Telescope (NASA/ESA), released by ESA/Hubble in 1999, with the distance (50 million light-years) as ESA/Hubble gives it. <em>Calculated here:</em> nothing.{' '}
        <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}

export function MicrowaveMapsFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={`${BASE}images/cosmology-cmb/cobe-wmap-planck-pia16874.jpg`}
        alt="Three satellites in a row, labelled COBE, WMAP and Planck, each above a square picture coloured in orange and blue patches. The COBE square is smooth and blurry, the WMAP square has many smaller blotches, and the Planck square shows the finest detail."
        width={1024}
        height={568}
        loading="lazy"
        decoding="async"
        style={{ ...imageStyle, width: 'min(100%, 640px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Universe Comes into Sharper Focus.</strong>{' '}
        <em>
          Credit: NASA/JPL-Caltech/ESA. Source:{' '}
          <ExternalLink href="https://science.nasa.gov/photojournal/the-universe-comes-into-sharper-focus">NASA/JPL, &ldquo;The Universe Comes into Sharper Focus&rdquo; (PIA16874)</ExternalLink>. Used under{' '}
          <ExternalLink href="https://www.jpl.nasa.gov/jpl-image-use-policy">JPL&rsquo;s image-use policy</ExternalLink> and NASA&rsquo;s media guidelines (credit given, no endorsement implied). The ESA part of the credit follows NASA&rsquo;s caption. A smaller copy (1024 &times; 568
          pixels), with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> NASA&rsquo;s caption says the graphic &ldquo;illustrates the evolution of satellites designed to measure ancient light leftover from the big bang&rdquo;. Three satellites are shown in a row, each above a square picture of the glow
        that it made: <strong>COBE on the left, WMAP in the middle and Planck on the right</strong>, as the labels say.
        <br />
        &bull; <strong>Each square</strong> is a picture of the glow, coloured orange and blue to show tiny differences. The picture has no colour key, so read the colours as &ldquo;a little different&rdquo;, not as exact temperatures.
        <br />
        &bull; <strong>COBE&rsquo;s square</strong> is smooth and blurry, with only broad areas of orange and pale blue. <strong>WMAP&rsquo;s</strong> shows many smaller blotches. <strong>Planck&rsquo;s</strong> shows the finest detail of the three.
        <br />
        <strong>Look at</strong> how the squares go from blurry to detailed. <strong>What it means:</strong> each satellite could see smaller patches of the glow than the one before. <strong>Why it matters:</strong> the glow&rsquo;s tiny differences are real, and a sharper instrument shows more of them.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the maps made by each satellite, credited above. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing.
      </figcaption>
    </figure>
  )
}
