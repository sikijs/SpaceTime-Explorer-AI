import { useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import {
  arcsecToMicro,
  DISTANCE_SLIDER_PC,
  distanceReadout,
  edgeDistanceParsecForBrightness,
  errorFraction,
  GAIA_RESULTS,
  GAIA_TECH,
  gaiaNumbers,
  GUESS_STAR_PARSEC,
  lightYearsToParsec,
  parsecToLightYears,
  PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC,
  PROXIMA_LIGHT_YEARS,
} from '../physics/gaiaChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { shiftText } from './GaiaChapterPictures'
import { ExternalLink } from './TidalEffectExperiment'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 4 (Gaia): the field guide, shown after the tutor's explanation (the Gravity 7 standard). The wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1).
// Sources, read on 2026-12-22 (the two image pages as raw HTML by the main session, the rest through a tool that returns summaries, so quotations must be re-checked on the pages): ESA's "Gaia unveils two-billion-star map of
// our Galaxy and beyond", the DR4 pages and image pages, "Gaia discovers a new family of black holes", "Sleeping giant surprises Gaia scientists", "Gaia's decade of discoveries", "Farewell Gaia!", the Gaia fact sheet,
// "Parallax", "Cosmic distances" and the "Fundamental physics" page. Every number comes from the physics module (CLAUDE.md §9). The two pictures are ESA's, credited as printed, "ESA/Gaia/DPAC", licence "CC BY-SA 3.0 IGO
// or ESA Standard Licence" (read in the pages' own HTML): each was downloaded 2026-12-22, checked as a real PNG and viewed, and is used unchanged at its original size, so that no adaptation is made (CC BY-SA 3.0 IGO
// would require an adaptation to be shared under the same licence). Nothing is drawn on a picture by this page. Nothing here says what the learner was asked to predict before they have predicted it (CLAUDE.md §14),
// and the guide appears only after the explanation (CLAUDE.md §12).

const BASE = import.meta.env.BASE_URL
const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', fontSize: '0.95rem', lineHeight: 1.6 } as const
const small = { fontSize: '0.8125rem', lineHeight: 1.6 } as const
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const buttonStyle = { marginRight: '0.5rem', marginBottom: '0.5rem', padding: '0.5rem 1rem', fontSize: '0.875rem' } as const
const CC_PAGE = 'https://www.esa.int/Services/Creative_Commons_Attribution-ShareAlike_3.0_IGO_CC_BY-SA_3.0_IGO_licence'
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')
const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US')
const parsecText = (pc: number) => `${pc >= 1000 ? withCommas(pc) : sig(pc)} parsec${pc === 1 ? '' : 's'}`
const percentText = (fraction: number) => {
  const p = fraction * 100
  return `${p >= 10 ? withCommas(p) : Number(p.toPrecision(2)).toString()} percent`
}

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.75rem', paddingTop: '1rem', borderTop: `2px solid ${GUIDE}` }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Deeper({ items }: { items: { href: string; label: string; what: string }[] }) {
  return (
    <div style={{ ...small, marginTop: '0.5rem' }}>
      <strong>Go deeper</strong> (links open in a new tab):
      <ul style={{ margin: '0.25rem 0 0', paddingLeft: '1.25rem' }}>
        {items.map((i) => (
          <li key={i.href}>
            <ExternalLink href={i.href}>{i.label}</ExternalLink>: {i.what}
          </li>
        ))}
      </ul>
    </div>
  )
}

