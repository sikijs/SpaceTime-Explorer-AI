import {
  CHANDRA_DEEP_FIELD_SECONDS,
  CHANDRA_STACKED_SECONDS,
  dimmerBy,
  euclidWideSurveySharePercent,
  framesInSector,
  gaiaPrecessionsPerYear,
  gaiaSpinsPerDay,
  lymanAlphaLandsAtNm,
  masToArcsec,
  parallaxAt10Parsec,
  proximaParallaxArcsec,
  REDSHIFT_OF_HUBBLE_UDF_GALAXIES,
  ROMAN_PROPER_MOTION_MAS_PER_YEAR,
  romanVisits,
  secondsToDays,
  secondsToYears,
  TESS_FFI_SECONDS,
  TESS_SECTOR_DAYS,
} from '../physics/techniqueToolbox'
import { Card, heading, Label, Links, paragraph, UsedBy } from './ToolboxCard'
import {
  DrawingBao,
  drawingBaoCaption,
  DrawingFunnel,
  drawingFunnelCaption,
  DrawingLadder,
  drawingLadderCaption,
  DrawingRedshift,
  drawingRedshiftCaption,
  DrawingScanning,
  drawingScanningCaption,
  DrawingSeismology,
  drawingSeismologyCaption,
  DrawingStacking,
  drawingStackingCaption,
  DrawingWideDeep,
  drawingWideDeepCaption,
} from './ToolboxChapterPictures3'

// Our Eyes in Space, Chapter 10 ("The Toolbox"), build step 5: families 5 to 8 (distance, position and motion, watching things change, big surveys).
// See docs/experiments/our-eyes-in-space/chapter-10-toolbox.md. All wording is Claude's DRAFT of 2026-12-24, for the owner's approval (CLAUDE.md §28.1).
// Every pairing of a telescope with a technique comes from `techniqueToolbox.ts` (through `UsedBy`); the worked numbers come from the same module (Chapters 4, 6 and 7's rules and the pages' own figures).

const familyHeading = { ...heading, fontSize: '1.15rem', marginTop: '2rem' } as const

