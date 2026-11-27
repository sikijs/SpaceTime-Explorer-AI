import { sunMoonNumbers } from '../physics/spacetimeCurvatureSourceExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Gravity and Curved Spacetime, Experiment 5: the two pictures under the tutor's point 8, added in the "added detail" pass
// (docs/audit/gravity-and-curved-spacetime/05-enrichment-draft-wording.md, approved by the owner on 2026-11-27). The first is NASA's
// animation of the Sun's and the Moon's tides; the second is a bar drawing made for this page. White is the learner's guess and nothing
// else (CLAUDE.md §14), so neither picture uses it. Every number in the bar drawing comes from the physics module (§9).

const MOON_COLOR = '#a8a29e' // grey: the Moon, always 1
const SUN_COLOR = '#facc15' // yellow: the Sun

const captionStyle = { marginTop: '0.5rem', fontSize: '0.8125rem', color: '#333', lineHeight: '1.6' } as const

// NASA's animation (NASA Science, "Tides"). Shown unchanged, with its credit. The picture was viewed frame by frame before this caption
// was written: the Earth in the middle, the Sun at the right, an orange ring (Solar Tide), a blue ellipse (Lunar Tide) and a teal shape
// (Resulting Tide), the Moon circling the Earth, the labels "Spring Tide" and "Neap Tide" and a small "View from Earth" box.
export function SolarLunarTidesFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${import.meta.env.BASE_URL}images/gravity-curvature/nasa-solar-lunar-tides.gif`}
        alt="An animation on a black background. The Earth sits in the middle with the Sun at the right edge and the Moon circling the Earth. An orange ring marks the Sun's tide, a blue oval marks the Moon's tide, and a teal shape marks the two added together. The labels Spring Tide and Neap Tide appear as the Moon moves round."
        width={1024}
        height={600}
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px' }}
      />
      <figcaption style={captionStyle}>
        <strong>The Sun&rsquo;s tide and the Moon&rsquo;s tide add together.</strong> <em>Image: NASA/Vi Nguyen, NASA Science, &ldquo;Tides&rdquo;
        (science.nasa.gov). A graphic, not a photograph. NASA marks it &ldquo;not to scale&rdquo;. It plays in a loop of about 16 seconds.</em>
        <br />
        <strong>What you are looking at.</strong> The Earth is in the middle and the Sun is the orange ball at the right. The Moon goes round
        the Earth. Three shapes show the tides: <strong>the orange ring</strong> is the tide the Sun raises (Solar Tide),{' '}
        <strong>the blue oval</strong> is the tide the Moon raises (Lunar Tide), and <strong>the teal shape</strong> is the two added
        together (Resulting Tide). In the picture the Sun&rsquo;s ring is stretched less than the Moon&rsquo;s oval. When the Moon and the
        Sun are in a line with the Earth the label says &ldquo;Spring Tide&rdquo; and the teal shape is stretched most. When they are at
        right angles it says &ldquo;Neap Tide&rdquo; and the teal shape is stretched least. The small box shows the Moon&rsquo;s phase as
        seen from the Earth.
        <br />
        <strong>Why it matters.</strong> Both bodies raise tides, and the two tides add together when the bodies line up. The Sun&rsquo;s
        share is the smaller one, even though the Sun is far more massive. That is the puzzle the numbers above explain.
        <br />
        <strong>Where the real picture comes from.</strong> <em>Imagined for explanation:</em> a graphic drawn by NASA to show the idea. It is
        not a photograph and not a measurement, and it carries no guess mark.
      </figcaption>
    </figure>
  )
}

const PANEL_X = [16, 226, 436]
const PANEL_W = 188
const BAR_MAX = 168
const BAR_H = 26

function Bar({ x, y, length, color, label, value }: { x: number; y: number; length: number; color: string; label: string; value: string }) {
  return (
    <g>
      <text x={x} y={y - 6} fontSize="12" fill={color}>
        {label}: {value}
      </text>
      <rect x={x} y={y} width={Math.max(length, 3)} height={BAR_H} fill={color} rx={2} />
    </g>
  )
}

export function SunMoonBarsDrawing() {
  const n = sunMoonNumbers()
  const pull = n.pullRatio.toFixed(1)
  const tide = n.tidalRatio.toFixed(2)
  const dilation = (Math.round(n.dilationRatio / 1000) * 1000).toLocaleString('en-US')
  // Each panel has its own scale. Panel 1: the Sun's bar is the full length and the Moon's is 1 of 177 of it. Panel 2: the Moon's bar is the
  // full length and the Sun's is 0.46 of it. Panel 3: the Sun's bar runs off the scale and is marked so; the Moon's is a sliver.
  const panels = [
    { title: 'The plain pull on the Earth', moonLen: BAR_MAX / n.pullRatio, sunLen: BAR_MAX, sunValue: `${pull}`, off: false },
    { title: 'Tidal strength', moonLen: BAR_MAX, sunLen: BAR_MAX * n.tidalRatio, sunValue: tide, off: false },
    { title: 'Time-dilation strength', moonLen: 3, sunLen: BAR_MAX, sunValue: dilation, off: true },
  ]
  return (
    <svg
      viewBox="0 0 640 262"
      role="img"
      aria-label={`The Sun compared with the Moon in three ways, each panel on its own scale. The plain pull on the Earth: the Sun's is ${pull} times the Moon's. Tidal strength: the Sun's is ${tide} of the Moon's, less than half. Time-dilation strength: the Sun's is about ${dilation} times the Moon's.`}
      style={{ ...svgStyle, maxWidth: '640px' }}
    >
      <rect x={0} y={0} width={640} height={262} fill="#0b1020" rx={8} />
      <text x={16} y={24} fontSize="15" fontWeight="bold" fill={TEXT_COLOR}>
        The Sun against the Moon, as they act on the Earth
      </text>
      {panels.map((p, i) => {
        const x = PANEL_X[i]
        return (
          <g key={p.title}>
            <rect x={x - 6} y={40} width={PANEL_W + 12} height={178} fill="none" stroke={MUTED_COLOR} strokeWidth={1} rx={6} />
            <text x={x} y={62} fontSize="13" fontWeight="bold" fill={TEXT_COLOR}>
              {p.title}
            </text>
            <text x={x} y={80} fontSize="11" fill={MUTED_COLOR}>
              this panel has its own scale
            </text>
            <Bar x={x} y={112} length={p.moonLen} color={MOON_COLOR} label="Moon" value="1" />
            <Bar x={x} y={164} length={p.sunLen} color={SUN_COLOR} label="Sun" value={p.off ? `about ${p.sunValue} times` : `${p.sunValue} times`} />
            {p.off && (
              <text x={x + PANEL_W - 2} y={210} fontSize="11" fill={SUN_COLOR} textAnchor="end">
                runs off the scale &rarr;
              </text>
            )}
          </g>
        )
      })}
      <text x={16} y={244} fontSize="11" fill={MUTED_COLOR}>
        Moon = 1 in every panel. Do not compare bar lengths from one panel to another.
      </text>
    </svg>
  )
}

export function SunMoonBarsCaption() {
  const n = sunMoonNumbers()
  return (
    <figcaption style={captionStyle}>
      <strong>A bar drawing made for this page.</strong> It compares the Sun with the Moon, as they act on the Earth, in three ways, using the
      figures worked out above.
      <br />
      <strong>How to read this drawing.</strong>
      <br />
      &bull; <strong>Each panel</strong> is one comparison and has its own scale. Do not compare bar lengths from one panel to another.
      <br />
      &bull; <strong>The grey bar</strong> is the Moon. It is always 1, used as the yardstick. <strong>The yellow bar</strong> is the Sun,
      drawn as a multiple of the Moon&rsquo;s.
      <br />
      &bull; <strong>&ldquo;{n.pullRatio.toFixed(1)} times&rdquo;, &ldquo;{n.tidalRatio.toFixed(2)} times&rdquo; and &ldquo;about{' '}
      {(Math.round(n.dilationRatio / 1000) * 1000).toLocaleString('en-US')} times&rdquo;</strong> say how many times the Moon&rsquo;s amount
      the Sun&rsquo;s is. 0.46 times means less than half. In the left and right panels the Moon&rsquo;s bar is only a sliver, because the
      Sun&rsquo;s is so much longer. In the right panel the Sun&rsquo;s bar is cut off at the edge of the panel, because drawn to the same
      scale it would be far wider than the page.
      <br />
      <strong>Look at:</strong> the yellow bar in the middle panel, beside the other two. <strong>What it means:</strong> the Sun is the weaker
      of the two, {n.tidalRatio.toFixed(2)} of the Moon&rsquo;s, only for tidal strength. For the other two it is far stronger.{' '}
      <strong>Why it matters:</strong> tidal strength depends on distance much more than on mass, so a far more massive body that is far away
      can raise a smaller tide than a small body that is close.
      <br />
      <strong>Look at:</strong> the grey slivers in the left and right panels. <strong>What it means:</strong> the Moon&rsquo;s pull and its
      time-dilation strength are tiny beside the Sun&rsquo;s. <strong>Why it matters:</strong> the Moon is not stronger in any way except the
      tide, so the Moon&rsquo;s big share of the tide is not &ldquo;the Moon being stronger&rdquo;. It is the distance.
      <br />
      <strong>Where the real picture comes from.</strong> <em>Measured:</em> the masses and distances, by astronomers; the two round figures
      are the ones NOAA and NASA quote. <em>Calculated here:</em> the three ratios, by this page&rsquo;s physics module.{' '}
      <em>Imagined for explanation:</em> the lengths of the bars, drawn on three separate scales. It carries no guess mark.
    </figcaption>
  )
}
