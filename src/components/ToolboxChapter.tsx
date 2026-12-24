import { useEffect } from 'react'
import { distanceForAngleKm, FAMILIES, steinShiftArcsec, STEIN_2051B_SHIFT_MAS, TECHNIQUES, TELESCOPE_IDS, usageGrid } from '../physics/techniqueToolbox'
import {
  DrawingLensGeometry,
  drawingLensGeometryCaption,
  DrawingMicrolensing,
  drawingMicrolensingCaption,
  DrawingStrongWeak,
  drawingStrongWeakCaption,
  DrawingTimeDelay,
  drawingTimeDelayCaption,
} from './ToolboxChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'
import { Card, heading, Label, Links, nameOf, paragraph, UsedBy } from './ToolboxCard'
import { ToolboxFamilies } from './ToolboxFamilies'
import { ToolboxFamiliesTwo } from './ToolboxFamilies2'
import { ToolboxFamiliesThree } from './ToolboxFamilies3'
import { ToolboxLinksList, ToolboxWhatThisPageIs, ToolboxWordsBox } from './ToolboxExtras'

// Our Eyes in Space, Chapter 10: "The Toolbox: How the Eight Telescopes Look" (docs/experiments/our-eyes-in-space/chapter-10-toolbox.md).
// BUILD STEPS 3 TO 6 (2026-12-24): the introduction, the "Words and formulas" box and the "Want to know more?" list (`ToolboxExtras.tsx`), the "who uses what" grid, the lensing family (here), families 2 to 4 (`ToolboxFamilies.tsx`), 5 to 8 (`ToolboxFamilies2.tsx`) and 9 to 12 (`ToolboxFamilies3.tsx`), and the closing note.
// All wording is Claude's DRAFT of 2026-12-24, for the owner's approval (CLAUDE.md §28.1). Which telescope uses which technique, and each page behind it, comes from `techniqueToolbox.ts`.
// A reference chapter: no prediction, no controls and no tutor (spec decision 3), so it has no "What you learned" summary.

/** The families that have cards so far (the grid links a row to its card only where one exists). */
const BUILT_FAMILIES = new Set(['lensing', 'glare', 'planets', 'spectroscopy', 'distance', 'motion', 'change', 'surveys', 'oldest-light', 'xray', 'combining', 'craft'])

function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}

function Grid() {
  const grid = usageGrid()
  const familyTitle = (id: string) => FAMILIES.find((f) => f.id === id)!.title
  return (
    <>
      <ResultsTable
        minWidth={820}
        head={['Technique', ...TELESCOPE_IDS.map(nameOf)]}
        rows={grid.map((row) => [
          <span key="n">
            {BUILT_FAMILIES.has(row.family) ? <a href={`#tb-${row.id}`}>{row.name}</a> : row.name}
            <br />
            <span style={{ fontSize: '0.75rem' }}>{familyTitle(row.family)}</span>
          </span>,
          ...row.marks.map((m, i) => (
            <span key={i} aria-label={m === 'used' ? 'used' : m === 'planned' ? 'planned' : 'not listed'} title={m === 'used' ? 'used' : m === 'planned' ? 'planned' : ''}>
              {m === 'used' ? '●' : m === 'planned' ? '○' : ''}
            </span>
          )),
        ])}
      />
      <SwipeHint />
    </>
  )
}

