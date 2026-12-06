import type { CSSProperties, ReactNode } from 'react'

// Evidence and Imagination, Experiment 5, audit (Gravity 7 pass), Stage 1: five credited pictures.
// Wording: docs/audit/evidence-and-imagination/05-draft-wording.md, section G5 (owner's "all defaults", 2026-12-05).
// All five are from Wikimedia Commons. Licence, credit and NASA's own description were read from each file's Commons data on 2026-12-05 (the API, not a summary): all five are marked "Public domain" and credited to NASA,
// JPL or NASA/SDO/AIA. NASA's usage page (nasa.gov/nasa-brand-center/images-and-media) says its content is generally not subject to copyright in the United States and asks that NASA be acknowledged as the source.
// Each file was resized (longest side 900 to 1200 pixels) and re-encoded as JPEG, with no other change. Each was viewed on 2026-12-05; the alt text describes what was seen.
//  - Goldstone: NASA's caption (GRIN, GPN-2000-000506): three 34 m (110 ft) beam waveguide antennas at the Goldstone Deep Space Communications Complex, Mojave Desert, California.
//  - Sun: NASA/SDO/AIA, 1 August 2010. NASA's own description on Commons is one word, "Flare", so the caption claims nothing more than false colour and that label.
//  - Venus: NASA/JPL PIA00257, Magellan radar mosaics on a computer-simulated globe, simulated colour based on Venera 13 and 14 colour images.
//  - Cassini: NASA/JPL artist's concept of the Saturn Orbit Insertion burn (the file's date is 11 December 2002, a release date; no year of the event is printed).
//  - Viking 2: NASA self-portrait of the lander on Utopia Planitia; NASA says the circular structure on top is the high-gain antenna, pointed at the Earth. Shown only after the run (CLAUDE.md §12).
// None of the pictures shows or hints at any result of the experiment. Nothing is white (CLAUDE.md §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

const NASA_USAGE = 'https://www.nasa.gov/nasa-brand-center/images-and-media/'

