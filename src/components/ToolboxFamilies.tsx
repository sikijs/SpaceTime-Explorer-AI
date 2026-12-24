import { earthDipPercent, jupiterDipPercent, oneInEveryAfterBlocking, WEBB_CORONAGRAPH_BLOCKS_PERCENT, sourceOf } from '../physics/techniqueToolbox'
import { Card, heading, Label, Links, paragraph, UsedBy } from './ToolboxCard'
import {
  DrawingCoronagraph,
  drawingCoronagraphCaption,
  DrawingPhaseCurve,
  drawingPhaseCurveCaption,
  DrawingSpectraModes,
  drawingSpectraModesCaption,
  DrawingSpectrum,
  drawingSpectrumCaption,
  DrawingTransit,
  drawingTransitCaption,
  DrawingWobble,
  drawingWobbleCaption,
} from './ToolboxChapterPictures2'

// Our Eyes in Space, Chapter 10 ("The Toolbox"), build step 4: families 2 to 4 (glare, planets, spectroscopy). See docs/experiments/our-eyes-in-space/chapter-10-toolbox.md.
// All wording is Claude's DRAFT of 2026-12-24, for the owner's approval (CLAUDE.md §28.1). Every pairing of a telescope with a technique comes from `techniqueToolbox.ts` (through `UsedBy`).
// The few numbers here come from the same module (Chapter 5's dips, NASA's 99.99999999 percent). Everything else is quoted from the page named beside it.

const familyHeading = { ...heading, fontSize: '1.15rem', marginTop: '2rem' } as const