const LINK = {
  parallax: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Parallax', label: 'ESA: Parallax', what: 'the finger-and-eye trick (14 June 2013).' },
  distances: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Cosmic_distances', label: 'ESA: Cosmic distances', what: 'light-years, parsecs and how fine Gaia’s measurements are (15 August 2025).' },
  study: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/How_does_Gaia_study_the_Milky_Way', label: 'ESA: How does Gaia study the Milky Way?', what: 'how the 6 centimetres between your eyes become 300 million kilometres (15 August 2025).' },
  howFar: { href: 'https://www.cosmos.esa.int/web/gaia/dr3-how-far-away-are-the-stars', label: 'ESA: How far away are the stars?', what: 'parallax explained with a sky map and an animation (13 June 2022).' },
  perf: { href: 'https://www.cosmos.esa.int/web/gaia/science-performance', label: 'ESA: Gaia science performance', what: 'the predicted errors used in the second try-it (the page says it was last updated in 2022).' },
  factsheet: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_factsheet', label: 'ESA: Gaia factsheet', what: 'the mission’s facts and planned precision (15 August 2025).' },
  farewell: { href: 'https://www.esa.int/Enabling_Support/Operations/Farewell_Gaia%21_Spacecraft_operations_come_to_an_end', label: 'ESA: Farewell Gaia!', what: 'how Gaia’s operations ended, on 27 March 2025.' },
  dr4: { href: 'https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-unveils-two-billion-star-map-of-our-galaxy-and-beyond', label: 'ESA: Gaia unveils two-billion-star map of our Galaxy and beyond', what: 'the Release 4 press article of 2 December 2026.' },
  dr4stars: { href: 'https://www.cosmos.esa.int/web/gaia/dr4-stars', label: 'ESA: Gaia Release 4, stars', what: 'Proxima Centauri and other stars in Release 4 (2 December 2026).' },
  dr4stories: { href: 'https://www.cosmos.esa.int/web/gaia/dr4-stories', label: 'ESA: Gaia Release 4 stories', what: 'twenty stories from the release (the titles were read).' },
  bhPage: { href: 'https://www.esa.int/media/about-us/directorates/science/gaia/gaia-s-new-data-release-reveals-23-dormant-black-holes', label: 'ESA: the dormant black holes picture', what: 'the picture in section 4, with ESA’s caption, credit and licence (2 December 2026).' },
  colourPage: { href: 'https://www.esa.int/media/about-us/directorates/science/gaia/the-milky-way-in-full-colour-from-gaia-s-data-release-4', label: 'ESA: The Milky Way in full colour from Gaia’s Data Release 4', what: 'the picture in section 4, with ESA’s caption, credit and licence (2 December 2026).' },
  bh12: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Gaia_discovers_a_new_family_of_black_holes', label: 'ESA: Gaia discovers a new family of black holes', what: 'Gaia BH1 and BH2 (30 March 2023).' },
  bh3: { href: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/Sleeping_giant_surprises_Gaia_scientists', label: 'ESA: Sleeping giant surprises Gaia scientists', what: 'Gaia BH3 (16 April 2024).' },
  decade: { href: 'https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-s-decade-of-discoveries-unravelling-the-intricacies-of-our-galaxy', label: 'ESA: Gaia’s decade of discoveries', what: 'the Milky Way’s warp, the Gaia-Sausage-Enceladus merger and star streams (19 December 2023).' },
  physics: { href: 'https://sci.esa.int/web/gaia/-/31446-fundamental-physics', label: 'ESA: Fundamental physics', what: 'what Gaia was designed to test about light bending (aims only; last updated 1 September 2019).' },
  education: { href: 'https://www.cosmos.esa.int/web/gaia/education-materials', label: 'ESA: Gaia education materials', what: 'a free 3D viewer of Gaia’s stars, paper and LEGO models of Gaia, and teacher resources.' },
  mission: { href: 'https://arxiv.org/abs/1609.04153', label: 'Gaia Collaboration (2016): The Gaia mission (arXiv)', what: 'the mission paper (a technical page for astronomers).' },
  dr3paper: { href: 'https://arxiv.org/abs/2208.00211', label: 'Gaia Collaboration (2023): Gaia Data Release 3, summary (arXiv)', what: 'what Release 3 contains (a technical page for astronomers).' },
}

// A credited picture with its full caption (CLAUDE.md §14): where it comes from, what it shows, what to look at.
function Figure({ file, alt, width, height, pageHref, pageLabel, children }: { file: string; alt: string; width: number; height: number; pageHref: string; pageLabel: string; children: ReactNode }) {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img src={`${BASE}images/our-eyes-gaia/${file}`} alt={alt} width={width} height={height} loading="lazy" decoding="async" style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: `min(100%, ${width}px)` }} />
      <figcaption style={captionStyle}>
        <em>
          Credit: ESA/Gaia/DPAC, CC BY-SA 3.0 IGO (ESA’s page gives the licence as “CC BY-SA 3.0 IGO or ESA Standard Licence”), via <ExternalLink href={pageHref}>{pageLabel}</ExternalLink>. Reused under the terms of <ExternalLink href={CC_PAGE}>ESA’s CC BY-SA 3.0 IGO page</ExternalLink>, with the credit and the licence named. The original size ({width} × {height} pixels), with no change and nothing drawn on it by this page; an edited copy would have to be shared under the same licence.
        </em>
        {children}
      </figcaption>
    </figure>
  )
}

