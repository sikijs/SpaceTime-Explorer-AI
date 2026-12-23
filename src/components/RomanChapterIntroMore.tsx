import type { CSSProperties, ReactNode } from 'react'
import { cameraMegapixels, cameraPixels, DATES, detectorSideArcsec, WFI, WFI_FILTERS, WFI_SPECTROSCOPY, SURVEYS, MIRROR } from '../physics/romanChapter'
import { moonsIn } from '../physics/euclidChapter'
import { RomanPicture } from './RomanChapterPicture'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 8 (Roman): the rest of the introduction (build step 2b-i): the observatory part by part, with NASA's labelled systems infographic; the Wide Field Instrument; the coronagraph; the surveys;
// what Roman is for; the data; where Roman stands; "Roman at a glance" and "How Roman works, step by step" (the pattern of every telescope chapter of the group). Wording is Claude's DRAFT of 2026-12-23, for the
// owner's approval (CLAUDE.md §28.1). Every number comes from the physics module or from NASA's pages, as the source check records. Nothing here gives either answer (CLAUDE.md §12): no Hubble camera numbers,
// no field ratio, no pixel ratio, no "at least 100 times", no "432 pointings".

const paragraph = { marginTop: 0, marginBottom: '0.5rem' } as const
const partHeading = { margin: '1.75rem 0 0.5rem', fontSize: '1.15rem' } as const
const small: CSSProperties = { marginTop: '0.75rem', fontSize: '0.75rem', color: 'var(--text-muted)' }
const li: CSSProperties = { marginBottom: '0.4rem' }

function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}
function Box({ children }: { children: ReactNode }) {
  return (
    <div className="exp-card" style={{ padding: '0.75rem 1rem', margin: '0 0 1rem', fontSize: '0.8125rem' }}>
      {children}
    </div>
  )
}