export function ToolboxFamilies() {
  const left = oneInEveryAfterBlocking(WEBB_CORONAGRAPH_BLOCKS_PERCENT)
  return (
    <>
      {/* ---------------- 2. Blocking a star's glare ---------------- */}
      <h4 id="toolbox-glare" style={familyHeading}>
        2. Blocking a star’s glare
      </h4>
      <p style={paragraph}>A star is far brighter than any planet or dust beside it, so its light drowns what is near it. These two techniques deal with that, in different ways.</p>

      <Card id="coronagraph" title="Coronagraph: a mask for the star">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A mask inside a camera that covers the image of a star, so that a faint planet or a disc of dust beside it can be seen.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Driving towards a car at night, you cannot read its number plate for the glare of its headlights. Shade the lights with your hand and the plate beside them appears.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          The camera forms an image of the star, and the mask sits where that image falls and stops most of its light, while the light from the rest of the picture goes round it (Drawing 5). NASA says that Webb’s coronagraphs block {WEBB_CORONAGRAPH_BLOCKS_PERCENT} percent of a star’s light, which leaves one part in every {left.toLocaleString('en-GB')}. Webb’s NIRCam coronagraph was used for the planets of HR 8799 and 51 Eridani, and the coronagraph of its MIRI camera for TWA 7 b, which NASA calls a “likely” Saturn-mass planet, so it is a candidate and not yet a confirmed planet.
        </p>
        <p style={paragraph}>
          Hubble has two. NASA’s page on the Beta Pictoris disc (a 2012 picture) says that “the light from the central star was blocked by a coronagraph”, with Hubble’s STIS camera. Its NICMOS camera, now retired, used a mask in 1998 to picture the planets of HR 8799, with software that “digitally subtract[ed] more starlight”. Roman will carry a Coronagraph Instrument made of masks, prisms, detectors and what NASA calls “self-flexing mirrors” (deformable mirrors, which reshape the light to cancel small imperfections). NASA calls its first phase “an initial 18-month technology demonstration”, so it is a trial of the technology.
        </p>
        <DrawingCoronagraph />
        {drawingCoronagraphCaption()}
        <UsedBy id="coronagraph" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It makes it possible to see planets and dust that the glare would hide, which is what pictures of planets next to their stars require.
        </p>
        <Links items={[{ key: 'webbCoronagraphExplainer', finds: 'how Webb’s coronagraphs work' }, { key: 'hubbleStisCoronagraph', finds: 'Hubble’s picture of the disc round Beta Pictoris' }, { key: 'romanCoronagraph', finds: 'Roman’s Coronagraph Instrument' }]} />
      </Card>

      <Card id="aperture-masking" title="Aperture masking: a mask with seven holes">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A different kind of mask. It is a plate with seven small hexagonal holes that Webb’s NIRISS camera can place in the path of the light. Instead of blocking a star, it changes how the light is gathered so that very fine detail shows.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Drop two stones into a pond a little apart. The ripples from each spread out and cross, and where they meet they make a pattern of high and flat water. The pattern depends on how far apart the stones are.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that the mask “effectively turns the primary mirror into multiple smaller telescopes”, and calls the technique “aperture masking interferometry”, which allows “high-angular resolution imaging”. The light from the holes overlaps like the ripples and makes a pattern of light and dark stripes (called fringes) whose shape depends on small details of the object, so reading the stripes gives detail finer than a picture taken with the whole mirror open. This is this page’s plain explanation of the idea; NASA’s page does not give one in these words. NASA’s examples are the star WR 137, the planets PDS 70 b and c (whose brightness it measured) and the volcanoes of Jupiter’s moon Io. The page does not say that the mode finds planets.
        </p>
        <UsedBy id="aperture-masking" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It gets closer in to a bright object than the open mirror can, and it is a new observing mode (NASA’s page is from 4 August 2026).
        </p>
        <Links items={[{ key: 'webbAmi', finds: 'NASA’s account of Webb’s new interferometry mode' }]} />
        <p style={{ ...paragraph, marginTop: '0.75rem' }} data-testid="not-used-note">
          <Label>Not used by these eight.</Label>
          A <strong>starshade</strong> is a separate, petal-shaped spacecraft that would fly far in front of a telescope and cast a shadow on a star. NASA’s page, an older one, says that it “remains in the technology development phase rather than an active mission”. None of the eight telescopes uses one. <a href={sourceOf('starshade').url} target="_blank" rel="noreferrer">NASA: the starshade idea</a>.
        </p>
      </Card>

      {/* ---------------- 3. Finding and studying planets ---------------- */}
      <h4 id="toolbox-planets" style={familyHeading}>
        3. Finding and studying planets
      </h4>
      <p style={paragraph}>Planets are small and faint next to their stars, so each technique here finds a clue the planet leaves in the star’s light, or takes the planet’s own light out from the star’s.</p>

      <Card id="transit" title="Transit photometry: the dip">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Watching a star’s brightness for the small, regular dip when a planet crosses in front of it (Chapter 5).
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A moth crossing in front of a lamp, seen from the far end of a field. The lamp dims for a moment as the moth passes.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA’s page says that TESS uses “the transit method, which detects planets by identifying periodic dimming of starlight”. The dip is the share of the star’s disc that the planet covers. With Chapter 5’s rule, a Jupiter-size planet in front of a Sun-size star dims it by about {jupiterDipPercent().toFixed(3)} percent, and an Earth-size planet by about {earthDipPercent().toFixed(4)} percent (Drawing 6, left). NASA’s plain page on transits adds that the planet is not seen directly: it shows because it “ever so slightly dims” the star’s light. Roman’s Galactic Bulge survey is expected, NASA says, to reveal 100,000 transiting planets.
        </p>
        <DrawingTransit />
        {drawingTransitCaption()}
        <UsedBy id="transit" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          The depth of the dip gives a planet’s size next to its star, and the time between dips gives how long its year is.
        </p>
        <Links items={[{ key: 'nasaTransitExplainer', finds: 'NASA’s plain page on what a transit is' }, { key: 'tessTransit', finds: 'how TESS looks for transits' }, { key: 'romanBulgeTransits', finds: 'Roman’s bulge survey' }]} />
      </Card>

      <Card id="transmission-spectroscopy" title="Transmission spectroscopy: the planet’s air, in starlight">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Splitting into colours the starlight that has passed through a planet’s air during a transit, to see which colours the air took out.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Sunshine through a stained-glass window comes out in the window’s colours. The colours that come out are the ones the glass lets through, and which ones are missing tells you what the glass is.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA’s explainer says that at the moment of transit the planet is “backlit” and the starlight “filters through the planet’s atmosphere” towards Webb. Each gas takes out its own colours (Drawing 6, right). Webb’s NIRISS camera looked at the planet WASP-96 b for 6.4 hours as it crossed its star, and NASA called the result “the most detailed near-infrared transmission spectrum of an exoplanet atmosphere captured to date”. The planet is about 1,150 light-years away and goes round its star in 3.5 days. For Hubble, NASA’s 2001 release says that its STIS camera found sodium in the air of HD 209458 b, the first direct measurement of the atmosphere of a planet round another star.
        </p>
        <UsedBy id="transmission-spectroscopy" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It tells what a planet’s air holds although the planet is too faint to see on its own.
        </p>
        <Links items={[{ key: 'webbTransmission', finds: 'Webb’s spectrum of the air of WASP-96 b' }, { key: 'webbExoplanetsExplainer', finds: 'NASA’s explainer of how Webb studies planets' }, { key: 'hubbleTransmission', finds: 'Hubble’s first measurement of a planet’s air' }]} />
      </Card>

      <Card id="phase-curve" title="Emission spectroscopy and phase curves: a planet’s own light">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Following the total light of a star and its planet through a whole orbit, to pick out the light that comes from the planet itself.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          The phases of the Moon: we see a thin crescent, a half, then a full face, as the share of its lit side that points at us changes.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          As the planet goes round, we see more or less of its lit side, so the light of star and planet together rises and falls a little (Drawing 7). NASA’s page on the planet WASP-43 b says that its “phase curve” covers “the entire orbit, or all phases of the planet”. Webb’s MIRI took over 8,000 measurements in 24 hours (30 November to 2 December 2022), using the low-resolution spectroscopy mode over 5 to 12 micrometres, and saw differences as small as 0.004 percent, which is 40 parts per million. NASA’s explainer lists phase curves as one of Webb’s three main ways to study a planet.
        </p>
        <DrawingPhaseCurve />
        {drawingPhaseCurveCaption()}
        <UsedBy id="phase-curve" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It measures a planet’s own heat and how it changes round the orbit, which transmission spectroscopy, which looks only at the edge of the planet, cannot.
        </p>
        <Links items={[{ key: 'webbPhaseCurve', finds: 'Webb’s phase curve of WASP-43 b' }, { key: 'webbExoplanetsExplainer', finds: 'NASA’s explainer of how Webb studies planets' }]} />
      </Card>

      <Card id="direct-imaging" title="Direct imaging: a picture of the planet itself">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Taking a picture in which the planet is a dot of its own, beside its star. It needs a coronagraph, because of the glare.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Taking a photograph of a firefly that is sitting right beside a floodlight. The floodlight’s glare swamps it. Shade the floodlight first, and the firefly shows.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          The cards above and the coronagraph card describe it. NASA says that the images of HR 8799 and 51 Eridani “were made possible by Webb’s NIRCam coronagraph”, and the TWA 7 b candidate was found with MIRI’s. Hubble’s NICMOS camera took a picture of the HR 8799 system in 1998. NASA’s page on Roman’s planned observations mentions planets “Jupiter’s size circling Sun-like stars”, so Roman’s use is planned.
        </p>
        <UsedBy id="direct-imaging" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          A planet’s own light can be split into colours and studied, which the other methods can only reach indirectly.
        </p>
        <Links items={[{ key: 'webbCoronagraph', finds: 'Webb’s pictures of young giant planets' }, { key: 'hubbleNicmos', finds: 'Hubble’s picture of HR 8799' }, { key: 'romanDirectImaging', finds: 'how Roman will image planets' }]} />
      </Card>

      <Card id="astrometric-wobble" title="Astrometric wobble: the star that is tugged">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Looking for a planet by watching its star move in a small circle in the sky, as the planet pulls on it (astrometry is the exact measurement of positions, Chapter 4).
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A parent swinging a small child round by the hands. The child goes round in a big circle, and the parent, who is heavier, turns in a small circle. If you could only see the parent, the little circle would still tell you that someone is on the other end.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          Drawing 8 shows the idea. ESA’s page, which is older, says: “It is expected that Gaia will detect some tens of thousands of exoplanets out to 500 parsec (around 1600 light-years) from the Sun by measuring the wobble they cause.” That is an expectation, not a count of planets found.
        </p>
        <DrawingWobble />
        {drawingWobbleCaption()}
        <UsedBy id="astrometric-wobble" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It finds planets by their pull, and so does not depend on a planet crossing in front of its star.
        </p>
        <Links items={[{ key: 'gaiaExoplanets', finds: 'ESA’s page on finding planets with Gaia’s positions' }]} />
      </Card>

      <Card id="eclipse-timing" title="Eclipse timing: a planet around two stars">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Two stars that go round each other can pass in front of each other, and each time they do the total light dips, a pair called an eclipsing binary. If the dips begin to come early or late, something is changing the pair’s motion.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A bus that always reaches your stop at ten past the hour. If it begins arriving a little early, then a little late, in a pattern, something on its route is affecting it.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that “the timing of stellar eclipses can gradually change through tidal and rotational interactions between the stars, the effects of general relativity, and the presence of other unseen masses, such as planets, in the system”. For TESS, a study of 1,590 binaries found 27 systems with candidate planets, which are waiting for confirmation. The full reason that a planet shifts the timing is not given on this card.
        </p>
        <UsedBy id="eclipse-timing" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It is a way to look for planets around pairs of stars.
        </p>
        <Links items={[{ key: 'tessEclipseTiming', finds: 'NASA’s account of TESS’s eclipse-timing planets' }]} />
      </Card>

      {/* ---------------- 4. Splitting light into colours ---------------- */}
      <h4 id="toolbox-spectroscopy" style={familyHeading}>
        4. Splitting light into colours
      </h4>
      <p style={paragraph}>
        Light from an object is a mixture of colours. A prism or a grating sends each colour in a slightly different direction, which spreads them out into a <strong>spectrum</strong> (Drawing 9). NASA says that “different materials emit and interact with different wavelengths (colors) of light in different ways”, so a spectrum shows what an object is made of, and how hot it is, and how fast it moves. The techniques here differ in which light they let in to be split.
      </p>
      <DrawingSpectrum />
      {drawingSpectrumCaption()}
      <Links items={[{ key: 'webbSpectroscopy101', finds: 'NASA’s plain account of types of spectra and what they tell us' }]} />

      <Card id="slit-spectroscopy" title="Slit spectroscopy: one object at a time">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Only the light that comes through a narrow slit is split, so the spectrum is that of a single chosen object, without light from its neighbours mixed in.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Looking through a keyhole into the next room. You see only the one thing in line with it.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that Webb’s NIRSpec has fixed slits that capture “the spectrum of a single object — a single star, a single exoplanet, or a single distant galaxy”, and its table of Webb’s modes lists slitted spectroscopy for NIRSpec and MIRI. For Hubble, NASA says that STIS gives “high-resolution spectra of resolved objects”.
        </p>
        <UsedBy id="slit-spectroscopy" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It gives a clean, detailed spectrum of one object.
        </p>
        <Links items={[{ key: 'webbNirspec', finds: 'NASA’s page on Webb’s NIRSpec' }, { key: 'hubbleInstruments', finds: 'NASA’s page on Hubble’s instruments' }]} />
      </Card>

      <Card id="multi-object-spectroscopy" title="Multi-object spectroscopy: tiny doors">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A mask made of a great many tiny shutters, each of which can be opened or closed, so that the light of many chosen objects is let through at once and each gets its own spectrum.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Venetian blinds that you can open one slat at a time. You let in the light you want from the window and keep out the rest.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that Webb’s NIRSpec has “a grid of 248,000 tiny doors” that can be opened and closed to capture spectra of up to 100 individual objects at one time. ESA/Webb describes “roughly a quarter of a million tiny configurable shutters” and says that Webb “can obtain spectra of up to 200 targets at once”. The two pages give different numbers, so both are given here and each is named (Drawing 10).
        </p>
        <UsedBy id="multi-object-spectroscopy" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It takes a hundred or more spectra for the price of one exposure.
        </p>
        <Links items={[{ key: 'webbNirspec', finds: 'NASA’s page on NIRSpec' }, { key: 'webbNirspecEsa', finds: 'ESA/Webb’s page on spectroscopy with Webb' }]} />
      </Card>

      <Card id="integral-field-spectroscopy" title="Integral-field spectroscopy: a spectrum for every pixel">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Splitting the light of a small patch of sky, point by point, so that every point of the picture has its own spectrum.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A photograph in which every dot, if you zoomed in, were a tiny rainbow.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA/Webb says that an “image-slicing technique” is used to produce “a spectrum for each pixel”, giving a data cube (two directions across the sky and one of colour). NASA lists integral-field spectroscopy for Webb’s NIRSpec and MIRI.
        </p>
        <UsedBy id="integral-field-spectroscopy" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It shows how the make-up and motion change across an object, and not only at one point.
        </p>
        <Links items={[{ key: 'webbNirspecEsa', finds: 'ESA/Webb’s account of spectroscopy with Webb' }, { key: 'webbModes', finds: 'NASA’s table of Webb’s spectroscopy modes' }]} />
      </Card>

      <Card id="grism-spectroscopy" title="Grism spectroscopy: every object at once">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A grism is a prism joined to a grating. Put in the light path, with no slit or mask, it spreads the light of everything in view, so every object leaves its own short streak of colours.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Look at the lights of a city at night through a CD or a piece of diffraction film. Every lamp turns into its own small rainbow streak.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that Euclid’s NISP has grisms, “or grating prisms”, which “disperse light so that the detector can measure the intensity per wavelength”. Its red grisms are used for the Wide Survey and a blue grism for the three deep fields. ESA’s pages say “grisms” and do not use the word “slitless”. NASA calls Roman’s Wide Field Instrument “a 300-megapixel visible-to-NIR imaging camera and slitless spectrometer”, with a grism covering 1.00 to 1.93 micrometres, and Roman’s use is planned. NASA’s table of Webb’s modes lists wide-field slitless spectroscopy for NIRCam and NIRISS (Drawing 10, right).
        </p>
        <DrawingSpectraModes />
        {drawingSpectraModesCaption()}
        <UsedBy id="grism-spectroscopy" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It takes the spectra of a whole field in one exposure, which is what a wide survey needs.
        </p>
        <Links items={[{ key: 'euclidInstruments', finds: 'ESA’s page on Euclid’s instruments' }, { key: 'romanWfi', finds: 'NASA’s technical page on Roman’s camera' }, { key: 'webbModes', finds: 'NASA’s table of Webb’s modes' }]} />
      </Card>

      <Card id="uv-spectroscopy" title="Ultraviolet spectroscopy: light the air stops">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Splitting ultraviolet light, the kind that gives sunburn, into a spectrum.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A banknote under an ultraviolet lamp shows marks that you cannot see in ordinary light. A different kind of light shows different things.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          Most ultraviolet light is blocked by the air (Chapter 0), so it can only be studied from space. NASA says that Hubble’s COS “focuses exclusively on ultraviolet (UV) light and is the most sensitive ultraviolet spectrograph ever”, and that STIS gives “high-resolution spectra of resolved objects”.
        </p>
        <UsedBy id="uv-spectroscopy" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It opens a part of the spectrum that the ground cannot see.
        </p>
        <Links items={[{ key: 'hubbleInstruments', finds: 'NASA’s page on Hubble’s instruments' }]} />
      </Card>

      <Card id="radial-velocity-spectroscopy" title="Radial-velocity spectroscopy: a star’s speed">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Measuring how fast a star is moving towards us or away from us, from a small shift in the colours of its spectrum.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          An ambulance siren sounds higher as it comes towards you and lower as it goes away. Light does the same: its lines shift a little towards blue for a star coming towards us, and towards red for one moving away.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA says that Gaia’s Radial Velocity Spectrometer has a resolving power of about 11,500 over 845 to 872 nanometres, and ESA’s page on how Gaia studies the Milky Way says that radial velocity is “the speed towards or away from the observer”. Together with a star’s position and sideways motion (Chapter 4), the speed towards or away from us gives its motion in all three directions.
        </p>
        <UsedBy id="radial-velocity-spectroscopy" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          Together with positions it lets astronomers follow how stars move through the galaxy.
        </p>
        <Links items={[{ key: 'gaiaPerformance', finds: 'ESA’s page on Gaia’s instruments and what they reach' }, { key: 'gaiaParallax', finds: 'ESA’s page on how Gaia studies the Milky Way' }]} />
      </Card>

      <Card id="colour-spectra" title="Low-resolution colour spectra: a rough reading">
        <p style={paragraph}>
          <Label>What it is.</Label>
          Splitting a star’s light into only a few broad stretches of colour, enough to give its overall colour and so a rough temperature, for a very great number of stars.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Knowing that a song is “high” or “low” is not the same as having its score. The rough reading is quick for every star, and the detailed one is slow.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          ESA calls what Gaia’s Blue and Red Photometers (BP and RP) produce “low-resolution spectro-photometry”. The blue one covers roughly 330 to 680 nanometres and the red one roughly 640 to 1,050 nanometres.
        </p>
        <UsedBy id="colour-spectra" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          A rough colour for every star is what a map of the whole galaxy needs.
        </p>
        <Links items={[{ key: 'gaiaPerformance', finds: 'ESA’s page on Gaia’s performance' }]} />
      </Card>

      <Card id="x-ray-gratings" title="X-ray gratings: a rainbow of X-rays">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A grating for X-rays, placed behind Chandra’s mirrors, that spreads X-rays by their energy. A kiloelectronvolt (keV) is a unit of the energy of a single X-ray: the more energy, the shorter the wave.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          The rainbow on the back of a CD. Its fine grooves are a grating that sends each colour a different way.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          Chandra’s page says that the gratings swing into position behind the mirrors and “diffract the intercepted X-rays, changing their direction by amounts that depend sensitively on the X-ray energy”. The high-energy grating (HETG) covers 0.4 to 10 keV, and the low-energy one (LETG) 0.08 to 2 keV.
        </p>
        <UsedBy id="x-ray-gratings" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          It lets the individual lines of an X-ray spectrum be told apart.
        </p>
        <Links items={[{ key: 'chandraInstruments', finds: 'Chandra’s page on its science instruments' }]} />
      </Card>

      <Card id="x-ray-ccd-spectroscopy" title="X-ray imaging spectroscopy: a picture with a colour for each X-ray">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A camera that records where each X-ray landed and also how much energy it carried.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          A speed camera. It records where the car was and also how fast it was going. This camera records where each X-ray landed and also how much energy it carried.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          Chandra’s page says that its ACIS camera “can make X-ray images, and at the same time, measure the energy of each incoming X-ray”.
        </p>
        <UsedBy id="x-ray-ccd-spectroscopy" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          One exposure gives a picture and a spectrum for every part of it.
        </p>
        <Links items={[{ key: 'chandraInstruments', finds: 'Chandra’s page on its science instruments' }]} />
      </Card>

      <Card id="prism-spectroscopy" title="Prism spectroscopy: telling flashes apart">
        <p style={paragraph}>
          <Label>What it is.</Label>
          A prism in the camera that splits light into a rough, low-resolution spectrum.
        </p>
        <p style={paragraph}>
          <Label>A daily-life picture.</Label>
          Two coins that look the same but ring differently when dropped. A quick test tells them apart without cutting either one open. A rough spectrum does the same for two flashes that look alike.
        </p>
        <p style={paragraph}>
          <Label>How it works.</Label>
          NASA says that Roman’s prism covers 0.75 to 1.80 micrometres. For Roman’s supernova survey, which looks at the same sky region every five days for two years and is expected to find about 100,000 explosions, NASA says that by splitting the light into spectra “we can distinguish between all the different types of flashes”. Roman’s use is planned.
        </p>
        <UsedBy id="prism-spectroscopy" />
        <p style={paragraph}>
          <Label>Why it matters.</Label>
          A spectrum tells which kind of explosion each flash is, which a picture alone cannot.
        </p>
        <Links items={[{ key: 'romanWfi', finds: 'NASA’s technical page on Roman’s camera' }, { key: 'romanTimeDomain', finds: 'NASA’s page on Roman’s supernova survey' }]} />
      </Card>
    </>
  )
}
