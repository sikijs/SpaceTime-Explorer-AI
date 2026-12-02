import type { CSSProperties, ReactNode } from 'react'
import {
  GAIA_SOLAR_ACCELERATION_KM_PER_S_PER_MYR,
  GAIA_SOLAR_ACCELERATION_M_PER_S2,
  GAIA_SOLAR_ACCELERATION_PROPER_MOTION_MICROARCSEC_PER_YEAR,
  PLANCK_CMB_SPEED_FRACTION,
  PLANCK_CMB_SPEED_KM_PER_S,
  PLANCK_MEASURED_SPEED_KM_PER_S,
  PLANCK_MEASURED_SPEED_STAT_ERROR_KM_PER_S,
  PLANCK_MEASURED_SPEED_SYST_ERROR_KM_PER_S,
  SECONDS_PER_YEAR,
  SPEED_OF_LIGHT_KM_PER_S,
  accelerationKmPerSPerMillionYears,
  sidewaysLightFromFastSourceDegrees,
  smallSpeedShiftArcseconds,
} from '../physics/aberration'
import { Ext, linkItem } from './EnergyMomentumIntro'
import { M87_JET_IMAGE } from './SeeingThePastTutor'

// Spacetime Geometry 7, added detail (2 December 2026; wording: docs/audit/spacetime-geometry/07-enrichment-draft-wording.md, approved by the owner the same
// day): tutor points 10 to 14, three real pictures, a source note and a "Going further" list. All of it comes after the tutor's explanation (§12). Every number
// comes from src/physics/aberration.ts. Pages were read on 2 December 2026; the Planck and Gaia papers as abstracts only, Einstein's section 7 in raw text.

const paragraphStyle: CSSProperties = { marginBottom: '1rem', fontSize: '0.95rem', color: '#333', lineHeight: '1.6' }
const captionStyle: CSSProperties = { fontSize: '0.8125rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem' }
const imageStyle: CSSProperties = { width: '100%', maxWidth: '640px', height: 'auto', borderRadius: '6px', display: 'block' }

const base = import.meta.env.BASE_URL
export const PLANCK_CMB_IMAGE = `${base}images/spacetime-aberration/planck-cmb-esa-2013.jpg`
export const GAIA_ACCELERATION_IMAGE = `${base}images/spacetime-aberration/gaia-edr3-acceleration-pattern-esa.png`

const f = (value: number, digits: number) => value.toFixed(digits)

function Point({ children }: { children: ReactNode }) {
  return <p style={paragraphStyle}>{children}</p>
}

