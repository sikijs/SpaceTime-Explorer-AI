import type { CSSProperties } from 'react'
import { cameraFieldDeg2, cameraPixels, HUBBLE_IR, hubbleIrFieldDeg2, romanNumbers, WFI } from '../physics/romanChapter'

// Our Eyes in Space, Chapter 8 (Roman): the collapsed "Words and formulas" box (rule of 2026-11-07). The wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Before the run it gives every term but NO formula and no worked example, because this chapter's formulas (the field from the camera's numbers; the ratio of two fields; the ratio of two pixel counts) would
// answer both predictions (CLAUDE.md §12); it says so. After the run it adds them with worked examples. Every number comes from the physics module (CLAUDE.md §9). The sums are this page's own.

const entry: CSSProperties = { marginBottom: '0.4rem' }
const subhead: CSSProperties = { margin: '0.75rem 0 0.25rem', fontWeight: 'bold' }

export function RomanChapterWordsBox({ afterRun }: { afterRun: boolean }) {
  const n = romanNumbers()
  const roman = cameraFieldDeg2(WFI.detectors, WFI.pixelsPerSide, WFI.pixelScaleArcsec)
  const hubbleDeg2 = hubbleIrFieldDeg2()
  return (
    <details style={{ margin: '0.75rem 0 1rem', padding: '0.5rem 0.75rem', border: '1px solid #ccc', borderRadius: '6px', fontSize: '0.875rem' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 'bold' }}>Words and formulas</summary>
      <p style={subhead}>Words</p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li style={entry}>
          <strong>Pixel:</strong> one of the tiny light-sensitive squares on a camera’s chip. It counts the light that lands on it, and the picture is the grid of all the counts.
        </li>
        <li style={entry}>
          <strong>Detector:</strong> the flat chip that holds the pixels. Roman’s main camera has 18 of them.
        </li>
        <li style={entry}>
          <strong>Megapixel:</strong> a million pixels.
        </li>
        <li style={entry}>
          <strong>Field of view (or field):</strong> the patch of sky that a camera sees in one picture.
        </li>
        <li style={entry}>
          <strong>Degree, square degree and arcsecond:</strong> a full circle is 360 degrees, and the full Moon is about half a degree across (NASA). A square degree is a patch one degree by one degree. A degree is divided into 60 arcminutes and each arcminute into 60 arcseconds, so a degree is 3,600 arcseconds, and a square degree is 3,600 × 3,600 = 12,960,000 square arcseconds.
        </li>
        <li style={entry}>
          <strong>Infrared light:</strong> light with waves longer than those of the red light that the eye can see. Dust lets it through more easily than visible light.
        </li>
        <li style={entry}>
          <strong>Filter:</strong> a piece of glass that lets one band of light through. Pictures through different filters are combined to make colours.
        </li>
        <li style={entry}>
          <strong>Spectrum, prism and grism:</strong> a spectrum shows how much light there is at each wavelength. A prism spreads light into a spectrum; a grism does the same with a prism and a grating (a surface with very fine lines) together.
        </li>
        <li style={entry}>
          <strong>Coronagraph:</strong> an instrument that blocks the light of a star so that a much fainter planet beside it can be seen.
        </li>
        <li style={entry}>
          <strong>Survey:</strong> a plan to photograph a large area of sky, patch after patch, and put the pictures together. A <em>time-domain</em> survey looks at the same patch again and again, to see what changes.
        </li>
        <li style={entry}>
          <strong>Dark energy:</strong> the name for whatever is behind the fact that the universe’s expansion is speeding up. NASA says that it makes up 68 percent of the universe, dark matter 27 percent and normal matter 5 percent. The Cosmology group explains it.
        </li>
        <li style={entry}>
          <strong>Type Ia supernova:</strong> a kind of exploding star, used by astronomers as a marker of distance.
        </li>
        <li style={entry}>
          <strong>Weak gravitational lensing:</strong> the slight bending of a galaxy’s light by matter that it passes, which changes the galaxy’s shape a little (Chapter 7).
        </li>
        <li style={entry}>
          <strong>Baryon acoustic oscillations:</strong> NASA’s name for the “vestiges of sound waves” in the early universe that left a pattern in how galaxies are spread. This chapter only names it.
        </li>
        <li style={entry}>
          <strong>Microlensing:</strong> when a star passes in front of a more distant star, its gravity bends the distant star’s light and briefly brightens it. A planet that circles the nearer star adds a small extra blip.
        </li>
        <li style={entry}>
          <strong>Transit:</strong> a planet crossing the face of its star, making it dip (Chapter 5).
        </li>
        <li style={entry}>
          <strong>Terabyte:</strong> a million million bytes.
        </li>
        <li style={entry}>
          <strong>L2:</strong> the second Lagrange point, about 1.5 million kilometres from Earth on the side away from the Sun, where Webb, Euclid and Roman fly.
        </li>
      </ul>

      <p style={subhead}>Formulas, with a worked example</p>
      {!afterRun && (
        <p style={{ margin: 0 }}>
          This chapter has a few formulas, and they are the answers to the predictions in disguise. They appear here after you press Run, with worked examples.
        </p>
      )}
      {afterRun && (
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={entry}>
            <strong>The pixels of a camera</strong> = detectors × pixels along one side × pixels along one side. Roman: {WFI.detectors} × {WFI.pixelsPerSide.toLocaleString('en-US')} × {WFI.pixelsPerSide.toLocaleString('en-US')} = {cameraPixels(WFI.detectors, WFI.pixelsPerSide).toLocaleString('en-US')}. Hubble’s infrared camera: 1 × {HUBBLE_IR.pixelsPerSide.toLocaleString('en-US')} × {HUBBLE_IR.pixelsPerSide.toLocaleString('en-US')} = {n.hubblePixels.toLocaleString('en-US')}. (Hubble’s figure is this page’s own sum from the camera’s 1,014 × 1,014 light-sensitive pixels.)
          </li>
          <li style={entry}>
            <strong>The field of a camera</strong> in square degrees = detectors × (pixels on a side)² × (the sky size of one pixel in arcseconds)² ÷ (3,600 × 3,600). Roman: {WFI.detectors} × {WFI.pixelsPerSide.toLocaleString('en-US')}² × {WFI.pixelScaleArcsec}² ÷ 12,960,000 = {roman.toFixed(4)} square degrees (NASA gives {WFI.activeFieldDeg2}; the small difference comes from rounding).
          </li>
          <li style={entry}>
            <strong>How many times larger one field is than another</strong> = the one field ÷ the other. Roman’s {WFI.activeFieldDeg2} ÷ Hubble’s infrared {hubbleDeg2.toFixed(5)} ({HUBBLE_IR.widthArcsec}″ × {HUBBLE_IR.heightArcsec}″ ÷ 12,960,000) = {n.fieldRatio.toFixed(1)}.
          </li>
          <li style={entry}>
            <strong>How many times more pixels</strong> = one camera’s pixels ÷ the other’s. {cameraPixels(WFI.detectors, WFI.pixelsPerSide).toLocaleString('en-US')} ÷ {n.hubblePixels.toLocaleString('en-US')} = {n.pixelRatio.toFixed(1)}.
          </li>
        </ul>
      )}
    </details>
  )
}