export function ToolboxFamiliesTwo() {
  const z = REDSHIFT_OF_HUBBLE_UDF_GALAXIES
  const landing = lymanAlphaLandsAtNm(z)
  return (
    <>
      {/* ---------------- 5. Measuring distance ---------------- */}
      <h4 id="toolbox-distance" style={familyHeading}>
        5. Measuring distance
      </h4>
      <p style={paragraph}>No one can lay a tape measure out to a star. Astronomers use a chain of methods, each good for a range of distances, and they check the links against one another.</p>

      <Card id="parallax" title="Parallax: a star shifts as we move">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A nearby star seems to shift against the far-away stars as Earth goes round the Sun, and the size of the shift gives its distance (Chapter 4).
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Look out of the window of a moving train. The fence posts beside the track rush past, while the hills far away hardly seem to move. How fast something seems to move tells you how near it is.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that “by measuring the amount of displacement – the parallax angle – and knowing the distance between the Sun and Earth (and Gaia), astronomers can determine the star’s distance using simple trigonometry”, and that Gaia “measured the distances of nearly two billion stars to micro-arcsecond accuracies”. With Chapter 4’s rule (the shift in arcseconds is 1 ÷ the distance in parsecs), a star at 10 parsecs shifts by {parallaxAt10Parsec()} arcsecond, and Proxima Centauri, the nearest star, by about {proximaParallaxArcsec().toFixed(2)} arcsecond. NASA’s page on the Hubble constant defines parallax as “the apparent shift of an object’s position due to a change in an observer’s point of view” and lists it among the methods used to set the scale for Hubble’s distances.
        </p>
        <UsedBy id="parallax" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It is the one method that needs only geometry, so it is the first rung of the ladder on which the other distances rest.
        </p>
        <Links items={[{ key: 'gaiaParallax', finds: 'ESA’s plain page on how Gaia measures distances' }, { key: 'hubbleConstant', finds: 'NASA’s page on how Hubble sets the scale of the universe' }]} />
      </Card>

      <Card id="standard-candles" title="Standard candles: the distance ladder">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A standard candle is an object whose true brightness is known. How dim it looks then tells how far away it is. Two kinds are used: Cepheid stars, which pulse, and Type Ia supernovae, which are exploding stars.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A street lamp of a known power. Seen from twice as far away it looks {dimmerBy(2)} times dimmer, and from three times as far {dimmerBy(3)} times dimmer, so how dim it looks tells you how far away it is.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that “early in this century astronomers found a direct link between a Cepheid’s pulsation rate and its intrinsic brightness”, and that Hubble observed “Cepheid variable stars and Type 1a supernovae that have known brightnesses”. The rungs are joined (Drawing 11): parallax gives the distance of nearby Cepheids, which sets their brightness, and that is then used to set the brightness of the supernovae that go off in galaxies too far for the earlier rungs. For Roman, NASA says that it “will detect ... thousands of exploding stars called supernovae”, and its supernova survey, which looks at the same sky region every five days for two years, is expected to find about 27,000 of Type Ia among about 100,000 explosions. Those are expectations, since Roman is still being tested.
        </p>
        <DrawingLadder />
        {drawingLadderCaption()}
        <UsedBy id="standard-candles" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It reaches the distances at which the expansion of the universe can be measured. NASA’s page notes that the ladder and the oldest light give somewhat different values of the expansion rate, and that this is still being worked on.
        </p>
        <Links items={[{ key: 'hubbleConstant', finds: 'NASA’s page on the Hubble constant and the ladder' }, { key: 'hubbleCepheids', finds: 'how Cepheid stars give distances' }, { key: 'romanDarkEnergy', finds: 'what Roman will do with supernovae' }]} />
      </Card>

      <Card id="redshift" title="Redshift: light stretched by the expansion">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Light from a far galaxy arrives with its waves stretched to longer wavelengths, because space has expanded while the light was crossing it. How much it is stretched is the redshift, written <em>z</em> (Chapter 6).
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A pattern drawn on a rubber band is stretched with the band. The longer the band has been pulled, the longer every part of the pattern.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that “redshift tells us how long the light has spent being stretched to longer wavelengths by the expansion of the universe”. With Chapter 6’s rule (the wavelength we receive is (1 + z) times the one emitted), a hydrogen line at 121.6 nanometres from a galaxy at redshift {z} lands at {landing.toFixed(1)} nanometres (Drawing 12). NASA’s page on Hubble’s Ultra Deep Field says that Hubble found galaxies “that existed 800 million years after the big bang (at a redshift of 7)”.
        </p>
        <p style={paragraph}>
          There are two ways to find a redshift. One is a rough estimate from a galaxy’s brightness in a few colour filters (photometric). The other is exact and uses a spectrum (spectroscopic). NASA’s Webb page tells how the difference can matter: Webb’s NIRSpec confirmed one early galaxy, “Maisie’s Galaxy”, at a redshift of 11.4, while another candidate from the images turned out to be a nearer galaxy, at 4.9.
        </p>
        <DrawingRedshift />
        {drawingRedshiftCaption()}
        <UsedBy id="redshift" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It gives how far away a galaxy is and how long ago its light left, which is how the earliest galaxies are found.
        </p>
        <Links items={[{ key: 'webbRedshift', finds: 'NASA’s plain account of measuring distances to galaxies with Webb' }, { key: 'hubbleDeepestView', finds: 'Hubble’s Ultra Deep Field' }]} />
      </Card>

      <Card id="bao" title="Baryon acoustic oscillations: a ruler made of sound">
        <p style={paragraph}>
          <Label>What it is.</Label>
          In the early universe, waves like sound spread out through the matter. They left a preferred distance between galaxies, the same size everywhere. That distance is a <strong>standard ruler</strong>: something whose true size is known, so that how big it looks gives how far away it is.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A coin looks half as wide at twice the distance. If every coin in the world were the same size, then how wide one looked would tell you how far away it was.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that “the same acoustic features (baryonic acoustic oscillations) seen in the cosmic microwave background can be observed in the spatial distribution of galaxies, providing a standard cosmological ruler” (Drawing 13). Euclid has this as one of its two main aims, with weak lensing. NASA says that Roman “will detect vestiges of sound waves, called baryon acoustic oscillations”, which once rippled through the early universe.
        </p>
        <DrawingBao />
        {drawingBaoCaption()}
        <UsedBy id="bao" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It measures distance in a way that does not rest on the distance ladder, so it can check it.
        </p>
        <Links items={[{ key: 'euclidBao', finds: 'ESA’s page on baryonic acoustic oscillations' }, { key: 'romanDarkEnergy', finds: 'NASA’s page on what Roman will do about dark energy' }]} />
      </Card>

      {/* ---------------- 6. Position and motion ---------------- */}
      <h4 id="toolbox-motion" style={familyHeading}>
        6. Position and motion
      </h4>
      <p style={paragraph}>Where a star is, and how it moves, are as much a measurement as how bright it is. Both need very steady pointing and a lot of patience.</p>

      <Card id="astrometry" title="Astrometry and proper motion: where stars are, and how they drift">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Astrometry is the exact measurement of positions in the sky. A star’s <strong>proper motion</strong> is its slow drift across the sky, measured in arcseconds each year, found by measuring its position again years apart.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Cars on a distant motorway seem to crawl, though they move fast, while a car beside you seems to flash past. A star’s drift across the sky depends on its speed and on how near it is.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that “nearby stars have large proper motions while distant objects have small proper motions”. Gaia measures positions to micro-arcsecond accuracy. For Hubble, NASA says that its Fine Guidance Sensors can “precisely measure the relative positions of stars” and resolve double stars. For Roman, NASA’s page on its Galactic Plane survey gives a planned precision of “better than 0.5 mas/yr for the brightest sources” (0.5 milliarcsecond a year is {masToArcsec(ROMAN_PROPER_MOTION_MAS_PER_YEAR)} arcsecond a year) and a catalogue of about 20 billion sources. That is a planned target and not a result.
        </p>
        <UsedBy id="astrometry" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          Position and drift, with the speed from a spectrum (family 4), give a star’s motion through space, and so a map of how the galaxy moves.
        </p>
        <Links items={[{ key: 'gaiaParallax', finds: 'ESA’s page on how Gaia studies the Milky Way, including proper motion' }, { key: 'hubbleInstruments', finds: 'NASA’s page on Hubble’s instruments and sensors' }, { key: 'romanGalacticPlane', finds: 'NASA’s page on Roman’s Galactic Plane survey' }]} />
      </Card>

      <Card id="scanning-law" title="Scanning law: how Gaia covers the whole sky">
        <p style={paragraph}>
          <Label>What it is.</Label>
          The pattern in which a spacecraft turns, so that it looks at every part of the sky many times.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Mowing a lawn in overlapping strips. Each pass cuts a strip, and a slow change in where you start the next pass moves the strip along, until no part of the lawn has been missed.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that Gaia “slowly spins with a period of six hours”, with its axis kept 45 degrees from the Sun, which turns round “with an average period of about 63 days”, and looks in two directions 106.5 degrees apart (Drawing 14). In a day it turns {gaiaSpinsPerDay()} times, and in a year its axis makes about {gaiaPrecessionsPerYear().toFixed(1)} of the slow turns. ESA says that each star is crossed on average about 12 times a year.
        </p>
        <DrawingScanning />
        {drawingScanningCaption()}
        <UsedBy id="scanning-law" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          Many looks at each star, years apart, are what allow tiny shifts to be found.
        </p>
        <Links items={[{ key: 'gaiaScanning', finds: 'ESA’s page on how Gaia scans the sky' }, { key: 'gaiaPerformance', finds: 'ESA’s page on Gaia’s performance' }]} />
      </Card>

      {/* ---------------- 7. Watching things change ---------------- */}
      <h4 id="toolbox-change" style={familyHeading}>
        7. Watching things change
      </h4>
      <p style={paragraph}>Some of the sky changes from hour to hour, and some from year to year. Watching the same place again and again finds stars that pulse, planets that cross and explosions that fade.</p>

      <Card id="light-curves" title="Light curves and sector monitoring">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A light curve is a star’s brightness over time (Chapter 5). To make one, a telescope must keep looking at the same place and measure the brightness again and again.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A time-lapse film: the same view, photographed again and again, then played fast so that slow changes become easy to see.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that TESS stares at each patch of sky (a “sector”) for at least {TESS_SECTOR_DAYS} days. Its full-frame pictures come every 30 minutes in its first two years of observing (Cycles 1 and 2), every 10 minutes in Cycles 3 and 4, and every {TESS_FFI_SECONDS} seconds from Cycle 5; chosen stars are also read out every 2 minutes, or every 20 seconds. At 200 seconds, one sector holds {framesInSector().toLocaleString('en-GB')} full-frame pictures ({TESS_SECTOR_DAYS} × 86,400 ÷ {TESS_FFI_SECONDS}; this page’s own sum).
        </p>
        <UsedBy id="light-curves" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          The curve is the data for transits, flares, pulsations and eclipses, so it is the basis of many of the other cards.
        </p>
        <Links items={[{ key: 'tessData', finds: 'NASA’s page on TESS’s data products and cadences' }]} />
      </Card>

      <Card id="alerts" title="Alerts for sudden brightening">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A computer program that watches each new measurement and sends out a message when a star suddenly brightens, so that other telescopes can look at once.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A smoke alarm. It does not look for a fire in any one place; it waits and sounds when something changes.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that Gaia’s “alerts are posted on the Gaia Photometric Science Alerts website”, and that in the period of its Data Release 3 (34 months) there were 2,612 alerts, 363 of them microlensing events (see the microlensing card). No page read says whether alerts continued after Gaia stopped observing, so this card describes them as a method that the mission used.
        </p>
        <UsedBy id="alerts" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          Things that brighten fade fast. An alert lets another telescope look before they are gone.
        </p>
        <Links items={[{ key: 'gaiaAlerts', finds: 'ESA’s page on Gaia’s science alerts' }]} />
      </Card>

      <Card id="transient-surveys" title="Supernova and transient surveys">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Looking again and again at the same part of the sky to catch things that appear, such as exploding stars, which are called transients because they do not last.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A time-lapse film of a city at night. Most of the lights stay on, but when a new one appears in the frame, you notice.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that Roman’s survey will look at “the same sky region every five days for two years”, which is {romanVisits()} visits (730 days ÷ 5; this page’s own sum), and expects about 100,000 explosions, including about 27,000 Type Ia supernovae. A prism splits their light into spectra (family 4), so “we can distinguish between all the different types of flashes”. Those numbers are expectations, and Roman’s use is planned. NASA’s five-year page for TESS (April 2023) says that its full-frame pictures have caught supernovae and other short-lived events; no count from that page is used here.
        </p>
        <UsedBy id="transient-surveys" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          Supernovae of one kind are the candles at the top of the distance ladder, and the rest are tests of how stars end.
        </p>
        <Links items={[{ key: 'romanTimeDomain', finds: 'NASA’s page on Roman’s supernova survey' }, { key: 'tessFifthYear', finds: 'NASA’s page on TESS’s first five years' }]} />
      </Card>

      <Card id="asteroseismology" title="Asteroseismology: listening to starquakes">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Stars ring, like bells, with sound waves that make them swell and shrink by a tiny amount. The flicker that this gives in their brightness, read carefully, shows what the inside of the star is like.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Tap a melon in a shop. The note tells you whether it is ripe, without cutting it open.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that “just as earthquakes ... tell us about the inside of Earth, stellar waves ... reveal the secret inner workings of stars”, and that TESS “may observe sound waves in up to one million red giants” (Drawing 15). For Roman, the Galactic Bulge survey is expected to give “asteroseismic masses for over 10,000 evolved stars”. ESA says that “most stars, including our Sun, experience oscillations, often termed starquakes”, and Gaia’s brightness data show about 24,376 oscillating stars among main-sequence stars in its Data Release 3. For Gaia this was found in its brightness measurements, and was not an aim of the mission.
        </p>
        <DrawingSeismology />
        {drawingSeismologyCaption()}
        <UsedBy id="asteroseismology" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It is a way to weigh and age stars, and to see their inside, from far away.
        </p>
        <Links items={[{ key: 'tessSeismology', finds: 'NASA’s page on stellar sound waves' }, { key: 'gaiaStarquakes', finds: 'ESA’s page on starquakes in Gaia’s data' }, { key: 'romanBulgeTechnical', finds: 'NASA’s technical page on Roman’s bulge survey' }]} />
      </Card>

      {/* ---------------- 8. Big surveys and deep looks ---------------- */}
      <h4 id="toolbox-surveys" style={familyHeading}>
        8. Big surveys and deep looks
      </h4>
      <p style={paragraph}>A telescope has only so much time, and has to choose between looking a little at a lot of sky and looking a lot at a little sky. Both choices are used, and each shows something the other cannot.</p>

      <Card id="wide-surveys" title="Wide surveys: covering a large share of the sky">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Covering a large area of sky evenly, one tile after another, so that the whole is a map.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A map of a whole country, as against a plan of one street. It shows where things are and how common they are, though not the small details of any one place.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that Euclid’s Wide Survey “will cover at least 14000 square degrees of the sky, avoiding the Galactic plane” (and the plane of the Solar System), which is {euclidWideSurveySharePercent().toFixed(1)} percent of the whole sky (Chapter 7’s sum). For Roman, NASA’s pages differ: the page on its planned observations (17 December 2026) gives “Extragalactic sky, ~ 2000 deg2” for its main survey, and its page on core surveys (21 August 2026) says that a Wide Tier would add 2,700 square degrees, taking the total above 5,000, depending on whether that tier is counted. Roman’s use is planned. Gaia and TESS also cover very large areas: Gaia sweeps the whole sky (see the scanning-law card), and TESS covers sectors of 24 by 96 degrees. Drawing 16 sketches the choice between a wide look and a deep one.
        </p>
        <DrawingWideDeep />
        {drawingWideDeepCaption()}
        <UsedBy id="wide-surveys" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          Rare things, such as lenses, need a lot of sky to turn up, and a map needs a lot of galaxies to show how they are spread.
        </p>
        <Links items={[{ key: 'euclidSurvey', finds: 'ESA’s page on Euclid’s survey' }, { key: 'romanCoreSurveys', finds: 'NASA’s page on Roman’s core surveys' }, { key: 'romanPlannedObservations', finds: 'NASA’s page on Roman’s planned observations' }]} />
      </Card>

      <Card id="galaxy-clustering" title="Galaxy clustering: the shape of the web">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Galaxies are not scattered evenly through space. They lie in clumps, strings and sheets with large empty spaces between. Galaxy clustering is the measurement of how they are spread in three dimensions.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Lights seen from space at night. They are not spread evenly: they gather in cities and along rivers and coasts, so a map of the lights shows how a country is built.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          To place galaxies in three dimensions, you need their distances, which come from their redshifts (see the redshift card). ESA says that “weak lensing and galaxy clustering” are Euclid’s two main probes. NASA says that Roman will make precision measurements of baryon acoustic oscillations and redshift-space distortions in galaxy clustering, and that its survey will make “a 3D map of the universe” with “hundreds of millions of galaxies”. Roman’s use is planned.
        </p>
        <UsedBy id="galaxy-clustering" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          How galaxies are spread depends on gravity and on what the universe is made of, so a map is a test of both.
        </p>
        <Links items={[{ key: 'euclidSurvey', finds: 'ESA’s page on Euclid’s survey and its main probes' }, { key: 'romanCoreSurveys', finds: 'NASA’s page on Roman’s core surveys' }]} />
      </Card>

      <Card id="deep-fields" title="Deep fields: one tiny patch, a very long look">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Pointing a telescope at one small patch of sky for a very long time, so that the faintest things in it add up enough light to be seen.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A long-exposure photograph at night. The longer the shutter stays open, the dimmer the things that show.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that Hubble’s Ultra Deep Field “required a series of exposures taken over the course of 400 Hubble orbits” (2004). ESA says that Webb’s first deep field, taken through the galaxy cluster SMACS 0723, was a composite totalling 12.5 hours. Chandra’s page says that its deep field was “made with over 7 million seconds of Chandra observing time”, which is {secondsToDays(CHANDRA_DEEP_FIELD_SECONDS).toFixed(0)} days of looking (7,000,000 ÷ 86,400; this page’s own sum).
        </p>
        <UsedBy id="deep-fields" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It reaches the faintest and most distant galaxies, and a patch that looks empty to a short look is full to a long one.
        </p>
        <Links items={[{ key: 'hubbleDeepestView', finds: 'NASA’s page on the Hubble Ultra Deep Field' }, { key: 'webbDeepField', finds: 'ESA’s page on Webb’s first deep field' }, { key: 'chandraDeepField', finds: 'Chandra’s page on its deep field' }]} />
      </Card>

      <Card id="stacking" title="Stacking: adding up many faint looks">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Adding up what a telescope records at the positions of many objects that are each too faint to detect, so that what they share can be measured.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Laying sheets of tracing paper over the same faint pencil mark. Each sheet shows it a little more clearly, and the dirt on each sheet is in a different place.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          Chandra’s page says that the team “added up all the X-ray counts near the positions of these galaxies”, giving “equivalent exposure times up to about 8 billion seconds, equivalent to about 260 years”. This page’s own sum for 8 billion seconds is {secondsToYears(CHANDRA_STACKED_SECONDS).toFixed(0)} years, which is close to NASA’s rounding (Drawing 17).
        </p>
        <DrawingStacking />
        {drawingStackingCaption()}
        <UsedBy id="stacking" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It gives the average light of a whole group of objects that cannot be seen one at a time.
        </p>
        <Links items={[{ key: 'chandraDeepField', finds: 'Chandra’s page on its deep field and stacking' }]} />
      </Card>

      <Card id="ai-and-volunteers" title="Artificial intelligence and volunteers">
        <p style={paragraph}>
          <Label>What it is.</Label>
          When a survey has millions of candidates, a computer program first picks out the most promising, and then people check what it chose.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A library with millions of books. A catalogue narrows them to a few hundred, and then a person reads the shelves of what it has chosen.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA’s page of 21 April 2026 says that the highest-ranked lens candidates come from about 72 million galaxies of Euclid’s first big release that AI programs classified, and that about 300,000 images pre-selected by AI “will be shown” to volunteers in a citizen-science project called Space Warps, with more than 10,000 high-quality candidates expected (Drawing 18). The page uses the future tense: the volunteer step was still to come when it was written.
        </p>
        <DrawingFunnel />
        {drawingFunnelCaption()}
        <UsedBy id="ai-and-volunteers" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It makes the most of two strengths: a program can go through millions, and a person is good at noticing what looks odd.
        </p>
        <Links items={[{ key: 'euclidSpaceWarps', finds: 'ESA’s page on Space Warps and Euclid’s lens search' }, { key: 'euclidDr1', finds: 'ESA’s page on Euclid’s first big release' }]} />
      </Card>
    </>
  )
}
