import type { CSSProperties } from 'react'
import { DEFAULT_SOURCE_NM } from '../physics/dopplerShift'
import { runTravelerSky } from '../physics/travelerSky'
import { formatFactor } from './TravelerSkyPictures'

// "How to read this diagram" for Experiment 9, rebuilt in the audit of 2026-11-24 from docs/audit/spacetime-geometry/09-draft-wording.md, section 3
// (approved by the owner on 2026-11-24, §28.1). The original caption (approved 2026-10-16) is kept, split under its three pictures. New: the white guess
// markers, "Where the real picture comes from", a sentence on the glow's limits, "straight ahead" in orange, and "What to look for" in three parts,
// each item shown only once its feature is drawn. Before the run it never says which way a brightness changes (§12).
//
// `stage`: 'before' (nothing of the traveler's sky yet), 'glow' (Layer 3 is being drawn: the glows have changed) or 'marks' (the numbers, the bar's
// real marks and the white guess markers are drawn).
export type CaptionStage = 'before' | 'glow' | 'marks'

const text: CSSProperties = { fontSize: '0.875rem', color: 'var(--text-muted)' }
const list: CSSProperties = { margin: 0, paddingLeft: '1.25rem' }

export function TravelerSkyCaption({ speed, stage }: { speed: number; stage: CaptionStage }) {
  const sky = runTravelerSky(speed)
  const ahead = sky.stars[0]
  const sideways = sky.stars[6]
  const behind = sky.stars[12]
  const glowShown = stage !== 'before'
  const marksShown = stage === 'marks'
  return (
    <div style={{ marginBottom: '1rem', ...text }}>
      <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
        <strong>How to read this diagram.</strong> There are three pictures: two round pictures of the sky, and a bar under them. Read them in this order: the lab’s sky, the traveler’s sky, then
        the bar.
      </p>
      <p style={{ margin: '0 0 0.5rem' }}>
        <strong>The idea behind them.</strong> Imagine standing at the centre of a huge ring of 24 stars and looking outward at them. The round pictures show that ring from above, like a clock face
        with you in the middle. Every star sends out the same single color of light, a yellow-green, and for the lab every star has the same brightness. The question is whether the traveler, who is
        flying, measures that same brightness.
      </p>

      <p style={{ margin: '1rem 0 0.25rem' }}>
        <strong>Picture 1: The lab’s sky (sky blue title, on the left)</strong>
      </p>
      <p style={{ margin: '0 0 0.25rem' }}>
        This is what the lab observer measures. Picture the lab observer sitting at the centre of the ring, looking out at the stars. The stars are not moving, and neither is this observer: the
        distance and direction to each star stay the same. “At rest” in this experiment just means “not moving relative to the stars.” The traveler is the one who moves, flying through the centre
        of the ring.
      </p>
      <ul style={list}>
        <li>The big circle is the ring of stars, and each dot on it is one star. There are 24 stars, one every 15 degrees.</li>
        <li>Every dot is the same yellow-green, because this is the one color every star sends out.</li>
        <li>
          The soft glow around each dot shows its brightness. Every star has the same glow here, because for the lab every star has the same brightness. A bigger and stronger glow means a
          brighter star. The glow is only a picture of brightness, so the numbers (written on the labeled stars after the run) are the exact answer.
        </li>
        <li>The little spaceship in the middle is the traveler, and the arrow marked “direction of travel” shows which way it is flying: to the right.</li>
        <li>
          The star on the right edge is labeled “straight ahead (0°)”. The star on the left edge is “straight behind (180°)”. The stars at the very top and bottom are exactly sideways (90°) to
          the line of travel.
        </li>
        <li>The yellow ring on the top star marks “the star we follow”: the star the lab sees exactly sideways. Your second prediction is about it.</li>
        <li>The dashed orange ring on the right-hand star marks the star straight ahead. Your first prediction is about it. (White is kept for your guesses.)</li>
        <li>
          The two shaded slices are wedges. The striped one covers every direction within 30 degrees of straight ahead, and the dotted one covers every direction within 30 degrees of straight
          behind. The number beside each says how many stars are inside it.
        </li>
      </ul>

      <p style={{ margin: '1rem 0 0.25rem' }}>
        <strong>Picture 2: The traveler’s sky (purple title, on the right)</strong>
      </p>
      <p style={{ margin: '0 0 0.5rem' }}>
        This is the same sky, as measured by someone else: the traveler. It stays empty until you press Run, so that you make your predictions first.
      </p>
      <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.25rem' }}>
        <li>
          <strong>Who the traveler is.</strong> The traveler is in a spaceship, flying in a straight line at a steady speed, the speed shown above the pictures. The lab observer sits still. The
          traveler does not.
        </li>
        <li>
          <strong>“At the moment it flies through the centre of the ring.”</strong> The ring of stars stays where it is, and the traveler moves through it. We do not follow the whole trip. We freeze
          one instant: the instant the traveler passes exactly through the centre, the same spot where the lab observer is sitting. At that instant the two are at the same place, so both are
          receiving the same light from the same stars. The only difference between them is that one is moving.
        </li>
        <li>
          <strong>“Measures.”</strong> The traveler has its own instruments. For each star it measures three things about the light that arrives right then: the direction the light comes from (the
          angle, as in Experiment 7), its color (the wavelength, as in Experiment 8), and its brightness. The traveler’s measurements are just as valid as the lab’s. This picture does not say the
          lab is wrong.
        </li>
        <li>
          <strong>“The same stars.”</strong> It uses the same 24 stars as Picture 1, so every star here is the partner of one in the lab’s picture. If you find a star in one picture, you can look
          for the same star in the other and compare what each observer measures for it. The stars themselves have not changed.
        </li>
      </ul>
      <p style={{ margin: '0 0 0.25rem' }}>After you press Run, the picture is built in three layers, one after another. A label in the picture tells you which layer is being shown.</p>
      <ul style={list}>
        <li>
          <strong>Layer 1, direction.</strong> The stars are drawn a pair at a time (one above the line of travel and its mirror image below), starting straight ahead and going around to straight
          behind. They are at the places the traveler measures, in the lab’s color and with the lab’s glow.
        </li>
        <li>
          <strong>Layer 2, color.</strong> Each star takes the color the traveler measures. A star whose color is outside what the eye can see is drawn as a hollow circle with the letters UV
          (ultraviolet, a wavelength shorter than 400 nm) or a dashed hollow circle with the letters IR (infrared, longer than 700 nm). We do not invent a color for these.
        </li>
        <li>
          <strong>Layer 3, brightness.</strong> Each star’s glow changes to the brightness the traveler measures. The same glow scale is used in both pictures, so you can compare any two stars.
          The labeled stars also get a number, such as “×4.00”, which means the traveler measures four times the lab’s brightness for that star.
        </li>
        <li>
          When the last layer is drawn, the two wedges and their star counts appear, and so do two lines: the dashed yellow lines mark where the traveler’s measured frequency is exactly the same as
          the lab’s (“blue turns to red here”), and the dotted vertical line is the exactly sideways (90°) line, drawn so you can compare them.
        </li>
        <li>
          <strong>The limits of the glow.</strong> The glow gets bigger and stronger as brightness rises, but it has limits so that very large and very small numbers fit on the screen. Any star at
          0.1 or less shows the same faintest glow, and a very bright star cannot grow past the largest glow. So <strong>when two stars look alike in glow, read their numbers</strong>, which are
          always exact.
        </li>
      </ul>
      <p style={{ margin: '0.5rem 0 0' }}>
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing in the two pictures was measured with a telescope. <em>Calculated here:</em> the traveler’s directions, colors
        and brightness factors, by the formulas of Experiments 7 and 8 and the formula in the “Words and formulas” box (which appears after the run). <em>Imagined for the question:</em> the ring of
        24 stars, all equally bright for the lab and all sending one pure {DEFAULT_SOURCE_NM} nm color, and the traveler flying through the centre. Real stars are not like this.
      </p>

      <p style={{ margin: '1rem 0 0.25rem' }}>
        <strong>Picture 3: The brightness bar</strong>
      </p>
      <p style={{ margin: '0 0 0.25rem' }}>
        A ruler for brightness. It shows the brightness factor B′ ÷ B: the brightness the traveler measures divided by the brightness the lab measures for the same star.
      </p>
      <ul style={list}>
        <li>The blue line at 1 is the lab. The lab’s brightness is the starting point, so it is 1 for every star.</li>
        <li>
          A star the traveler measures as brighter than the lab does would be to the right of the blue line. A star the traveler measures as dimmer would be to the left. How far it is from the
          line tells you how much.
        </li>
        <li>
          The numbers under the bar (0.1, 1, 10, 100) are not evenly spaced values. Each step to the right multiplies the number by 10. That is called a logarithmic scale, and it lets one bar hold
          very small and very large numbers. For example, 0.5 is between 0.1 and 1, and 5 is between 1 and 10. If a number is past either end, its mark is drawn at that end and the text says so.
        </li>
        <li>After the run, three more marks hang under the bar, one for each labeled star, each with its number. The “straight ahead” mark is dashed orange, the star we follow is yellow, and “straight behind” is purple.</li>
        <li>
          <strong>Your two guesses.</strong> After the run, your two guesses are drawn above the bar in white, each with a box that says YOUR GUESS and a line to its marker. A white marker is
          only a marker. Your guess has no size, only a direction (brighter, the same, or dimmer), so the marker stands one step to the right of the blue line for “brighter”, on the blue line for
          “the same”, and one step to the left for “dimmer”. It does not say how much you expect. Compare each white marker with the real mark of the same star. (If both guesses are the same, the two
          markers stand a little apart.)
        </li>
      </ul>
      <p style={{ margin: '0.5rem 0 0' }}>
        <strong>Where the real picture comes from.</strong> <em>Measured:</em> nothing on the bar was measured with a telescope. <em>Calculated here:</em> every real mark on the bar, by the formula in
        the “Words and formulas” box, and checked against Einstein’s published formula in Part 3. <em>Imagined for the question:</em> the 24 equally bright stars and the pure color, and the traveler
        at the speed shown. The white markers are your guesses, not calculations.
      </p>

      <p style={{ margin: '1rem 0 0.25rem' }}>
        <strong>Words used in the drawing</strong>
      </p>
      <ul style={list}>
        <li>
          A <em>degree</em> measures angle: a full circle is 360 degrees and a quarter circle is 90.
        </li>
        <li>
          <em>c</em> is the speed of light, so 0.6c is six tenths of it.
        </li>
        <li>
          A <em>nanometre</em> (nm) is one billionth of a metre. <em>UV</em> means ultraviolet and <em>IR</em> means infrared.
        </li>
      </ul>

      <p style={{ margin: '1rem 0 0.25rem' }}>
        <strong>A worked moment</strong> (reading the bar, before you run). The lab’s brightness is 1 on the bar. Ten times as bright would be at 10, which is one step to the right of the blue line,
        and a tenth as bright would be at 0.1, one step to the left. A star at 100 would be one hundred times as bright as the lab sees it.
      </p>

      <p style={{ margin: '1rem 0 0.25rem' }}>
        <em>What to look for.</em> Each item appears when its feature has been drawn.
      </p>
      {!glowShown && <p style={{ margin: 0, fontStyle: 'italic' }}>The first items appear when the traveler’s glows have been drawn (Layer 3).</p>}
      <ul style={list}>
        {glowShown && (
          <>
            <li>
              <strong>Look at</strong> the glow around the star straight ahead, compared with its glow in the lab’s picture. <strong>What it means:</strong> the traveler’s glow for this star has a
              different size from the lab’s
              {marksShown ? `, and the number “×${formatFactor(ahead.brightnessFactor)}” written beside it says by how much.` : '. Its number is written beside it a moment later, and says by how much.'}{' '}
              <strong>Why it matters:</strong> it is the traveler’s own
              brightness measurement of the same star the lab measures at 1.
            </li>
            <li>
              <strong>Look at</strong> the glow around the star at the far left, straight behind. <strong>What it means:</strong> its glow has a different size from the lab’s
              {marksShown ? `, and its number is “×${formatFactor(behind.brightnessFactor)}”.` : '. Its number is written beside it a moment later.'}{' '}
              <strong>Why it matters:</strong> the same ring of equally bright stars gives different brightness at different places in the traveler’s sky, so
              the traveler’s sky is not even.
            </li>
          </>
        )}
        {marksShown && (
          <>
            <li>
              <strong>Look at</strong> the three real marks under the bar, and your two white markers above it. <strong>What it means:</strong> each real mark shows where the traveler’s number for that
              star falls compared with the blue line at 1; your marker shows only the side you guessed. <strong>Why it matters:</strong> it lets you compare your guess with the real result at a
              glance, without a number.
            </li>
            <li>
              <strong>Look at</strong> the star we follow (the one the lab sees sideways), and its number “×{formatFactor(sideways.brightnessFactor)}”. <strong>What it means:</strong> the traveler
              measures it at {formatFactor(sideways.brightnessFactor)} times the lab’s brightness, although the lab sees it exactly sideways. <strong>Why it matters:</strong> “sideways” does not
              mean “unchanged”. Is this what you expected? The tutor goes into it.
            </li>
            <li>
              <strong>Look at</strong> the stars whose glow is bigger, and at their colors in the same picture. <strong>What it means:</strong> at {speed}c, {sky.brighterCount} of the 24 stars have a
              brightness factor above 1, and {sky.towardBlueCount} have a color shift factor above 1. <strong>Why it matters:</strong> brightness and color were measured together, so they can be
              compared star by star. The tutor explains what you find.
            </li>
          </>
        )}
      </ul>
    </div>
  )
}