export function RomanChapterIntroMore() {
  const pixels = cameraPixels(WFI.detectors, WFI.pixelsPerSide)
  const mp = cameraMegapixels(WFI.detectors, WFI.pixelsPerSide)
  const side = detectorSideArcsec(WFI.pixelsPerSide, WFI.pixelScaleArcsec)
  const moons = moonsIn(WFI.activeFieldDeg2)
  return (
    <div data-testid="roman-intro-more">
      <h4 id="roman-observatory" style={partHeading}>
        5. The observatory, part by part
      </h4>
      <p style={paragraph}>
        Roman is two things joined together. NASA’s drawing below shows them before they were joined, in 2025. On the left is the inner half, which NASA calls the Spacecraft Integrated Payload Assembly. It is the spacecraft that delivers the observatory to its place and keeps it working, together with the “payload”: the telescope, a frame called the instrument carrier, and the two instruments. On the right is the outer half, made of the outer barrel, a sun shield for the solar array, and a cover for the telescope’s opening. NASA says that these parts “will shade, power, and protect the telescope and instruments”.
      </p>

      <RomanPicture
        file="roman-systems-infographic-2400.jpg"
        width={2400}
        height={1350}
        alt="NASA's labelled drawing of the two halves of the Roman Space Telescope: on the left the inner spacecraft and payload with labels for the optical telescope assembly, wide field instrument, instrument carrier, coronagraph instrument, spacecraft bus and high-gain antenna system; on the right the outer barrel, solar array sun shield and deployable aperture cover; a small picture of the joined observatory is at the top."
        title="Roman Systems Infographic"
        credit="NASA’s Scientific Visualization Studio (producer and designer Scott Wiessinger, writer Ashley Balzer, animator Jonathan North)"
        date="7 May 2025"
        pageUrl="https://science.nasa.gov/svs/roman-systems-infographic/"
        pageLabel="NASA’s page for the infographic"
        change={{ kind: 'reduced', from: '3,840 × 2,160', to: '2,400 × 1,350', savedAsJpeg: false }}
        kind="artist"
        look={[
          {
            look: 'the left half’s labels, from the top down: Optical Telescope Assembly, Wide Field Instrument, Instrument Carrier, Coronagraph Instrument, Spacecraft Bus, High-Gain Antenna System.',
            means: 'the telescope (the mirrors) sits at the top; the two instruments are fixed beside it on the frame, the main camera on the left and the coronagraph on the right; the box below is the spacecraft that powers, points and steers it; and the dish at the bottom is the large antenna that sends the data home.',
            matters: 'Roman has one telescope and two instruments. The Wide Field Instrument is the camera that this chapter is about; the coronagraph is a second instrument that looks for planets.',
          },
          {
            look: 'the right half’s labels: Deployable Aperture Cover, Outer Barrel Assembly, Solar Array Sun Shield.',
            means: 'the tall barrel stands round the telescope to keep unwanted light out, the dark flap shades the solar panels, and the visor-like cover at the top opens the way for light in.',
            matters: 'a telescope that sees faint things has to be kept in the shade. These parts are Roman’s shade.',
          },
        ]}
      >
        NASA’s drawing is a computer-made illustration, not a photograph. It shows the two halves before they were joined (NASA’s caption: “The subsystems are each undergoing testing prior to being joined together this fall”). The small picture at the top is the observatory with its parts together. The labels are NASA’s; the plain meanings above are this page’s own reading.
      </RomanPicture>

      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
        <li style={li}>
          <strong>The telescope.</strong> Its main mirror is {MIRROR.romanM} metres across, the same size as the Hubble Space Telescope’s mirror (NASA). NASA says the telescope’s “Optical Telescope Assembly” has 10 mirrors in all. The mirrors are kept at about −7 °C on one NASA page, and the pages differ on this (see the table below). A cover opens like a visor, and its barrel shape helps to block light from the Sun, Earth and Moon. One NASA page says the mirror’s picture-taking is steady to within “8 milliarcseconds” (a milliarcsecond is a thousandth of an arcsecond).
        </li>
        <li style={li}>
          <strong>The spacecraft.</strong> It makes its power with solar panels (NASA: “4,100 watts”, six panels), turns by six “reaction wheels” (spinning wheels that turn the spacecraft the way a spinning chair turns you), steers with small thrusters, and sends the science to Earth through a dish using a radio band called Ka-band, at up to 500 megabits per second (NASA’s communications page). That is about the speed of a good home internet connection, so the data is sent in bursts when Roman is in contact.
        </li>
        <li style={li}>
          <strong>The size.</strong> “Over 42 feet (12.7 meters) long” and “more than 14 feet (4.4 meters) wide when fully deployed” (NASA’s FAQ), about as long as a bus.
        </li>
        <li style={li}>
          <strong>The place: L2.</strong> Roman flies at the second Lagrange point, “about 930,000 miles (1.5 million km) away from Earth in the direction opposite the Sun”. NASA says that there “gravitational forces balance to keep objects in steady orbits with very little assistance”, and that it gives “exceptionally stable optical performance and a constant, unobstructed view of a wide swath of the sky”. It took {DATES.journeyDays} days to get there. NASA says that the burn that put it in its final orbit lasted 6 seconds and used less than a quarter of a gallon (1 kilogram) of fuel. (A comparison, this page’s own: L2 is like a spot in a fast river where the water swirls in place, so a boat there needs only a nudge now and then to stay.)
        </li>
        <li style={li}>
          <strong>The lifetime.</strong> NASA says “a primary mission lifetime of 5 years, with a potential 5 year extended mission”. Its fuel could last longer: NASA’s pages say at least 10 years, at least 22 years, or “more than two decades”. This page shows all three and takes no side.
        </li>
      </ul>

      <h4 id="roman-wfi" style={partHeading}>
        6. The Wide Field Instrument: a camera made of eighteen cameras
      </h4>
      <p style={paragraph}>
        Roman’s main camera is called the <strong>Wide Field Instrument</strong>. A camera in space is not like the one in your phone, but it works on the same idea: it has a flat chip, a <strong>detector</strong>, covered in tiny light-sensitive squares called <strong>pixels</strong>. Each pixel counts the particles of light that land on it, and the picture is the grid of all those counts (you met this as the CCD in Chapter 4). A pixel is not a colour: a camera of this kind makes a picture in grey, and the colours are added afterwards from pictures taken through <strong>filters</strong>.
      </p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
        <li style={li}>
          <strong>Eighteen detectors.</strong> NASA’s technical sheet says that the camera has “{WFI.detectors} Teledyne H4RG-10 detectors with {WFI.pixelsPerSide.toLocaleString('en-US')} × {WFI.pixelsPerSide.toLocaleString('en-US')} pixels”, each pixel {WFI.pixelSizeMicrometres} micrometres across. Six more flight-ready detectors were built as spares.
        </li>
        <li style={li}>
          <strong>The number of pixels.</strong> Add them up: {WFI.detectors} × {WFI.pixelsPerSide.toLocaleString('en-US')} × {WFI.pixelsPerSide.toLocaleString('en-US')} = {pixels.toLocaleString('en-US')} pixels, which is about {Math.round(mp)} megapixels (a megapixel is a million pixels). This is this page’s own sum. NASA’s pages say “300 megapixels” or “more than 300 million pixels”, and JPL’s page and one NASA FAQ say 288; the pages differ, and this page takes no side.
        </li>
        <li style={li}>
          <strong>How much sky one pixel sees.</strong> NASA says {WFI.pixelScaleArcsec} arcsecond. An arcsecond is a very small angle: 1/3,600 of a degree, which is the angle that a coin about 2 centimetres across makes from 4 kilometres away (this comparison is this page’s own). So one detector sees a square {side.toFixed(0)} arcseconds on a side (this page’s own sum, 4,096 × 0.11).
        </li>
        <li style={li}>
          <strong>How much sky the whole camera sees.</strong> NASA’s technical sheet gives the field as “0.8 deg × 0.4 deg ({WFI.activeFieldDeg2} deg², excluding gaps)”. The full Moon is about half a degree across, so this is about {moons.toFixed(1)} full Moons’ worth of sky (this page’s own sum: {WFI.activeFieldDeg2} divided by the area of the Moon’s disc, about 0.196 square degrees). The picture that the camera takes is the whole of this at once.
        </li>
        <li style={li}>
          <strong>The light it sees.</strong> From {WFI.band.fromUm} to {WFI.band.toUm} micrometres: from deep red light that the eye can just see, to the near infrared. Why infrared? Light from far-away galaxies is stretched toward the infrared (Chapter 6), dust lets infrared through more easily than visible light (the Milky Way picture above).
        </li>
        <li style={li}>
          <strong>How cold.</strong> The detectors are kept cold so that their own warmth does not swamp the faint light. NASA’s pages give about 89.5 K, minus 300 °F (−183 °C) and −288 °F (−178 °C); they differ, and this page shows all three. The cooling is “passive”: radiators that send the heat out to space, with no fridge.
        </li>
        <li style={li}>
          <strong>How sharp.</strong> In October 2026 NASA wrote that “the Wide Field Instrument’s performance is nearly 30% better than the Roman team predicted”.
        </li>
      </ul>

      <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
        <strong>The eight filters</strong> (NASA’s technical sheet; a micrometre is a millionth of a metre, and visible light runs from about 0.4 to 0.7). Each filter lets one band of light through. Taking the same patch of sky through several filters gives the colours.
      </p>
      <ResultsTable
        minWidth={460}
        head={['Filter', 'Light let through (micrometres)', 'Centre (micrometres)']}
        rows={WFI_FILTERS.map((f) => [f.name, `${f.fromUm} to ${f.toUm}`, String(f.effectiveUm)])}
      />
      <SwipeHint />
      <p style={small}>
        NASA’s names for the filters; other pages of the STScI documentation may use other names. The wide filter F146 spans most of the others and is for the surveys that look for faint things.
      </p>
      <p style={paragraph}>
        <strong>A spectrum from every pixel.</strong> The camera can also spread the light into a <strong>spectrum</strong>, the way a prism spreads sunlight into a rainbow, with a <em>prism</em> ({WFI_SPECTROSCOPY.prism.fromUm} to {WFI_SPECTROSCOPY.prism.toUm} micrometres) or a <em>grism</em> ({WFI_SPECTROSCOPY.grism.fromUm} to {WFI_SPECTROSCOPY.grism.toUm} micrometres), which is a prism and a grating (a surface with very fine lines) in one. A spectrum shows how much light there is at each wavelength, from which astronomers can find how far away a galaxy is (Chapter 6’s redshift) and what it is made of.
      </p>

      <h4 id="roman-coronagraph" style={partHeading}>
        7. The Coronagraph: a way to see planets beside blinding stars
      </h4>
      <p style={paragraph}>
        Roman’s second instrument is a <strong>coronagraph</strong>. NASA calls it “a system of masks, prisms, detectors and even self-flexing mirrors built to block out the glare from distant stars and directly image the planets in orbit around them”. A planet is far fainter than the star it circles; a comparison, this page’s own: it is like trying to see a firefly next to a lighthouse. A coronagraph blocks the star’s light with a mask, and lets the planet’s light through. Two mirrors, each “about 2 inches (5 centimeters) across” with “more than 1600 independent actuators” (small pistons that push the surface by tiny amounts), change their shape to cancel the light that leaks round the mask. NASA calls this “digging the dark hole”.
      </p>
      <p style={paragraph}>
        NASA says that the coronagraph is “a technology demonstration”: its first 18 months are to show that the idea works in space, and if it does, it “could become open to the scientific community”. In December 2026 NASA reported that it blocked “more than 99.9999%” of the light of a nearby star, Beta Carinae (113 light-years away), reaching its goal, planets “10 million times fainter than their host star”, “ahead of schedule”, which NASA says is “about 100 times better than the coronagraph on Hubble”. The long-term aim, NASA says, is planets “almost a billion times fainter than their host star”. Three different numbers (10 million, 100 million, “almost a billion”) appear on NASA’s and JPL’s pages: a goal that was reached, a design figure and a long-term aim. The rest of this chapter is about the main camera, and the coronagraph’s picture is in the field guide.
      </p>

      <h4 id="roman-surveys" style={partHeading}>
        8. The surveys
      </h4>
      <p style={paragraph}>
        Roman’s main job is to make <strong>surveys</strong>: it photographs a large area, patch after patch, and puts the pictures together. A <strong>time-domain survey</strong> looks at the same patch again and again, to see what changes: stars that brighten, or explosions. NASA says that 74.5 percent of the camera’s time is for the “core community surveys” (this figure is from the planning paper of 2025, arXiv:2505.10574) and the rest for other surveys that anyone can propose. There are three core surveys and a fourth, the Galactic Plane Survey, planned for the general surveys:
      </p>
      <ResultsTable
        minWidth={760}
        head={['Survey', 'NASA’s “core surveys” page', 'NASA’s “planned observations” page', 'The planning paper (2025)', 'NASA’s infographic']}
        rows={SURVEYS.map((s) => [s.name, s.coreSurveysPage, s.plannedObservationsPage, s.rotac, s.infographic])}
      />
      <SwipeHint />
      <p style={small}>
        Read on 23 December 2026 through a tool that summarises pages. NASA’s own pages disagree about the survey areas and times (the largest disagreement in this source check). This page shows every value and takes no side: the infographic’s 5,100 square degrees is on a picture and not on a page of text. “deg²” means square degrees, as in Chapter 7. A “full Moon” is a yardstick of area, as before.
      </p>

      <h4 id="roman-for" style={partHeading}>
        9. What Roman is for
      </h4>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
        <li style={li}>
          <strong>Dark energy.</strong> NASA says that normal matter makes up 5 percent of the universe, dark matter 27 percent and dark energy 68 percent. NASA writes: “The universe is ballooning outward as space itself stretches, perhaps under the force of a mysterious cosmic pressure known as dark energy”. Roman will study it in three ways, in NASA’s words: sound-wave patterns frozen into the way galaxies are spread (“baryon acoustic oscillations”), thousands of exploding stars called Type Ia supernovae, and “how gravity subtly bends the path of light” (weak lensing, as in Chapter 7).
        </li>
        <li style={li}>
          <strong>Planets, by microlensing.</strong> NASA writes: “Light travels in a straight line, but if space-time is bent – which happens near something massive, like a star – light follows the curve”. When a star passes in front of a more distant star, its gravity briefly brightens the distant one, and a planet around the nearer star adds a small extra blip. This finds planets that no other method can, including “rogue planets”, which wander between the stars without a sun. NASA says that Roman will find “analogs to every planet in our solar system except Mercury”.
        </li>
        <li style={li}>
          <strong>Planets, by transits.</strong> A planet that crosses the face of its star makes it dip (Chapter 5). NASA says that Roman could find “as many as 100,000 transiting planets”.
        </li>
        <li style={li}>
          <strong>Our own galaxy.</strong> The Galactic Plane Survey looks along the flat band of the Milky Way, where the stars and dust are thickest, as the Milky Way picture above did.
        </li>
      </ul>

      <h4 id="roman-data" style={partHeading}>
        10. The data
      </h4>
      <p style={paragraph}>
        NASA says that Roman will send “1.4 terabytes of data every day, the highest data rate of any NASA astrophysics mission, so far”. A terabyte is a million million bytes; as a comparison, this page’s own, a typical phone holds roughly a tenth of a terabyte, so each day’s data would fill more than ten phones. The data go to an archive, and NASA says that all of it “will be publicly available with no proprietary period”: nobody gets a private head start.
      </p>

      <h4 id="roman-stands" style={partHeading}>
        11. Where Roman stands (as of December 2026)
      </h4>
      <p style={paragraph}>
        After launch on {DATES.launch}, NASA’s blog reports the steps: the antenna deployed on 31 August; the telescope’s cover, “the visor”, on 1 September; the Wide Field Instrument switched on on 11 to 12 September; the first coronagraph pictures on 22 and 27 September; science commissioning on 22 October; the instruments aligned on 13 November; arrival at L2 on {DATES.arrivalAtL2}; the first pictures released on {DATES.firstImages}. NASA says the observatory is to be doing full science operations by {DATES.scienceOperations}. What is not yet known: how the surveys’ final plans will settle (the pages differ), and what Roman will find.
      </p>

      <div data-testid="roman-intro-detail">
        <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
          <strong>Roman at a glance.</strong>
        </p>
        <ResultsTable
          minWidth={640}
          head={['What', 'The facts', 'Where it comes from']}
          rows={[
            ['Launched', `${DATES.launch} at ${DATES.launchTime}, on a ${DATES.rocket} rocket from ${DATES.pad}. NASA says “eight months ahead of schedule”; the first commitment was a launch ${DATES.originalCommitment}.`, 'NASA’s launch release; NASA’s Roman launch page'],
            ['Who built it', 'NASA’s Goddard Space Flight Center runs the project and built the spacecraft and the Wide Field Instrument; NASA’s Jet Propulsion Laboratory built the coronagraph; L3Harris re-polished the mirror and built the telescope; Teledyne made the detectors; the Space Telescope Science Institute (STScI) runs the science operations. ESA, JAXA, CNES and the Max Planck Institute for Astronomy are partners.', 'NASA’s “building Roman” page; the launch release; STScI'],
            ['Cost', 'No NASA page read gives a current cost. The release of March 2020 gave “$3.934 billion maximum”, at that time. This page gives no other figure.', 'NASA, 2 March 2020'],
            ['The telescope', `A mirror ${MIRROR.romanM} metres across, ${MIRROR.romanKg} kilograms, “less than one-fourth the weight” of Hubble’s mirror (NASA). The telescope has 10 mirrors in all.`, 'NASA’s “building Roman” and telescope pages'],
            ['The main camera', `${WFI.detectors} detectors of ${WFI.pixelsPerSide.toLocaleString('en-US')} × ${WFI.pixelsPerSide.toLocaleString('en-US')} pixels, ${WFI.pixelScaleArcsec} arcsecond per pixel, ${WFI.activeFieldDeg2} square degrees at once, light from ${WFI.band.fromUm} to ${WFI.band.toUm} micrometres, eight filters, a prism and a grism.`, 'NASA’s Wide Field Instrument technical sheet (v1.4, March 2026)'],
            ['The coronagraph', 'A technology demonstration for the first 18 months: masks and two deformable mirrors to block starlight.', 'NASA’s coronagraph page'],
            ['Where it flies', 'L2, about 1.5 million kilometres from Earth, away from the Sun; a halo orbit (NASA’s pages say “quasi-halo” and “halo”).', 'NASA’s blog, 11 December 2026; NASA’s FAQ'],
            ['Size and mass', 'Over 12.7 metres long and 4.4 metres wide when deployed. Launch mass 8,056 kg on one NASA page and “nearly 8,200 kilograms” on another.', 'NASA’s FAQ; NASA’s blog, 14 September and 21 June'],
            ['Power and radio', '4,100 watts from six solar panels; science sent by Ka-band radio at up to 500 megabits per second; commands by S-band.', 'NASA’s communications and observatory pages'],
            ['Lifetime', 'A primary mission of 5 years, with a possible 5-year extension. Fuel: at least 10 years, at least 22 years or “more than two decades”, on different pages.', 'NASA’s Introducing Roman page; NASA’s blog'],
            ['Data', '1.4 terabytes a day (NASA); no proprietary period.', 'NASA’s launch release; STScI'],
            ['Where it stands', `Arrived at L2 on ${DATES.arrivalAtL2}; the first images released on ${DATES.firstImages}; full science operations by ${DATES.scienceOperations}.`, 'NASA’s Roman blog and first-images release'],
          ]}
        />
        <SwipeHint />
        <p style={small}>
          Read on 23 December 2026 through a tool that summarises pages. The pages differ on several numbers (shown above) and this page takes no side. This table gives no comparison with another telescope: that comes after the run.
        </p>
      </div>

      <div data-testid="roman-how-it-works">
        <p style={{ ...paragraph, marginBottom: '0.25rem' }}>
          <strong>How Roman works, step by step.</strong> Follow the labels on NASA’s drawing, from the opening to the data.
        </p>
        <ol style={{ margin: '0 0 0.75rem', paddingLeft: '1.5rem' }}>
          <li style={li}>
            <strong>The cover and the barrel</strong> open and shield the telescope: the visor-like cover at the top lets the light in; the outer barrel and the shield keep out light from the Sun, Earth and Moon.
          </li>
          <li style={li}>
            <strong>The telescope</strong> collects the light with a {MIRROR.romanM} m mirror and ten mirrors in all, and passes it to the instruments.
          </li>
          <li style={li}>
            <strong>The Wide Field Instrument</strong> puts the light on its 18 detectors, through one of eight filters, or spreads it into a spectrum with the prism or the grism. Each pixel counts the light that lands on it.
          </li>
          <li style={li}>
            <strong>The coronagraph</strong>, when it is used instead, blocks a star’s light with a mask and two shape-changing mirrors, so that a faint planet beside it can be seen.
          </li>
          <li style={li}>
            <strong>The spacecraft bus</strong> powers everything from the solar panels, points the telescope with its reaction wheels and thrusters, and keeps it steady.
          </li>
          <li style={li}>
            <strong>The high-gain antenna</strong> sends the day’s data (about 1.4 terabytes) to ground stations on Earth (NASA names White Sands, JAXA’s Misasa and ESA’s New Norcia), and receives commands.
          </li>
          <li style={li}>
            <strong>The orbit at L2 (not drawn)</strong> keeps Earth’s glare and warmth on one side, so the cold telescope can stay steady.
          </li>
          <li style={li}>
            <strong>From pictures to science (not drawn)</strong>: the Space Telescope Science Institute processes the data and puts all of it in a public archive.
          </li>
        </ol>
        <p style={small}>
          From NASA’s infographic and Roman pages, read on 23 December 2026 through a tool that summarises pages. The sentences on the orbit and the order of the steps are this page’s own plain reading of those pages.
        </p>
      </div>

      <Box>
        <strong>What this page has not said.</strong> It does not say that Roman is “the most capable” telescope or the “next great observatory”, because no NASA page read says so; it gives no official cost; and it gives no number that compares Roman with another telescope, because those are what you are asked to guess.
      </Box>
    </div>
  )
}