// ---- Section 1: from a distance to a shift (try it) ----
const REAL_CASES: { id: string; label: string; lightYears: number; says: string }[] = [
  { id: 'proxima', label: 'Proxima Centauri, the nearest star', lightYears: PROXIMA_LIGHT_YEARS, says: 'ESA’s Release 4 page: 4.24 light-years, and its sideways speed measured to “±33 cm/s”.' },
  { id: 'nearest', label: 'The nearest of Release 4’s new dormant black holes', lightYears: GAIA_RESULTS.dr4BlackHoles.nearestLightYears, says: 'ESA: the closest of the 23 new dormant black holes is about 650 light-years away. The shift here is that of its companion star, whose wobble gave the black hole away.' },
  { id: 'bh1', label: 'Gaia BH1', lightYears: GAIA_RESULTS.bh1.lightYears, says: 'ESA (30 March 2023): 1,560 light-years away, in Ophiuchus, about 10 Suns in weight. The shift is that of its companion star.' },
  { id: 'bh2', label: 'Gaia BH2', lightYears: GAIA_RESULTS.bh2.lightYears, says: 'ESA (30 March 2023): 3,800 light-years away, in Centaurus, about 10 Suns in weight. The shift is that of its companion star.' },
]

function ShiftTry() {
  const [log, setLog] = useState(Math.log10(GUESS_STAR_PARSEC))
  const [jump, setJump] = useState<string | null>(null)
  const pc = Math.pow(10, log)
  const r = distanceReadout(pc)
  const example = REAL_CASES.find((c) => c.id === jump)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="gaia-guide-shift">
      <label htmlFor="gaia-guide-shift-slider" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>
        Try it: a star {parsecText(pc)} away ({sig(r.lightYears)} light-years)
      </label>
      <input
        id="gaia-guide-shift-slider"
        type="range"
        min={Math.log10(DISTANCE_SLIDER_PC.min)}
        max={Math.log10(DISTANCE_SLIDER_PC.max)}
        step={0.01}
        value={log}
        onChange={(event) => {
          setJump(null)
          setLog(Number(event.target.value))
        }}
        aria-label="Star's distance, from 0.5 to 100,000 parsecs, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <div style={{ margin: '0.5rem 0' }}>
        {REAL_CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => {
              setJump(c.id)
              setLog(Math.log10(lightYearsToParsec(c.lightYears)))
            }}
            className={`toggle-button${jump === c.id ? ' is-selected' : ''}`}
            style={buttonStyle}
          >
            {c.label} ({c.lightYears < 10 ? c.lightYears : withCommas(c.lightYears)} light-years)
          </button>
        ))}
      </div>
      <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
        A star at this distance shifts by <strong>{shiftText(r.shiftArcsec)}</strong>. In the three units, that is {sig(r.shiftArcsec)} arcseconds, {sig(r.shiftMilliArcsec)} milliarcseconds and {sig(r.shiftMicroArcsec)} microarcseconds. The jump between its two views six months apart is {shiftText(r.swingArcsec)}.
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }}>
        {example !== undefined ? example.says : 'No real star is named at this setting, so this page names none.'} The shift is this page’s own sum (1 ÷ distance in parsecs, with ESA’s 3.26 light-years to the parsec). Your distance is a trial value.
      </p>
    </div>
  )
}

