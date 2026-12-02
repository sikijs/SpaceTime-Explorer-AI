import type { CSSProperties, ReactNode } from 'react'
import {
  ASSUMED_SPECTRAL_SLOPE,
  VAN_KERKWIJK_RADIAL_VELOCITY_ACCURACY_KM_PER_S,
  brightnessFactorOf,
  movingStarBrightnessChange,
} from '../physics/travelerSky'
import { Ext, linkItem } from './EnergyMomentumIntro'

// Spacetime Geometry 9, added detail (2 December 2026; wording: docs/audit/spacetime-geometry/09-enrichment-draft-wording.md, approved by the owner the same day): tutor
// points 8 to 13, one real picture, a source note and a "Going further" list. All of it comes after the tutor's explanation (§12). Every number comes from
// src/physics/travelerSky.ts. Pages were read on 2 December 2026 (the Kepler and beaming papers as abstracts only; Einstein's sections 7 and 8 in raw text).

const paragraphStyle: CSSProperties = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }
const captionStyle: CSSProperties = { fontSize: '0.8125rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem' }

export const GAIA_ALL_SKY_IMAGE = `${import.meta.env.BASE_URL}images/spacetime-traveler-sky/gaia-edr3-all-sky-colour-esa.jpg`

const f = (value: number, digits: number) => value.toFixed(digits)

function Point({ children }: { children: ReactNode }) {
  return <p style={paragraphStyle}>{children}</p>
}