export function ToolboxChapter({ onComplete }: { onComplete?: () => void; onTutorComplete?: () => void }) {
  // A reference page has nothing to run, so visiting it counts as done.
  useEffect(() => {
    onComplete?.()
  }, [onComplete])

  const coinKm = distanceForAngleKm(1, steinShiftArcsec())
  const named = TECHNIQUES.filter((t) => !t.overview).length

  return (
    <section data-testid="toolbox-chapter">
      <h3 style={{ margin: '0 0 0.5rem' }}>The Toolbox: How the Eight Telescopes Look</h3>

      <p style={paragraph}>
        You can look at the same star in many different ways. You can measure how bright it is, or how its brightness changes from hour to hour. You can split its light into colours and see which colours are missing. You can measure exactly where it sits in the sky, or check whether a galaxy far in front of it has bent its light on the way to us. Each way of looking is called a <strong>technique</strong>, and each answers a different question.
      </p>
      <p style={paragraph}>
        You have met eight telescopes: Hubble, Chandra, Planck, Gaia, TESS, Webb, Euclid and Roman. Many of them share techniques. Hubble and Webb can block a star’s glare to see what is beside it, and Roman will try the same. Hubble, Webb, Euclid and Gaia have all seen light bent by gravity. Gaia and TESS both watch for stars that brighten or dim. What makes each telescope different is the combination it uses, and the light it uses it on.
      </p>
      <p style={paragraph}>
        This chapter is the toolbox. It has one card for each technique, with a plain explanation, a picture where a picture helps, the names of the telescopes that use it and a link to a page from NASA or ESA for anyone who wants more. It adds no experiment and asks for no guess. It is for looking things up, and you can read it in any order.
      </p>

      <h4 style={heading}>How to use this page</h4>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
        <li>
          <strong>The grid below</strong> shows every technique against the eight telescopes, so you can see the whole toolbox at a glance. A technique’s name is a link to its card once its card is on the page.
        </li>
        <li>
          <strong>“Used by”</strong> on each card names the telescopes and the chapter that took each apart. A telescope is named only where a page from NASA, ESA or the mission itself says that it does it. If a telescope is missing from a card, it may still do it; it means that no such page was found.
        </li>
        <li>
          <strong>“Planned”</strong> means that the technique belongs to a survey or an instrument that has not yet produced results, or that the page gives a forecast and not a result. Roman launched on 30 August 2026 and is being tested, so all of its entries are planned. This page is a snapshot of December 2026.
        </li>
      </ul>

      <ToolboxWordsBox />
      <ToolboxLinksList />

      <h4 id="toolbox-grid" style={heading}>
        Who uses what
      </h4>
      <p style={paragraph}>
        One row for each of the {named} techniques, in the order of the cards. <strong>●</strong> means that an official page says the telescope uses it. <strong>○</strong> means planned. An empty cell means that no page was found that says so.
      </p>
      <Grid />

      <h4 id="toolbox-lensing" style={{ ...heading, fontSize: '1.15rem', marginTop: '2rem' }}>
        1. Bending light with gravity
      </h4>

      <Card id="lens-overview" title="Gravitational lensing: what a lens is">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Anything with mass bends the light that passes near it, and the more mass there is, the more the light is bent. Most of the time the bending is too small to notice. But a whole galaxy, or a cluster of galaxies, has so much mass that it can stretch, brighten or copy the picture of a galaxy far behind it. When that happens, the galaxy or the cluster is acting as a <strong>gravitational lens</strong>.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Look at a street lamp through the bottom of a wine glass. The lamp may turn into a ring, or into two or three lamps. The glass bends the light on its way to your eye, and your eye follows each ray back in a straight line. A lens in space does the same, with gravity in place of glass.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          Three things matter. The light follows the bend that mass makes in space (NASA: “light follows the curve”). The bend depends on how much mass there is and not on how much light it gives out, so a lens made partly of dark matter, which gives out no light, still bends light. And the bending depends on the line-up of three things: the far object, the lens and us. The closer the line-up, the stronger the effect. Astronomers sort lensing by how strong it is and by what is being looked at. The cards that follow take the kinds in turn.
        </p>
        <DrawingLensGeometry />
        {drawingLensGeometryCaption()}
        <Links items={[{ key: 'hubbleLenses', finds: 'NASA’s plain explanation of what Hubble sees through gravitational lenses' }, { key: 'romanMicrolensing', finds: 'a short, plain account of how mass bends light' }]} />
      </Card>

      <Card id="strong-lensing" title="Strong lensing: rings, arcs and copies">
        <p style={paragraph}>
          <Label>What it is.</Label>
          When the lens is very massive and the line-up is close, the far object is changed so much that you can see it in a single picture: a ring, curved arcs, or several separate copies of the same object. This is strong lensing.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          The wine glass again. Held right, the lamp becomes a ring; held a little off, it becomes arcs and copies.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          Light from the far object can reach us by more than one path, one on each side of the lens (Drawing 1), so we see the object in more than one place. The lens also magnifies. NASA says that Hubble’s “sensitivity and high resolution allow it to see the faint lensed images of distant objects that ground-based telescopes are unable to detect”, and ESA says that Webb’s first deep picture was taken through the galaxy cluster SMACS 0723, whose mass “acts as a gravitational lens, magnifying much more distant galaxies behind it”.
        </p>
        <p style={paragraph}>
          Finding lenses is a task in itself, and the numbers are of <strong>candidates</strong>, which means possible lenses that have not all been confirmed. ESA’s page on Euclid’s first big data release (12 November 2026) gives about 15,000 strong-lens candidates, and says that strong lensing is “one of the few ways we can measure the mass of galaxies”. A separate ESA page says that about 500 lenses were found in just the first 0.04 percent of Euclid’s data, and that about 300,000 images pre-selected by artificial intelligence will be shown to volunteers to check. These are different counts from different searches and should not be added together. Gaia, which scans the whole sky, searched near 3,760,032 quasar candidates (very bright, far-away galaxy centres) for extra copies, and listed 381 lensed-quasar candidates in its Data Release 3; Data Release 4 (2 December 2026) lists 445 from about 4.5 million quasars. And STScI says that more than 160,000 lenses are expected to appear in Roman’s pictures. That is an expectation, not a result.
        </p>
        <UsedBy id="strong-lensing" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          A lens weighs the galaxy that does the bending, including its dark matter, and magnifies galaxies that would otherwise be too faint to see.
        </p>
        <Links items={[{ key: 'hubbleLenses', finds: 'strong lenses seen by Hubble' }, { key: 'euclidDr1', finds: 'Euclid’s first big release, including its strong-lens candidates' }, { key: 'gaiaLensSearch', finds: 'Gaia’s search for lensed quasars' }]} />
      </Card>

      <Card id="weak-lensing" title="Weak lensing: a small nudge, measured in millions">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Far from a lens, or from a lens that is not very massive, the bending is too small to turn a galaxy into a ring. It only stretches the galaxy’s shape a little. That is weak lensing.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Grass on a windy field. One blade leans a little this way or that way for its own reasons, so it tells you little about the wind. Measure ten thousand blades, and if all of them lean a little to the east, you know the wind. One galaxy’s shape tells you little; the shared lean of millions tells you where the mass is.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that the distortion is “a few percent” and “can only be detected by analysing large numbers of sources in a statistical way”. Euclid is built to measure “the distorted shapes of billions of galaxies over 10 billion years of cosmic history”, and so give a three-dimensional view of where dark matter lies. NASA’s Hubble map used the COSMOS survey: about half a million galaxy shapes over an area eight times that of the full Moon. NASA also says that Webb’s dark-matter map (January 2026) was made by weak lensing, from the distortions of the light of “thousands of galaxies”. And Roman will measure “how gravity subtly bends the path of light across vast distances”, to see how the web of matter has grown.
        </p>
        <DrawingStrongWeak />
        {drawingStrongWeakCaption()}
        <UsedBy id="weak-lensing" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It maps the invisible matter over large areas of sky, and how that matter has grown with time.
        </p>
        <Links items={[{ key: 'euclidWeak', finds: 'ESA’s picture and plain words on what Euclid will measure' }, { key: 'romanWeak', finds: 'NASA’s account of weak lensing with Roman' }, { key: 'hubbleCosmos', finds: 'Hubble’s three-dimensional map of dark matter' }]} />
      </Card>

      <Card id="microlensing" title="Microlensing: a passing star brightens a farther one">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A star passes almost exactly in front of a farther star. The nearer star’s own gravity is the lens, and for a while the farther star looks brighter. It is called micro because the lens is a single star, and the pictures it makes are far too small to see apart; only the brightening shows.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Slide a magnifying glass across a line of print. The letters swell as the glass passes over them and shrink back as it leaves.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          The brightness over time is a light curve (as in Chapter 5), and here it goes up and then down (Drawing 3). If the nearer star has a planet, the planet adds a short extra feature. TESS found one this way by chance: Gaia flagged the brightening in 2023, but, in NASA’s words, “Gaia’s observations were too sparse to pick up on the planet”, while TESS “happened to be monitoring the same area of the sky” and “its denser time coverage showed extra features in the light curve caused by a planet”. Gaia’s alerts include microlensing: 363 events in its Data Release 3 and 1,360 in Data Release 4, 36 of them with a lens that could be a dark or faint object such as a black hole, a neutron star or a brown dwarf. (The two counts are from two releases and are not added.)
        </p>
        <p style={paragraph}>
          Roman will make microlensing its aim. NASA says that its Galactic Bulge survey will look at its fields every 12 minutes, and expects more than 1,000 distant planets and hundreds of stellar-mass black holes. Looking that often is what lets a short extra feature be caught. These are expectations, and Roman is still being tested.
        </p>
        <DrawingMicrolensing />
        {drawingMicrolensingCaption()}
        <UsedBy id="microlensing" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It finds planets, and objects that give out no light, that other methods find only with difficulty, and it does not need the lens to shine.
        </p>
        <Links items={[{ key: 'romanMicrolensing', finds: 'Roman’s microlensing survey' }, { key: 'tessMicrolensing', finds: 'the planet TESS found in a microlensing event' }, { key: 'gaiaAlerts', finds: 'Gaia’s alerts for stars that brighten' }]} />
      </Card>

      <Card id="astrometric-microlensing" title="Astrometric microlensing: a star’s position shifts">
        <p style={paragraph}>
          <Label>What it is.</Label>
          In microlensing the lens also nudges where the farther star <em>seems</em> to be, by a tiny amount. Measuring that shift is called astrometric microlensing (astrometry is the exact measurement of positions, as in Chapter 4).
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that Hubble used its Wide Field Camera 3 to observe the white dwarf Stein 2051 B seven times over two years, and found that it shifted the light of a star behind it by about {STEIN_2051B_SHIFT_MAS} milliarcseconds, and that this was used to measure the white dwarf’s mass. A milliarcsecond is a thousandth of an arcsecond, and an arcsecond is 1/3600 of a degree (Chapter 4), so the shift is {steinShiftArcsec()} arcsecond.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A coin 1 centimetre across, to look {STEIN_2051B_SHIFT_MAS} milliarcseconds wide, would have to be about {Math.round(coinKm).toLocaleString('en-GB')} kilometres away (this page’s own sum: distance = width ÷ angle, with the angle in radians). That is about the distance across Spain and France put end to end, and Hubble measured a shift that small.
        </p>
        <UsedBy id="astrometric-microlensing" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          The size of the shift depends on the lens’s mass, so it can weigh a star that gives out almost no light. NASA calls it a new use for a century-old experiment.
        </p>
        <Links items={[{ key: 'hubbleStein', finds: 'Hubble’s measurement of the white dwarf Stein 2051 B' }]} />
      </Card>

      <Card id="cmb-lensing" title="Lensing of the oldest light">
        <p style={paragraph}>
          <Label>What it is.</Label>
          The oldest light that we can see is the cosmic microwave background (Chapter 3). On its long way to us it passes huge amounts of matter, and the matter bends it a very little, so the pattern in the oldest light is slightly distorted.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A pattern of speckles seen through a rippled bathroom window. The speckles are all still there, but each is nudged a little, and the nudges follow the ripples.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that Planck made it possible to measure this lensing of the oldest light “over the whole sky for the first time”. Because lensing is bending by mass, the small distortions are a record of where the mass lay on the way.
        </p>
        <UsedBy id="cmb-lensing" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It looks at matter over the whole history of the universe in a single measurement.
        </p>
        <Links items={[{ key: 'planckLensing', finds: 'ESA’s page on the lensing of the oldest light (the page says that the site is under review)' }]} />
      </Card>

      <Card id="time-delays" title="Time delays and lensed supernovae">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Sometimes the thing being lensed is an exploding star, a supernova. The lens makes several images of it, and the light of each image has taken a different path, so the same explosion is seen more than once, on different dates.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Two friends leave a town at the same moment for the same city, one by a direct road and one by a longer road round a hill. They drive at the same speed, and the one on the long road arrives later.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          The gap between the dates is the time delay (Drawing 4). NASA’s page on Webb’s supernova “H0pe” says that its light is bent into multiple images by a cluster of galaxies, and that “the time delays, supernova distance, and gravitational lensing properties yield a value for the Hubble constant”. The Hubble constant is how fast the universe is expanding for every unit of distance. The team reports 75.4 kilometres per second per megaparsec, plus 8.1 or minus 5.5. Methods that measure it in different ways give somewhat different values, and why is still being worked out. Gaia’s Data Release 4 also measured delays: for 45 pairs of known lensed-quasar images, the time delay was measured with an uncertainty of less than 20 percent.
        </p>
        <DrawingTimeDelay />
        {drawingTimeDelayCaption()}
        <UsedBy id="time-delays" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          A delay is a clock built into the sky, and it gives a way to measure the expansion that does not depend on the other ways.
        </p>
        <Links items={[{ key: 'webbH0pe', finds: 'NASA’s account of Webb’s lensed supernova' }, { key: 'gaiaDr4Lensing', finds: 'ESA’s page on Gaia’s lensing results, including delays' }]} />
      </Card>

      <ToolboxFamilies />
      <ToolboxFamiliesTwo />
      <ToolboxFamiliesThree />
      <ToolboxWhatThisPageIs />
    </section>
  )
}
