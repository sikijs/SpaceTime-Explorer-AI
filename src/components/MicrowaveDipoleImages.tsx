import type { CSSProperties } from 'react'
import { dipoleOverRippleRatio } from '../physics/microwaveDipole'
import { CaptionBlock } from './BlackHoleGrowthPictures'

// Evidence and Imagination, Experiment 7, audit (Gravity 7 pass), Stage 1: one credited picture, shown after the run (it shows the pattern the learner is asked to predict, CLAUDE.md §12).
// Wording: docs/audit/evidence-and-imagination/07-draft-wording.md, section G5 (owner's "all defaults", 2026-12-06).
// Source: NASA LAMBDA, "DMR Images" (lambda.gsfc.nasa.gov/product/cobe/dmr_image.html), read in full 2026-12-06. File: Wikimedia Commons "CMB temperature at 53 GHz (COBE satellite, 4-year DMR dataset).png" (432 x 666), copied
// unchanged. Credit as Commons prints it: "The COBE datasets were developed by the NASA Goddard Space Flight Center under the guidance of the COBE Science Working Group"; NASA's page prints "Image Credit: NASA / COBE Science Team".
// Licence as Commons prints it: Public domain. NASA's media guidelines were read on 2026-12-13 (general policy: NASA material is generally not subject to copyright in the United States, with NASA acknowledged); the LAMBDA page itself prints only the credit. Viewed on screen 2026-12-06.
// NASA's text for the picture: "the 53 GHz map (top) prior to dipole subtraction, (middle) after dipole subtraction, and (bottom) after subtraction of a model of the Galactic emission"; the dipole is "a smooth variation between
// relatively hot and relatively cold areas from the upper right to the lower left"; "only one thousandth the brightness of the sky"; the fluctuations "only one part in 100,000"; "histogram equalized, giving a non-linear relation
// between color value and temperature"; the 4-year maps are smoothed to "an effective angular resolution of 10 degrees". Our own reading, not NASA's: the grey band as the strip that is cut out (NASA says an area around the Galactic plane is excluded).
// The "100 times" comes from the physics module. Nothing here is white (CLAUDE.md §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function CobeDipoleFigure() {
  const times = Math.round(dipoleOverRippleRatio())
  return (
    <div style={{ margin: '0 0 1.5rem' }}>
      <p style={{ margin: '0 0 0.5rem', fontWeight: 'bold', fontSize: '0.9375rem' }}>What the real sky looked like to a satellite</p>
      <figure style={{ margin: '0.5rem 0', padding: 0 }}>
        <img
          src={`${BASE}images/evidence-microwave-dipole/cobe-dmr-4yr-dipole.png`}
          alt="Three oval maps of the whole sky, one under another. The top map is smooth, shaded from one colour to another across the oval. The middle map is blotchy, with a thick red band across its middle. The bottom map is the same blotchy sky with that band greyed out."
          width={432}
          height={666}
          loading="lazy"
          decoding="async"
          style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 432px)' }}
        />
        <figcaption style={captionStyle}>
          <em>
            Credit: NASA/COBE Science Team (the COBE datasets were developed by the NASA Goddard Space Flight Center under the guidance of the COBE Science Working Group). Licence: public domain, as Wikimedia Commons records it. Source: NASA LAMBDA,{' '}
            <a href="https://lambda.gsfc.nasa.gov/product/cobe/dmr_image.html" target="_blank" rel="noopener noreferrer">
              “COBE DMR Images”
            </a>
            ; file “CMB temperature at 53 GHz (COBE satellite, 4-year DMR dataset)” on Wikimedia Commons. No change to the picture.
          </em>
        </figcaption>
      </figure>
      <CaptionBlock
        title="the three maps"
        intro={
          <>
            Here are three maps of the whole sky, made from four years of measurements by NASA’s COBE satellite (its Differential Microwave Radiometers). Each map flattens the whole sky into an oval, the way a world map flattens the globe. The Milky Way, our own galaxy, runs as a band across the middle of each one. Hot and cold
            areas are shown in colour.
          </>
        }
        bullets={[
          <>
            <strong>The top map</strong> is the sky as the satellite measured it, before anything is taken out. NASA describes it as a smooth change between relatively hot and relatively cold areas, from the upper right to the lower left.
          </>,
          <>
            <strong>The middle map</strong> is the same sky after that smooth pattern is subtracted. What is left is blotchy, with the Milky Way’s band across the middle.
          </>,
          <>
            <strong>The bottom map</strong> is the same again, after a model of the Milky Way’s own glow is subtracted as well. The grey band is the strip that is cut out.
          </>,
          <>
            <strong>The colours</strong> show <em>where</em> it is hotter or colder, not <em>by how much</em>. NASA says each image has been “histogram equalized”, which makes the link between colour and temperature uneven, and tells readers to use the data for numbers. No colour key is printed on the picture.
          </>,
        ]}
        worked={null}
        lookFor={[
          {
            look: <>The smooth, two-sided pattern in the top map.</>,
            means: <>One side of the sky is relatively warm and the opposite side relatively cool, changing smoothly between them. NASA says this pattern is only about one thousandth of the sky’s brightness.</>,
            matters: <>This is the real pattern that Picture 2 put a size on, seen across the whole sky.</>,
          },
          {
            look: <>How different the middle map looks once the smooth pattern is gone.</>,
            means: <>What is left is made of much finer blotches. NASA puts them at about one part in 100,000, which is about {times} times smaller than one part in 1,000.</>,
            matters: <>The two-sided pattern is by far the biggest pattern in the sky, so it has to be taken out before anything finer can be seen.</>,
          },
        ]}
        whereFrom={
          <>
            <strong>Measured:</strong> all three maps, by NASA’s COBE Science Team (the Differential Microwave Radiometers, four years of data, smoothed to about 10 degrees). <strong>Calculated by NASA, not here:</strong> removing the smooth pattern, and the model of the Milky Way’s glow that is subtracted in the bottom map. <strong>Calculated here:</strong> only the “{times} times”, from NASA’s two
            figures. <strong>Imagined for the question:</strong> nothing.
          </>
        }
      />
    </div>
  )
}
