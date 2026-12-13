import type { CSSProperties } from 'react'
import { onePartInAgeOfUniverse, timeRulerSteps } from '../physics/earlyUniverseRecipe'

// Evidence and Imagination, Experiment 6, audit (Gravity 7 pass), Stage 1: one credited picture in the introduction.
// Wording: docs/audit/evidence-and-imagination/06-draft-wording.md, section G5 (owner's "yes", 2026-12-06).
// Source: ESA, "Planck CMB" (esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB, dated 21 March 2013). Credit as printed on that page: "ESA and the Planck Collaboration".
// Licence as printed on that page: "CC BY-SA 3.0 IGO or ESA Standard Licence". ESA's image terms page, read 2026-12-06, says some images are under CC BY-SA 3.0 IGO and that non-commercial educational use needs no separate request.
// The file was resized (1920 x 960 to 1200 x 600) and re-encoded as JPEG, with no other change, and viewed on 2026-12-06. No other cleared picture was found (docs/audit/evidence-and-imagination/06-research-findings.md).
// Two more pictures, added on 2026-12-06 (draft: docs/audit/evidence-and-imagination/06-draft-wording-intro.md, owner's "all defaults"). Both were viewed on screen after resizing.
//  - NASA/WMAP timeline: Wikimedia Commons "CMB Timeline300 no WMAP.jpg", credit "NASA/WMAP Science Team" (original NASA; modified by Cherkash), licence printed there: Public domain. Resized from 3000 x 1980 to 1400 x 924.
//    Its own labels read: Quantum Fluctuations, Inflation, Afterglow Light Pattern 375,000 yrs., Dark Ages, 1st Stars about 400 million yrs., Development of Galaxies, Planets, etc., Dark Energy Accelerated Expansion,
//    Big Bang Expansion 13.77 billion years.
//  - I Zwicky 18, wide-field view: ESA/Webb "Picture of the Month" potm2403b, released 26 March 2024, credit "ESA/Webb, NASA, CSA, A. Hirschauer, M. Meixner et al.", licence CC BY 4.0 (stated at esawebb.org/copyright, read 2026-12-06:
//    credit to be shown clearly with the wording unaltered). Resized from 2004 x 2050 to 1173 x 1200. The esawebb.org page was read through a fetch helper: it describes a dwarf irregular galaxy about 59 million light-years away and says its content of elements
//    heavier than helium is one of the lowest known in the local Universe; it says nothing about the amount of helium, lithium or deuterium.
// The pictures show no result of the experiment. Nothing is white (CLAUDE.md §14).

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }

export function EarlyUniversePlanckFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-early-universe/planck-cmb-map.jpg`}
        alt="An oval map of the whole sky, speckled with small patches of blue, light green and orange. The colours show tiny differences in the glow that fills the sky."
        width={1200}
        height={600}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 560px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>The oldest light we can see, for comparison.</strong> This is a map of the sky made by the Planck satellite. It shows the glow left over from when the universe was about 380,000 years old. The patch of the story on this page happened much earlier: in the
        first few minutes, long before this light was set free. Nothing in this picture is used to work out the numbers on this page. It is here to show how far back the two stories reach. The map is looked at in the Cosmology chapter, in “The Cosmic Microwave
        Background”.
        <br />
        <em>
          Credit: ESA and the Planck Collaboration. Licence: CC BY-SA 3.0 IGO or the ESA Standard Licence. Source:{' '}
          <a href="https://www.esa.int/ESA_Multimedia/Images/2013/03/Planck_CMB" target="_blank" rel="noopener noreferrer">
            esa.int, Planck CMB, 21 March 2013
          </a>
          . Resized, no other change.
        </em>
      </figcaption>
    </figure>
  )
}

const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')

export function EarlyUniverseTimelineFigure() {
  const oneIn = onePartInAgeOfUniverse(600)
  const tail = timeRulerSteps()[5]
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-early-universe/wmap-timeline.jpg`}
        alt="A trumpet-shaped picture on a black background: the universe's history from a bright glow at the narrow left end, through a coloured oval, a dark band and the first stars, widening to the right with a grid and many small galaxies. White labels name each stage, and a bar underneath reads 13.77 billion years."
        width={1400}
        height={924}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 640px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>Where this page sits in the history of the universe.</strong> This picture, made by NASA’s WMAP team, is a timeline of the whole 13.77 billion years of the universe, from its very first moment at the left to today at the right. Its labels, from left to right: “Quantum Fluctuations” and
        “Inflation” are the very first moments, at the narrow left tip. “Afterglow Light Pattern, 375,000 yrs.” is the coloured oval, the glow that was set free about 375,000 years after the start (ESA’s map, below, says about 380,000 years). “Dark Ages” and “1st Stars, about 400 million yrs.” come next.
        The grid that widens to the right is the universe growing, and the label at the top right, “Dark Energy, Accelerated Expansion”, is the growth speeding up. <strong>The minutes this page is about happened in the narrow tip at the very left, long before the coloured oval.</strong> Ten minutes is about one
        part in {Math.round(oneIn / 1e12)} trillion of the 13.77 billion years, and the oval’s glow was set free when the universe was about {spaced(tail)} times younger than it is today, so on a drawing to scale the minutes would be far too thin to see. Nobody can look at that stretch directly, which is why the test of it is indirect.
        <br />
        <em>
          Credit: NASA/WMAP Science Team (original NASA; modified by Cherkash). Licence: public domain in the United States, as Wikimedia Commons states. Source: Wikimedia Commons, “CMB Timeline300 no WMAP.jpg”. Resized, no other change.
        </em>
      </figcaption>
    </figure>
  )
}

export function EarlyUniverseZwickyFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/evidence-early-universe/i-zwicky-18-webb.jpg`}
        alt="A small, irregular galaxy in the middle of a black sky, a bright blue-white core of young stars wrapped in faint brown filaments of gas. Smaller orange and white galaxies are scattered around it, and a blue companion galaxy shows at the bottom."
        width={1173}
        height={1200}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 460px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>A galaxy with very few heavy elements.</strong> This is the Webb telescope’s view of a small galaxy called I Zwicky 18, about 59 million light-years away. Its content of elements heavier than helium is <strong>one of the lowest of all known galaxies near us</strong>, which is why astronomers
        study galaxies like it. Its bright blue-white middle is young stars, the brown wisps around them are gas, and the small orange blobs scattered around it are much more distant galaxies. It is an example of the kind of galaxy used, <strong>not necessarily one of those measured in this experiment.</strong>
        <br />
        <em>
          Credit: ESA/Webb, NASA, CSA, A. Hirschauer, M. Meixner et al. Licence: CC BY 4.0. Source:{' '}
          <a href="https://esawebb.org/images/potm2403b/" target="_blank" rel="noopener noreferrer">
            esawebb.org, I Zwicky 18 (wide-field view), 26 March 2024
          </a>
          . Resized, no other change.
        </em>
      </figcaption>
    </figure>
  )
}