export function MoreOnAberration() {
  const planckShift = smallSpeedShiftArcseconds(PLANCK_CMB_SPEED_KM_PER_S)
  const earthShift = smallSpeedShiftArcseconds(29.78)
  const gaiaPerYearMmPerS = GAIA_SOLAR_ACCELERATION_M_PER_S2 * SECONDS_PER_YEAR * 1000
  const gaiaPerMyr = accelerationKmPerSPerMillionYears(GAIA_SOLAR_ACCELERATION_M_PER_S2)
  return (
    <div>
      <Point>
        <strong>10. Aberration in the glow left from the early universe.</strong> Earth is not at rest in the sky. The faint glow left from the early universe, the cosmic microwave background, is
        seen from a place that moves. In 2013 the Planck satellite team reported that "our motion also modulates and aberrates the CMB temperature fluctuations", which they called "a first measurement" of
        this effect and "an order 0.1% effect". The speed they expect is v/c = {PLANCK_CMB_SPEED_FRACTION}, or {PLANCK_CMB_SPEED_KM_PER_S} km/s, and the speed they found from this effect was{' '}
        {PLANCK_MEASURED_SPEED_KM_PER_S} km/s, give or take {PLANCK_MEASURED_SPEED_STAT_ERROR_KM_PER_S} (statistical) and {PLANCK_MEASURED_SPEED_SYST_ERROR_KM_PER_S} (systematic).{' '}
        <strong>A worked check.</strong> For a star at right angles to the motion, the shift is about the speed divided by the speed of light, as an angle: {PLANCK_CMB_SPEED_KM_PER_S} ÷{' '}
        {SPEED_OF_LIGHT_KM_PER_S.toLocaleString('en-US', { maximumFractionDigits: 0 })} = {f(PLANCK_CMB_SPEED_KM_PER_S / SPEED_OF_LIGHT_KM_PER_S, 5)}, which is about{' '}
        <strong>{f(planckShift, 0)} arcseconds</strong>, or {f(planckShift / 60, 1)} arcminutes. Earth's own motion, 29.78 km/s, gave {f(earthShift, 1)} arcseconds on this page, so this is about{' '}
        <strong>{f(planckShift / earthShift, 0)} times</strong> as much. (Our arithmetic; Planck's abstract gives no shift in arcminutes.) <strong>What this means.</strong> Even at one part in a thousand
        of the speed of light, a sky pattern is shifted by a few arcminutes toward the direction of motion. <strong>Why it matters.</strong> It is the same rule you used, at a small speed, in a real map of
        the whole sky.
      </Point>

      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={PLANCK_CMB_IMAGE}
          alt="An oval map of the whole sky filled with tiny patches of blue and orange-red, which are very small differences in the temperature of the glow left from the early universe."
          width={1400}
          height={700}
          style={imageStyle}
        />
        <figcaption style={captionStyle}>
          <p style={{ margin: '0.25rem 0' }}>
            <strong>How to read this picture.</strong> It is a real map made by the Planck satellite, not a drawing made for this page. The whole sky is flattened into an oval. ESA's page says it shows "the
            anisotropies of the Cosmic microwave background", the oldest light in the Universe, from when it was 380 000 years old, and "tiny temperature fluctuations". The patches of different colour are
            those tiny differences in temperature. ESA's page does not say which colour is warmer, so this page does not either.
          </p>
          <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
            <li>
              <strong>Look at</strong> the pattern of patches. <strong>What it means:</strong> our motion shifts this whole pattern toward the direction we are moving, by at most about {f(planckShift, 0)}{' '}
              arcseconds ({f(planckShift / 60, 1)} arcminutes) on this page's arithmetic. That is far too small to see in the picture. <strong>Why it matters:</strong> Planck could detect it only because the
              map has so many patches to compare; it is the same rule as the traveler's sky, at one part in a thousand of the speed of light.
            </li>
          </ul>
          <p style={{ margin: '0.25rem 0 0' }}>
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the map, by the Planck satellite (credit "ESA and the Planck Collaboration"; ESA's image page "Planck CMB", 21 March 2013; the
            licence stated on that page is "CC BY-SA 3.0 IGO or ESA Standard Licence"). This copy was reduced in size, from 1920 by 960 to 1400 by 700 pixels, and nothing else was changed.{' '}
            <em>Calculated here:</em> nothing in the picture. <em>Imagined:</em> nothing. It carries no guess mark.
          </p>
        </figcaption>
      </figure>

      <Point>
        <strong>11. Using aberration to measure the Sun's motion.</strong> ESA's Gaia pages say: "aberration causes the positions of celestial objects to appear to move in the direction of the observer."
        Gaia's team removed the aberration caused by Gaia's own orbit around the Sun, which left the aberration caused by the Solar System's motion around the galaxy. In a 2021 paper they report that the
        Solar System's velocity is changing, an acceleration of ({f(GAIA_SOLAR_ACCELERATION_M_PER_S2 / 1e-10, 2)} ± 0.16) × 10⁻¹⁰ metres per second each second, or {GAIA_SOLAR_ACCELERATION_KM_PER_S_PER_MYR} ± 0.51
        km/s per million years, and a drift in the positions of distant quasars of {GAIA_SOLAR_ACCELERATION_PROPER_MOTION_MICROARCSEC_PER_YEAR} ± 0.35 millionths of an arcsecond a year. (That a changing
        velocity shows up as a slow drift is our wording of the idea; the paper measures the drift.) <strong>A worked check.</strong> {f(GAIA_SOLAR_ACCELERATION_M_PER_S2 / 1e-10, 2)} × 10⁻¹⁰ × 31,557,600 seconds
        in a year = {f(gaiaPerYearMmPerS / 1000, 4)} metres per second, about <strong>{f(gaiaPerYearMmPerS, 0)} millimetres per second</strong> more each year; a million years of that is{' '}
        <strong>{f(gaiaPerMyr, 1)} km/s</strong>, the paper's number. (Our arithmetic.) <strong>What this means.</strong> The shifts are so small that they are measured in millionths of an arcsecond.{' '}
        <strong>Why it matters.</strong> Aberration is not only a nuisance to remove; with a map this accurate, it measures how the Sun is moving.
      </Point>

      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={GAIA_ACCELERATION_IMAGE}
          alt="An oval map of the whole sky covered with small red arrows on a background shading from dark blue at the middle and the left and right edges to yellow in between. The arrows all point toward the middle of the map."
          width={1388}
          height={705}
          style={imageStyle}
        />
        <figcaption style={captionStyle}>
          <p style={{ margin: '0.25rem 0' }}>
            <strong>How to read this picture.</strong> It is a picture of a pattern, made from Gaia's measurement. The whole sky is flattened into an oval, with the centre of our galaxy in the middle. Each red arrow
            shows which way, and by how much, a distant quasar seems to drift across the sky each year because the Sun's velocity is changing. A longer arrow and a yellower background mean a larger drift; dark blue
            means a small one.
          </p>
          <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
            <li>
              <strong>Look at</strong> the direction of the arrows. <strong>What it means:</strong> they all point toward the middle of the map, near the centre of the galaxy, which is where the Sun's
              acceleration points (ESA: "within a few degrees from the Galactic Centre"). <strong>Why it matters:</strong> every quasar seems to drift toward the same place, as the aberration rule says it should.
            </li>
            <li>
              <strong>Look at</strong> the length of the arrows. <strong>What it means:</strong> the drift is largest, about {GAIA_SOLAR_ACCELERATION_PROPER_MOTION_MICROARCSEC_PER_YEAR} millionths of an arcsecond a
              year at most, in the yellow band, and smallest in the dark blue patches. <strong>Why it matters:</strong> the size of the pattern gives the size of the acceleration.
            </li>
          </ul>
          <p style={{ margin: '0.25rem 0 0' }}>
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the quasar positions, by the Gaia satellite, and the acceleration from them (Klioner and others, 2021). <em>Calculated here:</em>{' '}
            nothing on this page; the pattern was computed by the Gaia team from the measured acceleration (ESA calls it "the pattern of quasar proper motions due to the measured acceleration"), so the arrows are not
            individual quasars. <em>Imagined:</em> nothing. Credit "ESA/Gaia/DPAC - CC BY-SA 3.0 IGO" (Figure 2 of ESA's Gaia science-results page, 3 December 2020, made by Sergei Klioner, TU Dresden). It carries no
            guess mark.
          </p>
        </figcaption>
      </figure>

      <Point>
        <strong>12. A fast source of light: the same rule the other way round.</strong> So far the traveler moved and the stars stood still. The rule works just as well the other way. Light that a fast-moving
        source sends out sideways, as the source itself measures, leaves at an angle from its direction of motion given by cos θ = β. With this page's rule: at 0.6c that is{' '}
        <strong>{f(sidewaysLightFromFastSourceDegrees(0.6), 1)}°</strong> (the number from point 5), at 0.9c <strong>{f(sidewaysLightFromFastSourceDegrees(0.9), 1)}°</strong>, at 0.99c{' '}
        <strong>{f(sidewaysLightFromFastSourceDegrees(0.99), 1)}°</strong> and at 0.999c <strong>{f(sidewaysLightFromFastSourceDegrees(0.999), 1)}°</strong>. (Our arithmetic.) NASA says the jets of active
        galaxies "emerge at nearly the speed of light" and that "with blazars and quasars, we are looking down the jet". (NASA's page does not use the word "beaming"; the link between the two is our wording.){' '}
        <strong>What this means.</strong> The faster the source, the more of its light is squeezed toward its direction of motion. <strong>Why it matters.</strong> It is why a jet pointing nearly at us can be so
        bright, and it ties this chapter to the real jets of the chapter "What You See Is the Past".
      </Point>

      <figure style={{ margin: '1rem 0', padding: 0 }}>
        <img
          src={M87_JET_IMAGE}
          alt="A blue-toned close-up from Hubble of the centre of the galaxy M87: a glowing nucleus at lower left, a smaller bright knot labelled HST-1 beside it, and an arrow labelled Jet pointing up and right toward another bright knot at the edge."
          width={420}
          height={420}
          style={{ width: '100%', maxWidth: '420px', height: 'auto', borderRadius: '6px', display: 'block' }}
        />
        <figcaption style={captionStyle}>
          <p style={{ margin: '0.25rem 0' }}>
            <strong>How to read this picture.</strong> It is a real picture taken by the Hubble Space Telescope on 17 July 2002, of the centre of the galaxy M87, about 55 million light-years away; the same picture
            as in the chapter "What You See Is the Past". The bright blob labelled "Nucleus" is the middle of the galaxy, "HST-1" is a knot in the jet, the arrow labelled "Jet" points along the jet, and the scale bar
            says 500 light-years.
          </p>
          <ul style={{ margin: '0.25rem 0', paddingLeft: '1.25rem' }}>
            <li>
              <strong>Look at</strong> the jet. <strong>What it means:</strong> it is a stream of matter thrown out of the galaxy's centre; NASA says such jets "emerge at nearly the speed of light". The picture
              shows no speed and no angle to our line of sight. <strong>Why it matters:</strong> the rule in this point applies to the light of a source moving like this.
            </li>
          </ul>
          <p style={{ margin: '0.25rem 0 0' }}>
            <strong>Where the real picture comes from.</strong> <em>Measured:</em> the picture, by the Hubble Space Telescope (credit "NASA, ESA and J. Madrid (McMaster University, Canada)"; released by ESA/Hubble
            as opo0916h; ESA/Hubble images are released under the Creative Commons Attribution 4.0 licence). <em>Calculated here:</em> nothing in the picture. <em>Imagined:</em> nothing. It carries no guess mark.
          </p>
        </figcaption>
      </figure>

      <Point>
        <strong>13. How sure are we, and what is still open.</strong> What is firm: the Planck and Gaia results (published papers; their abstracts were read) and Einstein's 1905 paper, whose section 7 is titled
        "Theory of Doppler's Principle and of Aberration" and says "This equation expresses the law of aberration in its most general form" (the copy read shows its formulas as pictures, so none is copied
        here). What is our own arithmetic: the {f(planckShift, 0)} arcseconds, the {f(gaiaPerYearMmPerS, 0)} mm/s a year and the angles in point 12. <strong>Where sources differ:</strong> ESA's Gaia page and NASA
        Goddard's history page give different years for Bradley's discovery (1727, and 1729 for his boat trip), and ESA's page says the change adds up to "around 115 km" in a year, which does not agree with the
        paper's own numbers ({f(gaiaPerYearMmPerS, 0)} mm/s), so it is not used. <strong>Not read:</strong> Bradley's own paper (the pages were blocked), the full text of the Planck and Gaia papers, a plain page on
        the {PLANCK_CMB_SPEED_KM_PER_S} km/s, and any page that explains why a fast source's light is squeezed forward. <strong>What this means.</strong> The results are solid; some figures are ours.{' '}
        <strong>Why it matters.</strong> A careful reader says which is which.
      </Point>

      <Point>
        <strong>14. Where next?</strong> Spacetime Geometry 8, "Does the color change?", asks what happens to the color of the stars, not only their directions, for the same traveler.
      </Point>

      <p style={{ ...paragraphStyle, fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
        <strong>Source note.</strong> Our own words, not from a page: the worked checks, the shift of {f(planckShift, 0)} arcseconds, the {f(gaiaPerYearMmPerS, 0)} mm/s, the angles in point 12, the idea that a
        changing velocity shows up as a drift (point 11), the sentence that ties NASA's jets to the rule, the car-and-rain comparison and the earlier derivation steps. Figures and quotations from Planck, Gaia, ESA, NASA
        and Einstein's paper were read on 2 December 2026 (the Planck and Gaia papers as abstracts only; Einstein's section 7 in raw text). <strong>Not read:</strong> Bradley's own paper, any plain official page for the{' '}
        {PLANCK_CMB_SPEED_KM_PER_S} km/s or for a fast source's forward squeezing, and Hubble's velocity aberration. The three pictures keep their owners' credits; the Planck map was reduced in size.
      </p>

      <div style={{ marginTop: '1rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <h4 style={{ margin: '0 0 0.5rem' }}>Going further</h4>
        <ul style={{ marginTop: 0, paddingLeft: '1.25rem' }}>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/abs/1303.5087">Planck Collaboration, "Planck 2013 results. XXVII. Doppler boosting of the CMB: Eppur si muove"</Ext> (<em>Astronomy &amp; Astrophysics</em> 571, A27, 2014; the
            arXiv abstract): the first measurement of aberration of the microwave background. Written for physicists.
          </li>
          <li style={linkItem}>
            <Ext href="https://arxiv.org/abs/2012.02036">Gaia Collaboration, Klioner and others, "Gaia EDR3: Acceleration of the Solar System from Gaia astrometry"</Ext> (<em>Astronomy &amp; Astrophysics</em> 649, A9,
            2021; the arXiv abstract): the acceleration of the Sun. Written for physicists.
          </li>
          <li style={linkItem}>
            <Ext href="https://www.fourmilab.ch/etexts/einstein/specrel/www/">A. Einstein, "On the Electrodynamics of Moving Bodies"</Ext> (1905, Fourmilab's copy of the 1923 English translation; section 7): the
            paper that gave the rule. Very hard to read, and its equations show as pictures.
          </li>
          <li style={linkItem}>
            <Ext href="https://imagine.gsfc.nasa.gov/science/objects/active_galaxies1.html">NASA, "Imagine the Universe! Active Galaxies"</Ext> (text updated December 2016): jets that "emerge at nearly the speed of
            light" and what it means to look down one.
          </li>
        </ul>
      </div>
    </div>
  )
}