// ---- Section 2: how good is good enough (try it) ----
function BrightnessTry() {
  const [gIndex, setGIndex] = useState(2)
  const [log, setLog] = useState(Math.log10(1000))
  const row = PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC[gIndex]
  const pc = Math.pow(10, log)
  const edge = edgeDistanceParsecForBrightness(row.g)!
  const shiftMicro = arcsecToMicro(1 / pc)
  return (
    <div style={{ margin: '0.75rem 0', padding: '0.75rem 1rem', border: `1px solid ${GUIDE}`, borderRadius: '6px' }} data-testid="gaia-guide-brightness">
      <div style={{ marginBottom: '0.5rem', fontWeight: 'bold' }}>Try it: ESA’s predicted error for a star of a given brightness, beside a star’s shift</div>
      <div style={{ margin: '0.5rem 0' }}>
        {PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC.map((r, i) => (
          <button key={r.g} type="button" onClick={() => setGIndex(i)} className={`toggle-button${gIndex === i ? ' is-selected' : ''}`} style={buttonStyle}>
            Brightness {r.g}
          </button>
        ))}
      </div>
      <label htmlFor="gaia-guide-brightness-slider" style={{ display: 'block', margin: '0.5rem 0', fontWeight: 'bold' }}>
        Distance of the star: {parsecText(pc)}
      </label>
      <input
        id="gaia-guide-brightness-slider"
        type="range"
        min={Math.log10(DISTANCE_SLIDER_PC.min)}
        max={Math.log10(DISTANCE_SLIDER_PC.max)}
        step={0.01}
        value={log}
        onChange={(event) => setLog(Number(event.target.value))}
        aria-label="Star's distance, from 0.5 to 100,000 parsecs, on a log scale"
        style={{ width: '100%', maxWidth: '640px' }}
      />
      <p style={{ ...paragraph, margin: '0.5rem 0 0.25rem' }}>
        ESA predicted, before the release, an error of <strong>{row.dr4} microarcseconds</strong> in Release 4 and <strong>{row.dr5}</strong> in Release 5 for a star of brightness {row.g} (a bigger number is a fainter star). A star {parsecText(pc)} away shifts by {sig(shiftMicro)} microarcseconds, so the Release 4 error would be <strong>{percentText(errorFraction(row.dr4, pc))}</strong> of the shift and the Release 5 error {percentText(errorFraction(row.dr5, pc))}.
      </p>
      <p style={{ ...paragraph, marginBottom: 0 }}>
        The shift would equal the Release 4 error at {parsecText(edge)} ({withCommas(parsecToLightYears(edge))} light-years): the edge, not a limit that can be used (this page’s own sum). These are ESA’s predictions, not measured values, and your distance is a trial value.
      </p>
    </div>
  )
}

