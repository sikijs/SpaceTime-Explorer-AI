import { acrossNumbers, GAIA_DR3_SOURCES, MAP_ROWS, modelEarth, MODEL_BALL_CM, orbitOf, rangeBars, WEBB_FARTHEST } from '../physics/telescopeMap'
import { DrawingLight, drawingLightCaption, DrawingOrbits, drawingOrbitsCaption } from './TelescopeMapPictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, closing recap (Chapter 9): "The Telescope Map: Eight Eyes, One Sky" (docs/experiments/our-eyes-in-space/chapter-09-telescope-map.md), rendered at the bottom of Chapter 8's page once the
// tutor's explanation is reached. No prediction, no controls, no new term (decision 3). BUILT in six steps (2026-12-23): the opening, Drawing 1 (which light each sees), Drawing 2 (where each flies), the table of the eight with its note on where pages differ, "Looking across them" and "What this page is", with three daily-life comparisons (the model Earth, wide lens and zoom lens, the window painted over). All learner-facing wording is Claude's DRAFT of 2026-12-23, for the owner's approval (CLAUDE.md §28.1).
// Every number comes from the physics module `telescopeMap.ts` (CLAUDE.md §9).

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const

function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}

export function TelescopeMap() {
  const n = acrossNumbers()
  const model = modelEarth()
  const pct = (x: number) => `${Math.round(x * 100)}%`
  const ranges = Object.fromEntries(rangeBars().map((b) => [b.id, b.words]))
  return (
    <section data-testid="telescope-map" style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #475569' }}>
      <h3 style={{ margin: '0 0 0.5rem' }}>The Telescope Map: Eight Eyes, One Sky</h3>
      <p style={paragraph}>
        You have met eight telescopes. They are different sizes, they look at different kinds of light, and they fly in different places. This page puts them side by side. It adds no new experiment and no new idea: every number below is one you have already seen in a chapter, shown with the date it was checked (December 2026).
      </p>

      <h4 id="map-light" style={{ margin: '1.5rem 0 0.5rem', fontSize: '1.05rem' }}>
        1. Which light each one sees
      </h4>
      <p style={paragraph}>
        No one telescope sees everything. The grey area shows how much of each kind of light the air blocks before it reaches the ground, as you saw in Chapter 0, and each bar shows the light that one telescope looks at. A comparison, this page’s own: the air is like a window that is clear for some colours and painted over for others. A telescope behind the window sees only the clear colours, and one outside it sees them all.
      </p>
      <DrawingLight />
      {drawingLightCaption()}

      <h4 id="map-orbits" style={{ margin: '1.5rem 0 0.5rem', fontSize: '1.05rem' }}>
        2. Where each one flies
      </h4>
      <p style={paragraph}>
        The eight do not fly in the same place. This drawing puts them on one axis of distance from Earth, with the Moon as a yardstick.
      </p>
      <p style={paragraph} data-testid="telescope-map-model">
        <strong>A model to picture it</strong> (this page’s own comparison): shrink the Earth to a ball {MODEL_BALL_CM} centimetres across, about the size of a basketball. On that scale Hubble hovers about {model.hubbleCm.toFixed(0)} centimetre above the ball, the Moon is about {model.moonM.toFixed(1)} metres away, and L2, where five of the eight fly, is about {model.l2M.toFixed(0)} metres away, a little longer than a 25-metre swimming pool. Each distance is its share of the Earth’s 12,756 km width, times 25 centimetres.
      </p>
      <DrawingOrbits />
      {drawingOrbitsCaption()}

      <h4 id="map-table" style={{ margin: '1.5rem 0 0.5rem', fontSize: '1.05rem' }}>
        3. The eight at a glance
      </h4>
      <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
        One row for each telescope, in the order they were launched, with the chapter that took it apart.
      </p>
      <ResultsTable
        minWidth={960}
        head={['Telescope', 'Launched', 'Kind of light it sees', 'Mirror or opening', 'Where it flies', 'Status, December 2026', 'One thing it found']}
        rows={MAP_ROWS.map((r) => [
          <span key="n">
            <strong>{r.name}</strong> (Chapter {r.chapter})
          </span>,
          r.launchedNote ? `${r.launched} (${r.launchedNote})` : r.launched,
          ranges[r.id],
          r.mirror,
          orbitOf(r.id).words,
          r.status,
          <span key="h">
            {r.headline} <em style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({r.headlineSource})</em>
          </span>,
        ])}
      />
      <SwipeHint />
      <p style={{ ...paragraph, marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        <strong>Where pages differ.</strong> Where two pages of the same agency give different numbers (a telescope’s height or range of light, its launch day, its mirror’s size), both are shown and this page takes no side. The ranges are of different kinds: for Chandra and Planck they are the ranges of their instruments, for Gaia and Euclid the ranges of their cameras together, and for the rest the telescope’s band, so the ranges are not exact in the same way for each. “One thing it found” is one result each, with the page that states it; it is not a ranking, and no page read ranks the eight. Hubble’s gyroscopes and the funding of Chandra and Webb are not mentioned, because no dated page read gives their status in 2026. The statuses were read on 23 December 2026 and some may have changed since.
      </p>

      <h4 id="map-across" style={{ margin: '1.5rem 0 0.5rem', fontSize: '1.05rem' }}>
        4. Looking across them
      </h4>
      <p style={paragraph}>Four short comparisons, each using only numbers from the chapters or from the drawings above.</p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }} data-testid="telescope-map-across">
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Wide and sharp.</strong> One Roman picture covers {n.romanFieldDeg2.toFixed(2)} square degrees, which is {n.romanOverHubbleField.toFixed(0)} times the area of one picture from Hubble’s infrared camera (Chapter 8). One Euclid picture covers {n.euclidFieldDeg2} square degrees (Chapter 7), while one module of Webb’s main camera covers only {n.nircamModuleDeg2.toFixed(4)}. NASA’s words about Roman and Webb: “Roman will cast a wide net and see an enormous number of objects, and Webb will see fewer things in greater detail.” ESA’s about Euclid: it “will resolve fewer fine details, but the image quality will be outstanding”. A wide picture and a detailed picture answer different questions, and the group has both. A comparison, this page’s own: a wide-angle lens takes in a whole room at once, and a zoom lens shows one face in fine detail. Roman and Euclid are the wide lens; Hubble and Webb are the zoom.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Near and far.</strong> Gaia measured how far away stars are, by their yearly shift (Chapter 4): its third data release holds {GAIA_DR3_SOURCES.toLocaleString('en-US')} sources. Webb found a galaxy, MoM-z14, at redshift {WEBB_FARTHEST.redshift}, seen as it was {WEBB_FARTHEST.millionYearsAfterBigBang} million years after the Big Bang (Chapter 6). Both are about distance, but one measures how far the stars are and the other looks back in time.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Light the air allows and light it does not.</strong> By Chapter 0’s curve, {pct(n.shareChandra)} of Chandra’s range and {pct(n.sharePlanck)} of Planck’s gets through the air, against about {pct(n.shareHubble)} for each of Hubble and Webb. For the first two, the ground is not an option; for the others, part of what they see is out of the ground’s reach.
        </li>
        <li style={{ marginBottom: '0.5rem' }}>
          <strong>Still working, and finished.</strong> Planck (switched off in 2013) and Gaia (finished observing in January 2025) have ended, and their data are still used: Gaia published its fourth data release on 2 December 2026 (ESA’s pages differ on whether it is complete, as the table shows). The other six are working or, in Roman’s case, just starting.
        </li>
      </ul>

      <h4 id="map-snapshot" style={{ margin: '1.5rem 0 0.5rem', fontSize: '1.05rem' }}>
        5. What this page is
      </h4>
      <p style={paragraph}>
        A snapshot of December 2026. Missions end, are extended or are repaired, and new results come out. The “Want to know more?” links on each chapter, and NASA’s and ESA’s mission pages, are where to look for what is new.
      </p>
      <p style={paragraph} data-testid="toolbox-pointer-map">
        The map shows what each telescope sees and where it flies. How each one looks, with techniques such as lensing, coronagraphs and spectra, is in the next chapter, “The Toolbox”.
      </p>
    </section>
  )
}