export function MoreOnTravelerSky() {
  const ahead06 = brightnessFactorOf(0, 0.6)
  const behind06 = brightnessFactorOf(180, 0.6)
  const aheadNearC = brightnessFactorOf(0, 0.99999)
  const ahead099 = brightnessFactorOf(0, 0.99)
  const movingStar = movingStarBrightnessChange(10, ASSUMED_SPECTRAL_SLOPE)
  return (
    <div>
      <Point>
        <strong>8. Einstein, in his own words.</strong> The three effects in this chapter, direction, color and brightness, were all in Einstein's 1905 paper. About brightness he wrote, at the end of his
        section 7: "It follows from these results that to an observer approaching a source of light with the velocity c, this source of light must appear of infinite intensity." And in section 8: "It is
        remarkable that the energy and the frequency of a light complex vary with the state of motion of the observer in accordance with the same law." That is this page's rule in his words: the color's
        factor and the energy's factor are one and the same, so the brightness factor is its square, and a star is brighter exactly when it is bluer. <strong>A worked check with this page's rule.</strong> At
        0.6c, straight ahead, ((1 + β) ÷ D)² = (1.6 ÷ 0.8)² = <strong>{f(ahead06, 2)}</strong>, which is the same as (1 + β) ÷ (1 − β) = 1.6 ÷ 0.4 = <strong>{f((1 + 0.6) / (1 - 0.6), 2)}</strong>.
        Straight behind it is <strong>{f(behind06, 2)}</strong>. As the speed gets closer to c, the factor ahead grows without limit (above {Math.floor(aheadNearC / 1e5) * 100},000 at 0.99999c), which is
        Einstein's "infinite intensity". (Our arithmetic; his equations are shown as pictures in the copy read, so none is copied here.) <strong>What this means.</strong> The brightness rule is not an
        add-on: it is part of the same calculation. <strong>Why it matters.</strong> It is why one rule gives you direction, color and brightness together.
      </Point>

      <Point>
        <strong>9. A real star that brightens as it comes toward us.</strong> Real stars change brightness as they move. In 2010 van Kerkwijk and others, using the Kepler space telescope, found that the star
        in the system KOI 74 brightens and dims as it orbits, "due to Doppler boosting", strongly enough that they could "infer a radial velocity amplitude accurate to{' '}
        {VAN_KERKWIJK_RADIAL_VELOCITY_ACCURACY_KM_PER_S} km/s", which they say is "the first time a radial-velocity curve has been measured photometrically". Faigler and Mazeh (2011) describe it as "the
        increase (decrease) of the brightness of any light source approaching (receding from) the observer", and say Kepler's light curves can show changes "as small as one part in 10,000 of the stellar
        flux". Zucker, Mazeh and Alexander had predicted such "beaming binaries" in 2007. <strong>A caution.</strong> This page's traveler moves past stars that stand still. In a binary star it is the star
        that moves, and a moving star also throws its light toward its direction of motion (the chapter "Where is the star?" described this for a fast source), so the formula is not this page's. Loeb and
        Gaudi (2003) give the size as (3 − α) K ÷ c, where K is the star's speed along the line of sight and α is a number describing how the star's light is spread over colors; at the same small speed this
        page's traveler gets 2 β. (That the two formulas differ for this reason is our explanation; the abstract gives only the formula.) <strong>A worked check.</strong> Take (3 − α) as 3 (our assumption).
        A star moving toward and away at K = 10 km/s changes by about 3 × 10 ÷ 299,792 = <strong>{(movingStar * 1e4).toFixed(1)} × 10⁻⁴</strong>, one part in 10,000. (Our arithmetic.){' '}
        <strong>What this means.</strong> A star's own motion at 10 km/s makes it brighter and dimmer by about one part in ten thousand, small but measurable. <strong>Why it matters.</strong> It is a real
        measurement that a source moving toward you looks brighter, with the same two causes as this page (photons arrive more often, and each has more energy) plus the throwing-forward.
      </Point>

      <Point>
        <strong>10. A real jet pointed at us.</strong> NASA's Fermi pages say: "AGN with jets that are coincidentally pointed at the Earth are extremely bright at all wavelengths from radio to gamma rays, due
        to Doppler beaming. These types of AGN are known as blazars." (NASA's page gives no number and does not explain the beaming.) <strong>What this means.</strong> A jet moving close to the speed of
        light, pointed nearly at us, is far brighter than the same jet seen from the side. <strong>Why it matters.</strong> It is the same effect as this page's star straight ahead ({f(ahead099, 0)} times
        brighter for the traveler at 0.99c), in a real object, though a jet is a moving source, so its brightening depends on its speed and angle by a different formula.
      </Point>

      <Point>
        <strong>11. The real sky, from the lab.</strong> The picture below is a real map of the whole sky, with the lab at its centre, in the sense that it is the sky as seen from our own Sun.
      </Point>

      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={GAIA_ALL_SKY_IMAGE}
          alt="An oval map of the whole sky on a black background: a bright horizontal band across the middle with a warm, bright core and dark dust lanes, a faint blue-grey glow above and below it, and two small bright patches at the lower right."
          width={1400}
          height={700}
          style={{ width: '100%', maxWidth: '700px', height: 'auto', borderRadius: '6px', display: 'block' }}
        />
        <figcaption style={captionStyle}>
          <p style={{ margin: '0.25rem 0' }}>
            <strong>How to read this picture.</strong> It is a real map made from data from "more than 1.8 billion stars", observed by ESA's Gaia satellite. The whole sky is flattened into an oval. ESA says it
            shows "the total brightness and colour of stars": "Brighter regions represent denser concentrations of bright stars", and the colour comes from the blue and red light Gaia recorded in each patch of sky.
          </p>
          <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
            <li>
              <strong>Look at</strong> the bright band across the middle. <strong>What it means:</strong> ESA says it is "the plane of our Milky Way galaxy", with the galaxy's centre bright and crowded in the
              middle, and dark patches that are clouds of gas and dust. <strong>Why it matters:</strong> the lab's real sky is not an even ring of 24 stars, as in this page's pictures: stars are crowded in some
              directions and not in others, with their own colors and brightnesses.
            </li>
            <li>
              <strong>Look at</strong> the colors and the bright and dark patches. <strong>What it means:</strong> every patch has a direction, a color and a brightness. <strong>Why it matters:</strong> these
              are the three things this chapter changes for a traveler: a traveler's version of this map would be bunched toward the direction of travel, bluer and brighter ahead and redder and dimmer behind, by
              the factors you measured. (That last sentence is the chapter's result applied to this picture, our wording; nothing like it was computed for the map.)
            </li>
          </ul>
          <p style={{ margin: '0.25rem 0 0' }}>
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the stars' light, by the Gaia satellite, combined into this map by the Gaia team (credit "ESA/Gaia/DPAC; CC BY-SA 3.0 IGO.
            Acknowledgement: A. Moitinho"; ESA's page of 3 December 2020; the licence is the one stated on that page). <em>Calculated here:</em> nothing in the picture. <em>Imagined:</em> nothing. This copy was
            reduced in size, from a 2000 by 1000 pixel PNG to a 1400 by 700 pixel JPEG, and nothing else was changed. It carries no guess mark.
          </p>
        </figcaption>
      </figure>

      <Point>
        <strong>12. How sure are we, and what is still open.</strong> What is firm: Einstein's 1905 statements (read in full in Fourmilab's copy), the Kepler beaming results (published papers; their abstracts
        were read) and NASA's statement about blazars. What is our own arithmetic: the {f(ahead06, 2)} and {f(behind06, 2)}, the {Math.floor(aheadNearC / 1e5) * 100},000 at 0.99999c, the{' '}
        {(movingStar * 1e4).toFixed(1)} × 10⁻⁴ (with (3 − α) assumed to be 3) and the reason the moving-star formula differs. <strong>Not read:</strong> the full text of the Kepler and Loeb and Gaudi papers,
        a plain official page that says "brightness is the number of photons each second times the energy of each" (DOE's page says only that intensity is tied to the number of photons, for the photoelectric
        effect), and any visualisation of what a fast traveler sees. <strong>What this means.</strong> The effect is measured; some figures are ours. <strong>Why it matters.</strong> A careful reader says which
        is which.
      </Point>

      <Point>
        <strong>13. Where next?</strong> Spacetime Geometry 10, "What does a fast cube look like?", asks what a fast object with a shape looks like.
      </Point>

      <p style={{ ...paragraphStyle, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        <strong>Source note.</strong> Our own words, not from a page: the worked checks, the {f(ahead06, 2)}, {f(behind06, 2)}, {(movingStar * 1e4).toFixed(1)} × 10⁻⁴ and the {Math.floor(aheadNearC / 1e5) * 100},000,
        the sentence that ties the Kepler stars to this page and the reason their formula differs, the sentence that applies the chapter to the Gaia map, the rain, tap and fire comparisons, and the items marked
        in earlier points. Quotations and figures from Einstein's paper (Fourmilab's copy, read in raw text), the Kepler and beaming papers (abstracts only), NASA Fermi and ESA were read on 2 December 2026. The
        photon facts in the introduction (E = h × frequency, Planck's constant, photons, thermal radiation) are now supported by the pages in "Going further". <strong>Not read:</strong> the full Kepler papers, a
        plain page for brightness as photons per second times energy each, the electromagnetic field as a field, photon versus heat, and any visualisation of a fast traveler's sky.
      </p>

      <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <h4 style={{ margin: '0 0 0.5rem' }}>Going further</h4>
        <ul style={{ marginTop: 0, paddingLeft: '1.25rem' }}>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/abs/1001.4539">van Kerkwijk and others, "Observations of Doppler Boosting in Kepler Lightcurves"</Ext> (<em>Astrophysical Journal</em> 715, 51, 2010; the arXiv abstract): the
            first star whose speed was found from its brightness. Written for physicists.
          </li>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/abs/1106.2713">Faigler and Mazeh, "Photometric detection of non-transiting short-period low-mass companions through the beaming, ellipsoidal and reflection effects in Kepler and CoRoT lightcurves"</Ext>{' '}
            (the arXiv abstract): the beaming effect in a sentence and how small it can be. Written for physicists.
          </li>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/abs/0708.2100">Zucker, Mazeh and Alexander, "Beaming Binaries - a New Observational Category of Photometric Binary Stars"</Ext> (<em>Astrophysical Journal</em> 670, 1326,
            2007; the arXiv abstract): the prediction. Written for physicists.
          </li>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/abs/astro-ph/0303212">Loeb and Gaudi, "Periodic Flux Variability of Stars due to the Reflex Doppler Effect Induced by Planetary Companions"</Ext> (the arXiv abstract): the
            formula (3 − α) K ÷ c. Written for physicists.
          </li>
          <li style={linkItem}>
            <Ext href="https://fermi.gsfc.nasa.gov/science/eteu/agn/">NASA Fermi, "Exploring Active Galactic Nuclei"</Ext> (page last updated 17 February 2016): blazars and Doppler beaming, in plain words.
          </li>
          <li style={linkItem}>
            <Ext href="https://www.energy.gov/science/doe-explainsphotons">DOE Office of Science, "DOE Explains... Photons"</Ext> (last updated 31 January 2024): what a photon is; that intensity is tied to the number
            of photons and color to each photon's energy.
          </li>
          <li style={linkItem}>
            <Ext href="https://imagine.gsfc.nasa.gov/science/toolbox/emspectrum2.html">NASA Imagine the Universe, "The Electromagnetic Spectrum" (advanced)</Ext> (page last updated 21 July 2017): E = h × ν and
            photons of different energies.
          </li>
          <li style={linkItem}>
            <Ext href="https://science.nasa.gov/ems/07_infraredwaves/">NASA Science, "Infrared Waves"</Ext> (last updated 3 August 2023): warm objects give off infrared and hot ones also give off visible light.
          </li>
          <li style={linkItem}>
            <Ext href="https://physics.nist.gov/cgi-bin/cuu/Value?h">NIST, "Planck constant"</Ext> (2022 CODATA): the exact value 6.626 070 15 × 10⁻³⁴ J Hz⁻¹. A table of numbers.
          </li>
          <li style={linkItem}>
            <Ext href="https://sci.esa.int/web/gaia/-/the-colour-of-the-sky-from-gaia-s-early-data-release-3">ESA, "The colour of the sky from Gaia's Early Data Release 3"</Ext> (3 December 2020): the picture, its
            credit and ESA's description.
          </li>
        </ul>
      </div>
    </div>
  )
}