export function GaiaChapterFieldGuide() {
  const t = GAIA_TECH
  const r = GAIA_RESULTS
  const n = gaiaNumbers()
  const shiftLook: LookFor[] = [
    {
      look: 'what the shift does as you move the slider from a star like Proxima towards a black hole’s companion star.',
      means: `Proxima Centauri, at ${PROXIMA_LIGHT_YEARS} light-years, shifts by ${shiftText(distanceReadout(lightYearsToParsec(PROXIMA_LIGHT_YEARS)).shiftArcsec)}; the companion of Gaia BH1, at ${withCommas(r.bh1.lightYears)} light-years, by ${shiftText(distanceReadout(lightYearsToParsec(r.bh1.lightYears)).shiftArcsec)}; and that of Gaia BH2, at ${withCommas(r.bh2.lightYears)} light-years, by ${shiftText(distanceReadout(lightYearsToParsec(r.bh2.lightYears)).shiftArcsec)}.`,
      matters: 'the farther the star, the smaller the shift, down to a thousandth or a few thousandths of an arcsecond for the black holes’ companions. Gaia’s precision, which can measure shifts that small, also lets it see the small wobble of a star pulled by an unseen companion (ESA).',
    },
  ]
  const brightnessLook: LookFor[] = [
    {
      look: 'what happens to the percentage as you pick a fainter star, and again as you slide the distance.',
      means: `for a star at 1,000 parsecs the predicted Release 4 error is ${percentText(errorFraction(10, 1000))} of the shift at brightness 13 and ${percentText(errorFraction(835, 1000))} at brightness 20.7. Going farther makes every one of them bigger in the same proportion.`,
      matters: 'how well a distance can be measured depends on two things together: how far the star is and how bright it is. This page names no point at which a measurement counts as good.',
    },
  ]
  const colourLook: LookFor[] = [
    {
      look: 'the bright band across the middle, and the dark wisps that cut across it.',
      means: 'ESA says the band is the plane of our galaxy, a flattened disc seen edge-on that holds most of its stars, and the dark wisps are clouds of gas and dust that absorb the light of the stars behind them.',
      matters: 'we live inside the disc, so we see it from the side, and the dust hides stars behind it. Gaia’s map shows both the stars and the dust that gets in the way.',
    },
    {
      look: 'the two small clouds near the bottom right.',
      means: 'ESA names them as the neighbouring galaxies, the Large and Small Magellanic Clouds. Release 4 gave the first direct 3D map of the Large Magellanic Cloud’s disc from parallax, which it found to be warped.',
      matters: 'the same shift that gives the distance of a nearby star gave the shape of a whole neighbouring galaxy.',
    },
  ]
  const bhLook: LookFor[] = [
    {
      look: 'the three yellow circles and the white circles in each part of the picture.',
      means: `ESA says Gaia BH1, BH2 and BH3 (yellow) were found before Release 4, and the ${r.dr4BlackHoles.newOnes} new ones (white) in it, ${r.dr4BlackHoles.total} in all. The top part is the sky, the lower left a model of our galaxy seen from above, and the lower right a zoom on a patch 20,000 light-years wide, centred on the Sun, with rings at 3,000 and 6,000 light-years.`,
      matters: 'every one of them was found from the wobble of a visible star, not from light the black hole gives off, which is why it takes a precise map of star motions to see them.',
    },
    {
      look: 'where the dots sit in the lower-left model, compared with the size of the galaxy.',
      means: 'they are all in a small patch near the Sun’s place in the disc.',
      matters: 'this page’s own reading, which ESA’s caption does not state: a wobble can be measured only for stars close enough for Gaia’s precision to show it, so the black holes found are the ones near us, not the only ones there are.',
    },
  ]

  return (
    <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: `4px solid ${GUIDE}` }} data-testid="gaia-field-guide">
      <h3 style={{ margin: '0 0 0.5rem', color: GUIDE }}>Field guide: Gaia</h3>
      <p style={{ ...paragraph, color: 'var(--text-muted)' }}>
        This guide is for exploring. It has two things to try, two credited pictures from ESA, the story of the mission, what it found, and where it stands today. It follows the same standard as the rest of the chapter: where a sum is this page’s own, it says so.
      </p>

      <Section n={1} title="From a distance to a shift (try it)">
        <p style={paragraph}>
          The chapter’s one formula turns a distance into a shift. Choose a distance, or one of the real cases. Where an ESA page gives a distance, this page uses it; the shift is this page’s own sum.
        </p>
        <ShiftTry />
        <CaptionBlock
          title="the try-it above"
          intro="One slider and four buttons. The slider is a trial distance; the buttons are real cases whose distances ESA gives."
          bullets={[
            <>
              <strong>The first sentence under the buttons</strong> says the shift in three units and the jump between the two views. <strong>The line below it</strong> quotes what ESA says about the real case, where you chose one.
            </>,
            <>
              <strong>Units.</strong> An arcsecond is 1/3,600 of a degree; a milliarcsecond is a thousandth of that and a microarcsecond a millionth of it. A parsec is 3.26 light-years.
            </>,
          ]}
          worked={
            <>
              Gaia BH1’s companion star is {withCommas(r.bh1.lightYears)} light-years away. {withCommas(r.bh1.lightYears)} ÷ 3.26 = {sig(lightYearsToParsec(r.bh1.lightYears))} parsecs, and 1 ÷ {sig(lightYearsToParsec(r.bh1.lightYears))} = {sig(distanceReadout(lightYearsToParsec(r.bh1.lightYears)).shiftArcsec)} arcsecond, which is {sig(distanceReadout(lightYearsToParsec(r.bh1.lightYears)).shiftMilliArcsec)} milliarcseconds.
            </>
          }
          lookFor={shiftLook}
          whereFrom={
            <>
              <em>Stated:</em> the distances of Proxima Centauri, the nearest new black hole, Gaia BH1 and Gaia BH2, by ESA. <em>Calculated here:</em> every shift, from the formula of Picture 1. <em>Imagined:</em> the slider’s distance, which is your own trial value, and the guess that these black holes’ companion stars shift by exactly the amount worked out (ESA gives rounded distances).
            </>
          }
        />
        <Deeper items={[LINK.parallax, LINK.distances, LINK.study, LINK.howFar]} />
      </Section>

      <Section n={2} title="How good is good enough (try it)">
        <p style={paragraph}>
          Choose a brightness to see ESA’s predicted error for it, and a distance to see how big that error is beside the star’s shift. ESA’s numbers are predictions made before the release, and this page names no cut-off for a good measurement.
        </p>
        <BrightnessTry />
        <CaptionBlock
          title="the try-it above"
          intro="Nine brightness buttons and one distance slider. The buttons are the rows of ESA’s table of predicted errors; the slider is a trial distance."
          bullets={[
            <>
              <strong>The sentence under the slider</strong> gives ESA’s predicted error for Release 4 and Release 5, and each as a percent of the shift of a star at your distance. <strong>The last line</strong> gives the distance at which the shift would equal the Release 4 error.
            </>,
            <>
              <strong>Brightness</strong> is the number astronomers give to how bright a star looks: the bigger the number, the fainter the star.
            </>,
          ]}
          worked={
            <>
              At brightness 15, ESA predicts {PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC[2].dr4} microarcseconds. At 1,000 parsecs a star shifts by {withCommas(arcsecToMicro(1 / 1000))} microarcseconds, so {PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC[2].dr4} ÷ {withCommas(arcsecToMicro(1 / 1000))} = {percentText(errorFraction(PREDICTED_PARALLAX_ERRORS_MICRO_ARCSEC[2].dr4, 1000))}.
            </>
          }
          lookFor={brightnessLook}
          whereFrom={
            <>
              <em>Stated by ESA:</em> the predicted errors (its science-performance table, last updated in 2022, so predictions and not measured values). <em>Calculated here:</em> the percents and the edge distance. <em>Imagined:</em> the slider’s distance, which is your own trial value.
            </>
          }
        />
        <Deeper items={[LINK.perf, LINK.factsheet]} />
      </Section>

      <Section n={3} title="Gaia’s story">
        <p style={paragraph}>
          <strong>Launch and orbit.</strong> Gaia was launched on {t.launchDate} on a {t.rocket} rocket and flew to L2, where it looped slowly round the Sun-Earth point. Two telescopes {t.basicAngleDegrees}° apart shared one camera of about a billion pixels, and the spacecraft spun once every {t.spinHours} hours while its spin axis wheeled round about every {t.precessionDays} days, so that each star crossed the camera about {t.looksPerStar} times in five years.
        </p>
        <p style={paragraph}>
          <strong>Observing.</strong> Science observing ran from July 2014 (the pages give 25 or 27 July) until {t.observingEnd}, “more than three trillion observations of two billion stars” (ESA’s factsheet and mission page). The data came in releases: the first in 2016, the second in 2018, an early part of the third in December 2020, Data Release 3 on {t.dr3.date}, and Data Release 4 on {t.dr4.date}.
        </p>
        <p style={paragraph}>
          <strong>The end.</strong> On {t.retired}, ESA moved Gaia out of L2 into an orbit round the Sun, at least {withCommas(t.retirementMinKm / 1e6)} million kilometres from Earth for at least the next century, and switched off its instruments and subsystems one by one (ESA, “Farewell Gaia!”).
        </p>
        <Deeper items={[LINK.farewell, LINK.mission, LINK.factsheet]} />
      </Section>

      <Section n={4} title="What Gaia found">
        <Figure
          file="gaia-dr4-full-colour-2000x1000.png"
          alt="An all-sky map of the stars of the Milky Way in a flat rectangular projection on a dark blue-grey background: a bright horizontal band, white to orange and brightest at the centre, crossed by dark wisps of dust, with two small compact clouds at the lower right."
          width={2000}
          height={1000}
          pageHref={LINK.colourPage.href}
          pageLabel="ESA’s picture “The Milky Way in full colour from Gaia’s Data Release 4”"
        >
          <br />
          <strong>An all-sky view of the stars in the Milky Way, and the neighbouring Large and Small Magellanic Clouds (bottom right), from Gaia’s Data Release 4: the total light detected in each pixel, coloured by combining it with the blue and red light recorded (ESA’s caption, 2 December 2026).</strong>
          <CaptionBlock
            title="the Release 4 full-colour picture"
            intro="The whole sky, flattened into a rectangle, as Gaia saw it. It is the same for every reader; nothing has been drawn on it."
            bullets={[
              <>
                <strong>The bright band</strong> is the plane of our galaxy, seen edge-on; its centre, in the middle of the picture, “shines vividly with the light of millions of stars” (ESA). <strong>The dark wisps</strong> are clouds of gas and dust. <strong>The two small clouds</strong> at the lower right are the Large and Small Magellanic Clouds, neighbouring galaxies.
              </>,
              <>
                <strong>Colour.</strong> ESA says the colour comes from combining each pixel’s total light with the amount of blue and red light Gaia recorded there. The caption gives no colour scale, so this page does not say which colour means what.
              </>,
            ]}
            worked={
              <>
                ESA says the picture captures the light of “more than two billion stars”, and that Gaia measures a parallax for about 1 percent of the stars in the Milky Way. So the glow in the picture is the light of about a hundredth of our galaxy’s stars, and the rest are too faint or too far for Gaia to separate (the last half is this page’s own reading, not a statement of ESA’s).
              </>
            }
            lookFor={colourLook}
            whereFrom={
              <>
                <em>Measured, by Gaia:</em> the picture, credited “ESA/Gaia/DPAC” (with acknowledgements to Sandro Moreira and Andre Moitinho of the University of Lisbon and the Gaia Archive Visualisation Service); its caption is ESA’s. <em>Not on the picture:</em> a colour scale or any distance. <em>Calculated here:</em> nothing. <em>Imagined:</em> nothing.
              </>
            }
          />
        </Figure>
        <Figure
          file="gaia-dr4-dormant-black-holes.png"
          alt="A collage of three pictures with 26 black holes marked by circles and labelled BH1 to BH26: at the top an oval map of the sky with a bright horizontal band; at the lower left a model of our galaxy seen from above with a few dots near the Sun's place; at the lower right a zoom on a patch of sky 20,000 light-years wide, centred on the Sun, with dashed circles at 3,000 and 6,000 light-years."
          width={2250}
          height={2250}
          pageHref={LINK.bhPage.href}
          pageLabel="ESA’s picture “Gaia’s new data release reveals 23 dormant black holes”"
        >
          <br />
          <strong>A composite image showing the locations of all 26 dormant stellar-mass black holes discovered by Gaia: Gaia BH1, BH2 and BH3 in yellow and the new discoveries in white (ESA’s caption, 2 December 2026).</strong> This file is large (about 8.7 MB), so it may take a moment to appear.
          <CaptionBlock
            title="the dormant black holes picture"
            intro="Three views of the same 26 black holes. It is the same for every reader; nothing has been drawn on it by this page."
            bullets={[
              <>
                <strong>The top part</strong> is where the black holes lie on the sky, on Gaia’s map in an oval. <strong>The lower left</strong> is a model image of our galaxy as seen from above the disc, with the black holes’ positions on it. <strong>The lower right</strong> zooms in on that view, centred on the Sun, over a patch 20,000 light-years wide; the two dashed rings are 3,000 and 6,000 light-years from the Sun (ESA’s caption).
              </>,
              <>
                <strong>The circles and labels.</strong> Yellow marks the three found before Release 4; white marks the new ones. The labels BH1 to BH26 are ESA’s own numbering for this picture.
              </>,
            ]}
            worked={
              <>
                {r.dr4BlackHoles.newOnes} + 3 = {r.dr4BlackHoles.total}. ESA says all 23 new ones are more than {r.dr4BlackHoles.moreThanSuns} Suns in weight, the heaviest about {r.dr4BlackHoles.heaviestSuns} Suns and the nearest about {r.dr4BlackHoles.nearestLightYears} light-years away. For that nearest one, {r.dr4BlackHoles.nearestLightYears} ÷ 3.26 = {sig(lightYearsToParsec(r.dr4BlackHoles.nearestLightYears))} parsecs, so its companion star shifts by about {shiftText(distanceReadout(lightYearsToParsec(r.dr4BlackHoles.nearestLightYears)).shiftArcsec)} (this page’s own sum).
              </>
            }
            lookFor={bhLook}
            whereFrom={
              <>
                <em>Measured, by Gaia:</em> the positions of the black holes’ companion stars and the black holes’ masses worked out from their wobbles; the picture is credited “ESA/Gaia/DPAC” and its caption is ESA’s. <em>A model, not a photograph:</em> the lower-left galaxy is ESA’s model image. <em>Calculated here:</em> the shift in the worked moment. <em>Imagined:</em> nothing.
              </>
            }
          />
        </Figure>
        <p style={paragraph}>
          <strong>The counts.</strong> Data Release 3 ({t.dr3.date}) had {withCommas(t.dr3.sources)} sources, {withCommas(t.dr3.fullAstrometry)} of them with a full position solution and {withCommas(t.dr3.radialVelocities)} with a speed along the line of sight, about {r.dr3Terabytes} terabytes of data, with over {withCommas(r.dr3Binaries)} binary stars, {withCommas(r.dr3Asteroids)} asteroids and {withCommas(r.dr3VariableStars)} variable stars. Data Release 4 ({t.dr4.date}) is about {r.dr4Terabytes} terabytes, {r.dr4Terabytes / r.dr3Terabytes} times as much, from {t.dr4.months} months of observing, with more than {withCommas(r.dr4VariableStars)} variable stars and, for the first time, the lower-level observation-by-observation data. ESA describes it with three counts: about {t.dr4.objects} objects processed, “nearly two billion stars” in its map, and a parallax for “{t.dr4.parallaxStars} stars”, about 1 percent of the stars in the Milky Way.
        </p>
        <p style={paragraph}>
          <strong>Black holes.</strong> Gaia spots a dormant black hole, one that is not feeding and so gives off no light, by the telltale wobble of the star that orbits it. Gaia BH1 ({withCommas(r.bh1.lightYears)} light-years, in {r.bh1.constellation}) and Gaia BH2 ({withCommas(r.bh2.lightYears)} light-years, in {r.bh2.constellation}), about {r.bh1.suns} Suns each, were found in Data Release 3. Gaia BH3, announced on {r.bh3.announced}, weighs about {r.bh3.suns} Suns, which ESA said made it the heaviest of its kind known in the Milky Way, ahead of Cygnus X-1 at about {r.bh3.previousMilkyWayRecordSuns}. Data Release 4 added {r.dr4BlackHoles.newOnes} more, so {r.dr4BlackHoles.total} in all, the heaviest about {r.dr4BlackHoles.heaviestSuns} Suns. ESA says they formed from stars at least {r.dr4BlackHoles.progenitorMinSuns} times heavier than the Sun. What happens to such stars is the subject of the Black Holes chapters.
        </p>
        <p style={paragraph}>
          <strong>Our galaxy’s history.</strong> ESA’s review of Gaia’s decade (19 December 2023) says the galaxy’s disc is warped, probably by an ongoing collision with a smaller galaxy, likely the Sagittarius dwarf galaxy, “which has smashed through our galaxy’s disc three times”; that about {r.gseMergerBillionYearsAgo} billion years ago a galaxy merged with ours, leaving about {withCommas(r.gseStars)} stars moving oddly (the Gaia-Sausage-Enceladus merger); and that streams of stars are the remains of galaxies torn apart by the Milky Way.
        </p>
        <p style={paragraph}>
          <strong>Nearby stars and planets.</strong> Release 4 measures the sideways speed of Proxima Centauri to “±{r.proximaVelocityCmPerSecond} cm/s”, which ESA says is better than the GPS of an average smartphone. ESA also says an initial list of Release 4 identifies “{r.dr4Exoplanets}”.
        </p>
        <p style={paragraph}>
          <strong>Gaia and relativity.</strong> ESA’s “Fundamental physics” page says very accurate positions have to allow for the bending of starlight by gravity, and that Gaia was designed to measure how much it bends (the parameter γ, which general relativity says is {r.fundamentalPhysics.gamma}) to about {r.fundamentalPhysics.aimedPrecision.toExponential(0).replace('e-7', ' × 10⁻⁷')}. These are aims set before launch; no page read gives a result.
        </p>
        <Deeper items={[LINK.dr4, LINK.dr4stars, LINK.dr4stories, LINK.bh12, LINK.bh3, LINK.decade, LINK.physics, LINK.dr3paper]} />
      </Section>

      <Section n={5} title="Where Gaia stands in December 2026">
        <p style={paragraph}>
          Gaia stopped observing on {t.observingEnd} and was retired on {t.retired}. Its data live on: Release 4 appeared on {t.dr4.date}, with {t.dr4.months} months of observing, about half of what Gaia gathered over its 11 years (ESA). Release 5, with all of it, is expected “{t.dr5}”.
        </p>
        <p style={{ ...small, color: 'var(--text-muted)' }}>
          <strong>Facts that may change:</strong> any further release; counts for Release 4, which ESA gives in three ways; the number of known dormant black holes. This guide was written as of 22 December 2026 from pages read that day through a tool that summarises pages, with the two image pages read raw.
        </p>
        <Deeper items={[LINK.dr4, LINK.education]} />
      </Section>

      <Section n={6} title="Next">
        <p style={{ ...paragraph, marginBottom: 0 }}>
          The next chapter looks at TESS, a telescope that watches for the tiny dimming of a star when a planet passes in front of it, and what that dimming tells us about the planet’s size.
        </p>
      </Section>

      <p style={{ ...small, color: 'var(--text-muted)', marginTop: '1.5rem' }}>
        <strong>Where this guide comes from.</strong> The two pictures and their captions are ESA’s. The page’s own sums, marked on the page, are: every shift (1 ÷ distance in parsecs, from ESA’s definition of the parsec), the distances in parsecs from ESA’s light-years, every error as a percent of a shift, the edge distance for a given error, the shift of a black hole’s companion star. The reading of why the black holes found are near the Sun is this page’s own. A measured precision for Release 3 or 4 was not found on any page read, so this page gives none. About {n.factsheetErrorMicroArcsec} microarcseconds is ESA’s planned figure for faint stars, from the factsheet.
      </p>
    </div>
  )
}
