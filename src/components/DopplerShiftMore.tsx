import type { CSSProperties, ReactNode } from 'react'
import {
  BOTERMANN_FREQUENCY_ACCURACY_PPB,
  BOTERMANN_ION_SPEED_FRACTION,
  BOTERMANN_TIME_DILATION_PRECISION_PPB,
  SS433_JET_SPEED_FRACTION,
  aheadBehindFactorProduct,
  crossingShiftFraction,
  crossingShiftSpeedKmPerS,
  frequencyFactorOf,
  smallSpeedSidewaysShift,
} from '../physics/dopplerShift'
import { Ext, linkItem } from './EnergyMomentumIntro'

// Spacetime Geometry 8, added detail (2 December 2026; wording: docs/audit/spacetime-geometry/08-enrichment-draft-wording.md, approved by the owner the same day):
// tutor points 9 to 13, one real picture, a source note and a "Going further" list. All of it comes after the tutor's explanation (§12). Every number comes from
// src/physics/dopplerShift.ts. Pages were read on 2 December 2026 (Botermann's abstract and Fabrika's section 2.2 only).

const paragraphStyle: CSSProperties = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }
const captionStyle: CSSProperties = { fontSize: '0.8125rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem' }

export const SS433_IMAGE = `${import.meta.env.BASE_URL}images/spacetime-doppler/ss433-chandra-composite-heasarc.jpg`

const f = (value: number, digits: number) => value.toFixed(digits)

function Point({ children }: { children: ReactNode }) {
  return <p style={paragraphStyle}>{children}</p>
}

