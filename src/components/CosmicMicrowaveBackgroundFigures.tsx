import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Cosmology, Experiment 3: the two photographs added in the added-detail pass (docs/audit/cosmology/03-enrichment-draft-wording.md, sections 1 and 3,
// wording approved by the owner on 2026-11-30). Both were viewed on 2026-11-30 before the captions were written.
// 1. The Horn Antenna at Holmdel: a black-and-white NASA photograph dated June 1962 (photo ID GPN-2003-00013 from a search summary), read through its
//    Wikimedia Commons page (no official NASA, NPS or Library of Congress page could be read); NASA's media guidelines say NASA content is generally not
//    subject to copyright in the United States. It shows a huge white horn, a small building at the left and two people on the platform whom no source
//    names. It sits in the introduction and shows nothing about the predictions (CLAUDE.md §12).
// 2. NASA/JPL's PIA16874, "The Universe Comes into Sharper Focus": three labelled satellites (COBE, WMAP, Planck), each above a square of orange and blue
//    patches, smooth for COBE and finer for each later one. It is a sky picture, so it appears only inside the tutor's explanation, after the run, because
//    the second prediction is whether the sky is "about the same" or "varies a lot" (CLAUDE.md §12). Nothing here is white (CLAUDE.md §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function HornAntennaFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-cmb/holmdel-horn-1962.jpg`}
        alt="A black-and-white photograph of a very large white horn-shaped antenna on a steel frame, opening like a giant funnel towards the right, with a small building at the left and two people standing on a platform beneath it, on a gravel hilltop."
        width={1280}
        height={1007}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Horn Antenna at Holmdel, New Jersey, in 1962.</strong>{' '}
        <em>
          Credit: NASA (photograph GPN-2003-00013, June 1962). A NASA photograph; NASA&rsquo;s{' '}
          <ExternalLink href="https://www.nasa.gov/nasa-brand-center/images-and-media/">media guidelines</ExternalLink> say NASA content is generally not subject to copyright in the United States and should be acknowledged. Source:{' '}
          <ExternalLink href="https://commons.wikimedia.org/wiki/File:Horn_Antenna-in_Holmdel,_New_Jersey.jpeg">the Wikimedia Commons file page for the photograph</ExternalLink> (no NASA page for it was found). A smaller copy (1280 pixels wide), with no
          other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> This is a black-and-white photograph of the huge Horn Antenna at Bell Telephone Laboratories in Holmdel, New Jersey. It is dated June 1962, two years before the discovery described above. It was
        built to listen for radio signals from communication satellites; this page&rsquo;s account has Penzias and Wilson using a large antenna like it later. (That this antenna is the one is from Wikimedia Commons&rsquo; description, not from an official page the agent could read.)
        <br />
        &bull; <strong>The big white horn</strong> is the part that gathers the radio waves; it opens like a giant funnel towards the right. <strong>The small building on the left</strong> held the receiver. <strong>The two people on the platform</strong> are
        there, in the photograph, to show how large it is; the sources the agent read do not name them.
        <br />
        <strong>Look at:</strong> the size of the horn next to the two people. <strong>What it means:</strong> it is a very large, very sensitive receiver. <strong>Why it matters:</strong> an instrument this sensitive picked up a faint hiss that no cleaning
        could remove, which is why the hiss was noticed at all.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> a photograph credited to NASA. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. It carries no guess mark.
      </figcaption>
    </figure>
  )
}

export function SatelliteMapsFigure() {
  return (
    <figure style={{ margin: '0 0 1rem', padding: 0 }}>
      <img
        src={`${BASE}images/cosmology-cmb/cobe-wmap-planck-pia16874.jpg`}
        alt="Three satellites in a row, labelled COBE, WMAP and Planck, each above a square picture coloured in orange and blue patches. The COBE square is smooth and blurry, the WMAP square has many smaller blotches, and the Planck square shows the finest detail."
        width={1024}
        height={568}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }}
      />
      <figcaption style={{ ...captionStyle, color: '#333' }}>
        <strong>The Universe Comes into Sharper Focus.</strong>{' '}
        <em>
          Credit: NASA/JPL-Caltech/ESA. Source:{' '}
          <ExternalLink href="https://science.nasa.gov/photojournal/the-universe-comes-into-sharper-focus">NASA/JPL, &ldquo;The Universe Comes into Sharper Focus&rdquo; (PIA16874)</ExternalLink>. Used under{' '}
          <ExternalLink href="https://www.jpl.nasa.gov/jpl-image-use-policy">JPL&rsquo;s image-use policy</ExternalLink> and NASA&rsquo;s media guidelines (credit given, no endorsement implied). The ESA part of the credit follows NASA&rsquo;s caption. A smaller copy
          (1024 &times; 568 pixels), with no other change.
        </em>
        <br />
        <strong>How to read this picture.</strong> NASA&rsquo;s caption says the graphic &ldquo;illustrates the evolution of satellites designed to measure ancient light leftover from the big bang&rdquo;. Three satellites are shown in a row, each above a
        square picture of the glow that it made: <strong>COBE on the left, WMAP in the middle and Planck on the right</strong>, as the labels say.
        <br />
        &bull; <strong>Each square</strong> is a picture of the glow, coloured orange and blue to show tiny differences. The picture has no colour key, so read the colours as &ldquo;a little different&rdquo;, not as exact temperatures.
        <br />
        &bull; <strong>COBE&rsquo;s square</strong> is smooth and blurry, with only broad areas of orange and pale blue. <strong>WMAP&rsquo;s</strong> shows many smaller blotches. <strong>Planck&rsquo;s</strong> shows the finest detail of the three.
        <br />
        <strong>Look at:</strong> how the squares go from blurry to detailed. <strong>What it means:</strong> each satellite could see smaller patches of the glow than the one before. <strong>Why it matters:</strong> the glow&rsquo;s tiny differences are real,
        and a sharper instrument shows more of them.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the maps made by each satellite, credited above. <em>Calculated here:</em> nothing. <em>Imagined for the question:</em> nothing. It carries no guess mark. (NASA&rsquo;s caption does not say
        that the three squares show the same patch of sky; NASA&rsquo;s LAMBDA graphic with the same layout does.)
      </figcaption>
    </figure>
  )
}
