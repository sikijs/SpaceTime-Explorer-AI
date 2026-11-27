import { realOrbitNumbers } from '../physics/orbitExperiment'

// Gravity and Curved Spacetime, Experiment 6: the picture under the tutor's point 8, added in the "added detail" pass
// (docs/audit/gravity-and-curved-spacetime/06-enrichment-draft-wording.md, approved by the owner on 2026-11-27). It is ESO's chart of the
// orbit of the interstellar object ʻOumuamua, shown unchanged with its credit. ESO licenses its images under Creative Commons
// Attribution 4.0 if the credit is clear and visible (ESO's copyright page, read 2026-11-27). The chart was viewed and zoomed before the
// caption was written. It is drawn in perspective, so the caption states no distance from the Sun (neither NASA nor ESO gives one).

const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', color: '#333', lineHeight: '1.6' } as const

export function OumuamuaOrbitFigure() {
  const n = realOrbitNumbers()
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${import.meta.env.BASE_URL}images/gravity-orbits/eso1737c-oumuamua-orbit.jpg`}
        alt="A chart of the solar system seen at a slant. Blue ovals are the orbits of the planets from Mercury out to Neptune. A white dashed line comes in from the top, swings past the Sun and leaves at the upper right. A magnified view of the inner solar system, ringed in orange, marks where the object was when it was found."
        width={1280}
        height={1293}
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The path of an object that came from another star.</strong> <em>Image: ESO/K. Meech et al., ESO (&ldquo;The Orbit of
        &lsquo;Oumuamua&rdquo;, eso1737c; licensed CC BY 4.0). A diagram, not a photograph. Shown unchanged.</em>
        <br />
        <strong>How to read this diagram.</strong>
        <br />
        &bull; <strong>The blue ovals</strong> are the orbits of the planets, each labelled. The big picture shows the whole solar system out
        to Neptune. <strong>The orange ring</strong> around the lower picture marks a magnified view of the inner solar system, from Mercury
        to Mars.
        <br />
        &bull; <strong>The white dashed line</strong> is the path of &lsquo;Oumuamua, which the chart calls &ldquo;1I/2017 U1&rdquo;. The
        arrows show the way it moved: in from the top, past the Sun, and out to the upper right. <strong>The dot</strong> in the magnified
        view is where it was when it was found, on 19 October 2017.
        <br />
        &bull; <strong>This white is ESO&rsquo;s own colour for the path.</strong> On this site&rsquo;s own drawings, white means your guess.
        This is not your guess, and it carries no guess mark.
        <br />
        <strong>Look at:</strong> the path of &lsquo;Oumuamua against the blue ovals. <strong>What it means:</strong> the planets&rsquo;
        orbits are closed ovals that come back round, but the path of &lsquo;Oumuamua is an open curve that comes in once and leaves.{' '}
        <strong>Why it matters:</strong> it is a real example of this page&rsquo;s third kind of path. Gravity bent it as it passed the Sun,
        but the object was going too fast to be pulled back.
        <br />
        <strong>Look at:</strong> where the dashed line crosses the inner blue ovals, close to the Sun, in the magnified view.{' '}
        <strong>What it means:</strong> the path swings in past the Sun, across the orbits of the inner planets, and then goes back out the
        other side. <strong>Why it matters:</strong> the closer a path passes to a mass, the faster the object moves there, which is why NASA
        gives {n.oumuamuaClosestKmPerSecond} kilometres a second at its closest to the Sun and only {n.oumuamuaOutboundKmPerSecond} on the way
        out. It was still not slowed enough to be held.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> the positions of &lsquo;Oumuamua, by astronomers (it was found
        by the Pan-STARRS telescope on 19 October 2017). <em>Calculated:</em> the orbit and the planets&rsquo; orbits, by ESO from those
        measurements. It is not a photograph, and it carries no guess mark.
      </figcaption>
    </figure>
  )
}
