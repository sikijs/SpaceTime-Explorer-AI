import type { CSSProperties } from 'react'
import { ExternalLink } from './TidalEffectExperiment'

// Relativity of Time and Motion, Experiment 10, added detail (Gravity 7 standard), interface part A: the introduction's hook and one credited photograph.
// Wording approved by the owner on 2026-12-07 ("all defaults"): docs/audit/relativity-of-time-and-motion/10-enrichment-draft-wording.md, sections 2
// (Option A) and 3.1.
//
// CLAUDE.md §12, the rule for this page: nothing here says which twin is younger, gives the Kelly brothers' clock result or gives a gap. NASA's two Twins
// Study pages (read 2026-12-07) say: Scott Kelly spent "340 days in space" aboard the International Space Station (March 2015 to March 2016) "while retired
// astronaut Mark Kelly, his identical twin, remained on Earth"; the study had "ten separate research teams" and looked at gene expression, the immune
// system, telomeres and the gut microbiome. Neither page mentions relativity or clocks.
//
// Picture (downloaded 2026-12-07 and viewed): kelly-twins.jpg, "Mark and Scott Kelly at the Johnson Space Center, Houston Texas.jpg" on Wikimedia Commons,
// by NASA/Robert Markowitz (NASA photo JSC2015-E-004209), taken 19 January 2015 per Commons, public domain as a work of NASA; the 1280 x 854 px copy that
// Commons serves, with no change by us. NASA's media guidelines (read 2026-12-07) allow educational use and ask that NASA be acknowledged as the source,
// without implying endorsement. WHAT I SAW when I looked at it: a posed portrait of two bald men in blue NASA flight jackets in front of a blue picture of the
// space station and Earth, with name patches reading "MARK KELLY CAPTAIN USN" (left) and "SCOTT KELLY" (right). The Commons description says they are
// speaking to news media outlets; the picture shows a portrait, not a press conference, so the caption claims only the names on the patches and Commons' date.
// Our own words, not from a read page: "gut bacteria, thinking and more" (our plain summary of NASA's list), "Not their bodies, their clocks" and the second
// paragraph.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const COMMONS_KELLY = 'https://commons.wikimedia.org/wiki/File:Mark_and_Scott_Kelly_at_the_Johnson_Space_Center,_Houston_Texas.jpg'
const NASA_TWINS = 'https://www.nasa.gov/humans-in-space/twins-study/about/'

export function TwinHook() {
  return (
    <div
      data-testid="twin-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>Two twins, one year apart</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>In 2015, NASA sent one twin to space and kept the other at home.</strong> Scott Kelly spent 340 days aboard the International Space
        Station. His identical twin, Mark, also an astronaut, stayed on Earth. NASA&rsquo;s scientists compared the two to see what a year in space does to a
        body: ten research teams, looking at genes, gut bacteria, thinking and more.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>Here is a different question about twins like these.</strong> If one goes away and comes back, are they still exactly the same age? Not their
        bodies, their clocks. This chapter asks you to guess.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: NASA&rsquo;s &ldquo;About the Twins Study&rdquo; page. As of December 2026.
      </p>
    </div>
  )
}

export function KellyFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-twin-paradox/kelly-twins.jpg`}
        alt="Two identical-looking bald men in blue NASA flight jackets, standing side by side in front of a blue picture of the space station and Earth. The name patches read Mark Kelly, Captain USN, on the left and Scott Kelly on the right."
        width={1280}
        height={854}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>Identical twin astronauts Mark Kelly (left) and Scott Kelly (right).</strong>{' '}
        <em>
          Photo: NASA/Robert Markowitz, public domain, via <ExternalLink href={COMMONS_KELLY}>Wikimedia Commons</ExternalLink>, which dates it 19 January 2015,
          before Scott&rsquo;s year on the station. NASA is the source; no endorsement is implied. The copy Commons serves (1,280 pixels wide), with no change by us.
        </em>
        <br />
        &bull; <strong>Why it is here:</strong> they are the real twins of the opening. NASA&rsquo;s own page about the study is{' '}
        <ExternalLink href={NASA_TWINS}>here</ExternalLink>; it says nothing about clocks.
        <br />
        <strong>Where the real picture comes from.</strong> A <em>photograph</em> by a NASA photographer. Who is who is from the name patches in the picture.
        Nothing in the picture is a result of this page.
      </figcaption>
    </figure>
  )
}