function Figure({
  file,
  alt,
  width,
  height,
  commons,
  credit,
  title,
  source,
  children,
}: {
  file: string
  alt: string
  width: number
  height: number
  commons: string
  credit: string
  title: string
  source: ReactNode
  children: ReactNode
}) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-sun-delay/${file}`}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>{title}</strong>{' '}
        <em>
          Credit: {credit}. Public domain, via <ExternalLink href={commons}>Wikimedia Commons</ExternalLink> (see <ExternalLink href={NASA_USAGE}>NASA’s usage guidelines</ExternalLink>). Resized, with no other change.
        </em>
        <br />
        {children}
        <br />
        <strong>Where the real picture comes from.</strong> {source}
      </figcaption>
    </figure>
  )
}

export function SunDelayGoldstoneFigure() {
  return (
    <Figure
      file="goldstone-dishes.jpg"
      alt="Three large white radio dishes, each on a white support tower, stand on a flat, dry, brown desert plain with low hills and a deep blue sky behind. Smaller dishes and buildings stand farther back. A curved road runs round the nearest dish."
      width={1200}
      height={802}
      commons="https://commons.wikimedia.org/wiki/File:Goldstone_Deep_Space_Communication_Complex_-_GPN-2000-000506.jpg"
      credit="NASA"
      title="Radio dishes in the Mojave Desert, California."
      source={<><em>Photographed</em> by NASA. It is not a measurement and gives no number.</>}
    >
      These are three dishes at NASA’s Goldstone Deep Space Communications Complex. NASA’s caption gives each as 34 metres (110 feet) across. Dishes like these send radio signals to spacecraft and listen for the reply, as the radar in the paragraph above does.
    </Figure>
  )
}

export function SunDelaySunFigure() {
  return (
    <Figure
      file="sun-sdo-2010-08-01.jpg"
      alt="The Sun as a round ball, shown in blue, green and gold false colours on a black background. Bright, curling arcs of glowing gas rise from the surface at the left, and a hazy glow surrounds the whole disc."
      width={1000}
      height={890}
      commons="https://commons.wikimedia.org/wiki/File:Sun_-_August_1,_2010.jpg"
      credit="NASA/SDO/AIA"
      title="The Sun, seen in extreme ultraviolet light on 1 August 2010."
      source={<><em>Recorded</em> by NASA’s Solar Dynamics Observatory, with colours added. It is not a measurement of anything on this page.</>}
    >
      The picture is from NASA’s Solar Dynamics Observatory, a spacecraft that watches the Sun all the time. Extreme ultraviolet light is invisible to our eyes, so the colours were added to show it. NASA’s own label for this picture is “Flare”. It is here to show the Sun, which the question is about. It gives no number.
    </Figure>
  )
}

export function SunDelayVenusFigure() {
  return (
    <Figure
      file="venus-magellan-radar.jpg"
      alt="A round globe of Venus in orange and brown on a black background. Its surface shows mottled ridges, plains and rounded features. Faint vertical strips, where the map was pieced together, run down the globe."
      width={900}
      height={900}
      commons="https://commons.wikimedia.org/wiki/File:PIA00257_Venus_(Computer_Simulated_Global_View_Centered_at_0_Degrees_East_Longitude).jpg"
      credit="NASA/JPL"
      title="Venus, mapped by radar."
      source={<><em>Measured</em> by radar on NASA’s Magellan spacecraft, put together on a computer-made globe, with colours <em>simulated</em>. It plays no part in this page’s calculation.</>}
    >
      NASA’s Magellan spacecraft mapped Venus with radar, because thick clouds hide the surface from ordinary cameras. NASA says the radar maps were laid onto a computer-made globe and that the colours were simulated, based on colour pictures from the Soviet Venera 13 and 14 landers. This is not the trip in this experiment, which is a pulse sent from the Earth, past the Sun, to Venus and back.
    </Figure>
  )
}

export function SunDelayCassiniFigure() {
  return (
    <Figure
      file="cassini-saturn-orbit-insertion.jpg"
      alt="An artist's picture of a gold-and-silver spacecraft with a large white dish and a long boom, firing a small blue-white flame from its engine. Behind it, the rings of Saturn sweep across the picture, and the orange-tan globe of Saturn fills the right edge, against a dark starry sky."
      width={1200}
      height={800}
      commons="https://commons.wikimedia.org/wiki/File:Cassini_Saturn_Orbit_Insertion.jpg"
      credit="NASA/JPL"
      title="The Cassini spacecraft at Saturn, in an artist’s picture."
      source={<><em>Drawn</em> by an artist for NASA/JPL. It is not a photograph.</>}
    >
      NASA describes this as an artist’s concept of Cassini just after its main engine began firing, so that Saturn’s gravity could capture it into orbit. It is a drawing, not a photograph. The test of 2002 that this page names was made earlier, while Cassini was still on its way to Saturn.
    </Figure>
  )
}

export function SunDelayVikingFigure() {
  return (
    <Figure
      file="viking-2-lander.jpg"
      alt="A pinkish-brown picture taken from a lander on Mars. A field of dark rocks stretches to a low horizon under a pale pink sky. In the foreground are parts of the lander: a white round dish on a post, colour-chart squares, pipes, and part of the American flag at the lower left."
      width={1200}
      height={947}
      commons="https://commons.wikimedia.org/wiki/File:Viking2lander1.jpg"
      credit="NASA"
      title="The Viking 2 lander on Mars."
      source={<><em>Photographed</em> by the lander’s own camera for NASA. It shows no result of the test.</>}
    >
      NASA describes this as a self-portrait of Viking 2 on Mars’ Utopian Plain, with a boulder-strewn field to the horizon. NASA says the circular structure on top is the lander’s high-gain antenna, pointed at the Earth. The Viking landers took part in one of the tests listed in Table 3.
    </Figure>
  )
}