export function MoreOnDoppler() {
  const beta = BOTERMANN_ION_SPEED_FRACTION
  const gamma = frequencyFactorOf(90, beta) // 1 ÷ D at this speed
  const ahead = frequencyFactorOf(0, beta)
  const behind = frequencyFactorOf(180, beta)
  const product = aheadBehindFactorProduct(beta)
  const productEveryday = aheadBehindFactorProduct(beta, false)
  const crossing = crossingShiftFraction(SS433_JET_SPEED_FRACTION)
  const crossingKm = crossingShiftSpeedKmPerS(SS433_JET_SPEED_FRACTION)
  const gammaSs433 = 1 + crossing
  const crossingKmText = (Math.round(crossingKm / 100) * 100).toLocaleString('en-US') // to the nearest hundred
  const small = smallSpeedSidewaysShift(29.78)
  return (
    <div>
      <Point>
        <strong>9. A laboratory test of the extra factor.</strong> Is the factor D, from the traveler's slow clock, real? A laboratory has tested it. In 2014 a team (Botermann and others, in{' '}
        <em>Physical Review Letters</em>) kept lithium ions moving at β = {beta} in a storage ring at Darmstadt and shone two lasers at them, one along the ions' motion and one against it. Their
        abstract says the frequencies were "measured with an accuracy of &lt; {BOTERMANN_FREQUENCY_ACCURACY_PPB} ppb" (parts per billion) and that the test verifies "the Special Relativity relation between the
        time dilation factor gamma and the velocity beta to within {BOTERMANN_TIME_DILATION_PRECISION_PPB} ppb". It is a test of the same kind as Ives and Stilwell's of 1938 (their abstract calls it
        "Ives-Stilwell-type"; I have not read the 1938 paper), with lasers ahead and behind, not sideways. <strong>A worked check with this page's rule.</strong> At β = {beta}, γ = 1 ÷ D ={' '}
        {f(gamma, 4)}. The light from the laser ahead is shifted up by (1 + β) ÷ D = <strong>{f(ahead, 4)}</strong>, and the light from the laser behind is shifted down by (1 − β) ÷ D ={' '}
        <strong>{f(behind, 4)}</strong>. Multiply them: {f(ahead, 4)} × {f(behind, 4)} = <strong>{f(product, 4)}</strong>. Without D, the everyday rule gives (1 + β)(1 − β) ={' '}
        <strong>{f(productEveryday, 3)}</strong>, which is {f((1 - productEveryday) * 100, 0)} percent away. (Our arithmetic.) <strong>What this means.</strong> The measurement agrees with the extra
        factor to a few parts in a billion. <strong>Why it matters.</strong> The star seen as bluer or redder than the everyday rule says, in this chapter, is not a hypothesis: it is what the laboratory
        finds.
      </Point>

      <Point>
        <strong>10. A real object with both: SS 433.</strong> NASA's HEASARC says of this star system: "The jet pointing towards us produces highly blueshifted emission, and the jet pointed away from us
        produces highly redshifted emission." NRAO found that the jets move at "about a quarter of the speed of light" and that "the actual speed varies between 24 percent to 28 percent of light speed",
        and that the wobble makes them "trace a corkscrew in the sky every 162 days". A published review (Fabrika, 2004) uses β = {SS433_JET_SPEED_FRACTION} (from Eikenberry and others, 2001) and says that when
        the jets cross our line of sight the lines are still shifted: "This is due to the well known transverse Doppler effect, or time dilation", written there as "the jet radial velocities are Vr±/c = γ − 1".{' '}
        <strong>A worked check.</strong> This page's sideways star was shifted by 1 ÷ D = γ. Here the source moves instead of the traveler, and when a jet moves exactly across our line of sight its light is
        stretched by the same γ. At β = {SS433_JET_SPEED_FRACTION}, γ = {f(gammaSs433, 4)}, so γ − 1 = <strong>{f(crossing, 4)}</strong>, which is a shift as if the jet were moving away at about{' '}
        <strong>{crossingKmText} km/s</strong>. (Our arithmetic; the review gives the formula but not this number.){' '}
        <strong>What this means.</strong> One real star has both of this page's results at once: blue ahead, red behind, and a leftover red shift where the everyday rule says there should be none.{' '}
        <strong>Why it matters.</strong> It is the sideways star of Prediction 1, found in the sky.
      </Point>

      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={SS433_IMAGE}
          alt="At the top left, a green X-ray image with two bright yellow-orange blobs, labelled Chandra X-ray. Below it, an artist's picture on black: a blue star above a small disk, two narrow white jets going left and right, a blue circular arrow for the wobble, a dashed white line, and an arrow labelled To Earth."
          width={650}
          height={620}
          style={{ width: '100%', maxWidth: '520px', height: 'auto', borderRadius: '6px', display: 'block' }}
        />
        <figcaption style={captionStyle}>
          <p style={{ margin: '0.25rem 0' }}>
            <strong>How to read this picture.</strong> At the top left is a real X-ray image from the Chandra X-ray Observatory, taken on 10 December 2001 and 6.5 arcseconds on a side. Chandra's page says it shows
            "two high speed lobes of 50 million degree gas 5 trillion kilometers apart on opposite sides of a binary black hole system". Below it is an <strong>artist's picture</strong>, not a photograph: a
            star (the blue ball) and a black hole with a disk of hot matter, two narrow jets going out in opposite directions, a blue circular arrow showing that the jets wobble (precess) from one extreme to
            the other, a dashed line showing the other extreme, and an arrow marked "To Earth". The system is about 16,000 light-years away.
          </p>
          <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
            <li>
              <strong>Look at</strong> the two jets going out in opposite directions in the drawing, and the arrow "To Earth". <strong>What it means:</strong> as the wobble tilts the jets, one points a little
              toward us and the other a little away, so one gives blue-shifted light and the other red-shifted. <strong>Why it matters:</strong> each jet's color depends on its direction to us, as on this page's
              color bar. (That one is tilted toward us and the other away follows from HEASARC's sentence above; the drawing itself does not mark which is which.)
            </li>
            <li>
              <strong>Look at</strong> the two bright lobes in the X-ray inset. <strong>What it means:</strong> hot gas far from the black hole, at the ends of the jets. <strong>Why it matters:</strong> it is the
              jets' own light, in X-rays, and the Doppler shift in the lines is how astronomers found their speed.
            </li>
          </ul>
          <p style={{ margin: '0.25rem 0 0' }}>
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the X-ray inset, by the Chandra X-ray Observatory. <em>Calculated here:</em> nothing in the picture. <em>Imagined:</em> the
            lower drawing, an artist's depiction. Credit as Chandra gives it: "NASA/CXC/U.Amsterdam/S.Migliari et al."; Chandra's image-use page says that "no claim to copyright is being asserted and the
            material may be used in accordance with NASA guidelines". It carries no guess mark.
          </p>
        </figcaption>
      </figure>

      <Point>
        <strong>11. The same shift as a tool.</strong> The Doppler shift is also how engineers and astronomers measure speed. NASA's Deep Space Network page says it finds how fast a spacecraft is going "by
        measuring changes in the spacecraft's radio signal frequency", which "is made possible by the Doppler effect". NASA's exoplanet page says that a planet's pull makes a star wobble, and that "the
        wavelengths of starlight are alternately squeezed and stretched": "The wobble method measures changes in a star's 'radial velocity.'" (Neither page gives a speed, so none is stated.){' '}
        <strong>A worked check.</strong> These speeds are small, so the everyday rule is excellent. For Earth's 29.78 km/s the traveler's extra factor differs from 1 by (v/c)² ÷ 2 ={' '}
        <strong>{(small * 1e9).toFixed(1)} × 10⁻⁹</strong>, a few parts in a billion. (Our arithmetic.) <strong>What this means.</strong> At everyday speeds the extra factor D is far too small to matter.{' '}
        <strong>Why it matters.</strong> It is why the siren's rule works so well for sound and spacecraft, and why this chapter had to use a speed like 0.6c to show D.
      </Point>

      <Point>
        <strong>12. How sure are we, and what is still open.</strong> What is firm: the Botermann test (a published paper; its abstract was read), the SS 433 observations (HEASARC, NRAO) and the transverse
        Doppler explanation in Fabrika's review (one section was read in full; the rest of the review was not). What is our own arithmetic: the {f(ahead, 4)} and {f(behind, 4)}, the {f(productEveryday, 3)}, the
        γ − 1 = {f(crossing, 4)} and {crossingKmText} km/s, and the {(small * 1e9).toFixed(1)} × 10⁻⁹.{' '}
        <strong>Not read:</strong> Ives and Stilwell's 1938 paper, any Mössbauer test, Margon's papers on SS 433, the full text of the Botermann paper, and any plain official page that explains the sideways
        shift in simple words (none was found) or the slightly warmer microwave sky ahead of us (this page leaves it out). <strong>What this means.</strong> The effect is well tested; some figures are ours.{' '}
        <strong>Why it matters.</strong> A careful reader says which is which.
      </Point>

      <Point>
        <strong>13. Where next?</strong> Spacetime Geometry 9, "The traveler's whole sky", puts direction, color and brightness together for the same traveler.
      </Point>

      <p style={{ ...paragraphStyle, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        <strong>Source note.</strong> Our own words, not from a page: the worked checks, the {f(ahead, 4)}, {f(behind, 4)}, {f(productEveryday, 3)}, {f(crossing, 4)} and{' '}
        {crossingKmText} km/s and {(small * 1e9).toFixed(1)} × 10⁻⁹, the sentences that tie each
        source to this page, the siren, the car-and-rain and stadium comparisons, the speed of light, the right angle of the fields, and the other items marked in earlier points. Figures and quotations from the
        Botermann abstract, HEASARC, NRAO, Fabrika's review, Chandra and NASA were read on 2 December 2026 (Fabrika's section 2.2 only; Botermann's abstract only). <strong>Not read:</strong> Ives and Stilwell
        1938, a Mössbauer test, Margon's papers, a plain page on the sideways shift, the cosmic microwave background's dipole, and NASA's brand guidelines.
      </p>

      <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <h4 style={{ margin: '0 0 0.5rem' }}>Going further</h4>
        <ul style={{ marginTop: 0, paddingLeft: '1.25rem' }}>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/abs/1409.7951">Botermann and others, "Test of Time Dilation Using Stored Li⁺ Ions as Clocks at Relativistic Speed"</Ext> (<em>Physical Review Letters</em> 113,
            120405, 2014; the arXiv abstract): the laboratory test. Written for physicists.
          </li>
          <li style={linkItem}>
            <Ext href="https://heasarc.gsfc.nasa.gov/docs/objects/heapow/archive/compact_objects/ss433_chandra.html">NASA HEASARC, "Coming and Going in X-rays"</Ext> (last modified 26 February 2024): the star that
            shows blue and red shifts at once, and the Chandra picture.
          </li>
          <li style={linkItem}>
            <Ext href="http://chandra.harvard.edu/photo/2002/0214/index.html">Chandra photo album, "SS 433"</Ext> (11 December 2002): the X-ray image, its credit and what it shows.
          </li>
          <li style={linkItem}>
            <Ext href="http://www.nrao.edu/pr/2004/ss433corkscrew/">NRAO, "Gigantic Cosmic Corkscrew Reveals New Details About Mysterious Microquasar"</Ext> (26 October 2004): the jets' speed and their
            corkscrew.
          </li>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/abs/astro-ph/0603390">Fabrika, "The jets and supercritical accretion disk in SS433"</Ext> (<em>Astrophysics and Space Physics Reviews</em> 12, 2004; the arXiv page): the
            transverse Doppler explanation. A long review for specialists.
          </li>
          <li style={linkItem}>
            <Ext href="https://www.nasa.gov/communicating-with-missions/dsn/">NASA, "Deep Space Network"</Ext> (last updated 15 October 2026): how spacecraft speed is found from the radio signal.
          </li>
          <li style={linkItem}>
            <Ext href="https://science.nasa.gov/exoplanets/how-we-find-and-characterize/">NASA Science, "How We Find and Classify Exoplanets"</Ext> (last updated 14 September 2026): the wobble method.
          </li>
        </ul>
      </div>
    </div>
  )
}
