import {
  CHANDRA_DEEP_FIELD_SECONDS,
  dimmerBy,
  distanceForAngleKm,
  earthDipPercent,
  jupiterDipPercent,
  lymanAlphaLandsAtNm,
  oneInEveryAfterBlocking,
  parallaxAt10Parsec,
  REDSHIFT_OF_HUBBLE_UDF_GALAXIES,
  secondsToDays,
  sourceOf,
  steinShiftArcsec,
  STEIN_2051B_SHIFT_MAS,
  WEBB_CORONAGRAPH_BLOCKS_PERCENT,
  type SourceKey,
} from '../physics/techniqueToolbox'
import { heading, paragraph } from './ToolboxCard'

// Our Eyes in Space, Chapter 10 ("The Toolbox"), build step 6: the "Words and formulas" box, the "Want to know more?" list and the closing "What this page is" note.
// All wording is Claude's DRAFT of 2026-12-24, for the owner's approval (CLAUDE.md §28.1). The numbers in the formulas come from `techniqueToolbox.ts`; the links are pages that were read.

const WORDS: [string, string][] = [
  ['technique', 'a way of looking at the sky that answers one kind of question, such as how bright, how far or what is it made of.'],
  ['wavelength and frequency', 'the distance from one wave crest to the next, and how many waves pass each second. A short wave has a high frequency. A gigahertz (GHz) is a billion waves a second.'],
  ['spectrum', 'light split into its colours, so that you can see how much there is of each. A dark line is a colour that is missing.'],
  ['light curve', 'a star’s brightness plotted against time.'],
  ['redshift (z)', 'how much a far object’s light has been stretched by the expansion of space. The light we receive is (1 + z) times as long as the light that left.'],
  ['parallax', 'the apparent shift of a nearby star against far ones as we move round the Sun. The bigger the shift, the nearer the star.'],
  ['arcsecond and milliarcsecond', 'angles for very small things: an arcsecond is 1/3600 of a degree, and a milliarcsecond is a thousandth of that.'],
  ['parsec', 'a distance used for stars: the distance at which a star shifts by one arcsecond. It is about 3.26 light-years.'],
  ['astrometry and proper motion', 'astrometry is the exact measurement of positions in the sky. Proper motion is a star’s slow drift across the sky, in arcseconds a year.'],
  ['gravitational lens', 'a galaxy or cluster whose mass bends the light of something far behind it, so that the far thing is magnified, copied, stretched or shifted.'],
  ['strong, weak and micro lensing', 'strong lensing makes rings, arcs or copies you can see in one picture. Weak lensing only stretches many galaxies a little, found by statistics. Microlensing is a star briefly brightening a farther star.'],
  ['candidate', 'a possible lens, planet or other object that has not yet been confirmed.'],
  ['coronagraph', 'a mask inside a camera that covers a star so that a faint planet or disc beside it can be seen.'],
  ['transit', 'a planet crossing in front of its star, which dims the star a little.'],
  ['grism', 'a prism joined to a grating, which spreads the light of every object in view into a short spectrum.'],
  ['standard candle and standard ruler', 'a standard candle is something of known brightness, and a standard ruler is something of known size. How dim or how small each looks gives its distance.'],
  ['baryon acoustic oscillations', 'a preferred distance between galaxies left by sound-like waves in the early universe. It is a standard ruler.'],
  ['sector', 'a patch of sky that TESS stares at for about a month.'],
  ['asteroseismology', 'using the starquakes of a star, seen as a flicker in its brightness, to learn what it is like inside.'],
  ['stacking', 'adding up what a telescope records at the positions of many objects that are too faint to see singly.'],
  ['bolometer', 'a detector that measures a wave by how much it warms a tiny absorber.'],
  ['cosmic microwave background', 'the oldest light we can see: faint microwaves from the early universe (Chapter 3).'],
  ['dipole', 'a pattern in which the sky is slightly hotter in one direction and cooler in the opposite one, which our own motion makes in the oldest light.'],
  ['kilonova', 'the flare of light that follows the collision of two neutron stars.'],
  ['planned', 'on this page, a use that belongs to a survey or an instrument that has not yet produced results, or a forecast. Roman’s uses are all planned.'],
]

export function ToolboxWordsBox() {
  const z = REDSHIFT_OF_HUBBLE_UDF_GALAXIES
  return (
    <details data-testid="words-box" style={{ margin: '0.75rem 0', padding: '0.5rem 0.75rem', border: '1px solid var(--border-color, #ccc)', borderRadius: '8px' }}>
      <summary style={{ cursor: 'pointer', fontWeight: 700 }}>Words and formulas</summary>
      <p style={{ ...paragraph, marginTop: '0.5rem' }}>
        <strong>Some new words.</strong> Each is also explained on the card where it is first used.
      </p>
      <ul style={{ margin: '0 0 0.75rem', paddingLeft: '1.25rem' }}>
        {WORDS.map(([term, meaning]) => (
          <li key={term}>
            <strong>{term}:</strong> {meaning}
          </li>
        ))}
      </ul>
      <p style={paragraph}>
        <strong>Formulas, with a worked example from this page.</strong>
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        <li>
          <strong>The dip of a transit</strong> = (planet’s radius ÷ star’s radius)². This is the share of the star’s disc that the planet covers. A Jupiter-size planet in front of a Sun-size star dims it by about {jupiterDipPercent().toFixed(3)} percent, and an Earth-size one by about {earthDipPercent().toFixed(4)} percent (Chapter 5).
        </li>
        <li>
          <strong>Parallax</strong>: the shift in arcseconds = 1 ÷ the distance in parsecs. A star at 10 parsecs shifts by {parallaxAt10Parsec()} arcsecond (Chapter 4).
        </li>
        <li>
          <strong>Redshift</strong>: the wavelength we receive = (1 + z) × the wavelength emitted. A hydrogen line of 121.6 nm from a galaxy at z = {z} arrives at (1 + {z}) × 121.6 = {lymanAlphaLandsAtNm(z).toFixed(1)} nm (Chapter 6).
        </li>
        <li>
          <strong>Dimming with distance</strong>: a light of known brightness looks (distance ratio)² times dimmer. At twice the distance it is {dimmerBy(2)} times dimmer, and at three times {dimmerBy(3)} times dimmer.
        </li>
        <li>
          <strong>How far away something of a known width must be to cover an angle</strong> = width ÷ angle, with the angle in radians (an arcsecond is about 0.0000048 radians). A coin 1 cm wide covers {STEIN_2051B_SHIFT_MAS} milliarcseconds ({steinShiftArcsec()} arcsecond) at about {Math.round(distanceForAngleKm(1, steinShiftArcsec())).toLocaleString('en-GB')} km.
        </li>
        <li>
          <strong>Light left after a mask</strong> = 100 − the percentage blocked, as a share of the light. NASA says that Webb’s coronagraphs block {WEBB_CORONAGRAPH_BLOCKS_PERCENT} percent of a star’s light, so one part in every {oneInEveryAfterBlocking(WEBB_CORONAGRAPH_BLOCKS_PERCENT).toLocaleString('en-GB')} is left.
        </li>
        <li>
          <strong>Seconds into days</strong> = seconds ÷ 86,400. Chandra’s deep field of 7,000,000 seconds is {secondsToDays(CHANDRA_DEEP_FIELD_SECONDS).toFixed(0)} days.
        </li>
      </ul>
    </details>
  )
}

const MORE: { key: SourceKey; finds: string }[] = [
  { key: 'hubbleLenses', finds: 'a plain account of what gravitational lenses do, with Hubble’s examples' },
  { key: 'romanMicrolensing', finds: 'how a passing star can brighten a farther one, and what Roman will look for' },
  { key: 'euclidWeak', finds: 'how Euclid will use the stretching of galaxy shapes to map dark matter' },
  { key: 'webbCoronagraphExplainer', finds: 'how Webb’s coronagraphs block a star’s glare' },
  { key: 'nasaTransitExplainer', finds: 'what a transit is, and why a planet dims its star' },
  { key: 'webbExoplanetsExplainer', finds: 'how Webb studies planets: transmission, phase curves and direct images' },
  { key: 'webbSpectroscopy101', finds: 'what a spectrum is and what it tells us' },
  { key: 'gaiaParallax', finds: 'how Gaia uses parallax and proper motion to map the Milky Way' },
  { key: 'hubbleConstant', finds: 'how Hubble measures distances with Cepheid stars and supernovae' },
  { key: 'webbRedshift', finds: 'what redshift is, and how Webb measures the distance of early galaxies' },
  { key: 'euclidBao', finds: 'ESA’s page on baryonic acoustic oscillations as a standard ruler' },
]

export function ToolboxLinksList() {
  const items = MORE
  return (
    <section data-testid="toolbox-links" style={{ margin: '0.75rem 0' }}>
      <h4 style={heading}>Want to know more?</h4>
      <p style={paragraph}>
        Every card ends with the pages that it draws on. These are the plainest pages from NASA and ESA, gathered here. Each opens in a new tab. A few ideas, such as the transit method as Hubble and Webb use it, or Gaia’s spectrometer and photometers, have no plain page of the kind that we could read, so their cards explain them in plain words and link nothing that was not read.
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        {items.map((m) => (
          <li key={m.key}>
            <a href={sourceOf(m.key).url} target="_blank" rel="noreferrer">
              {sourceOf(m.key).publisher}: {m.finds}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function ToolboxWhatThisPageIs() {
  return (
    <section data-testid="toolbox-what-this-page-is" style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #475569' }}>
      <h4 style={{ ...heading, fontSize: '1.15rem', marginTop: 0 }}>What this page is, and when it was true</h4>
      <p style={paragraph}>
        This is a snapshot of December 2026. Every pairing of a telescope with a technique rests on a page from NASA, ESA, the Space Telescope Science Institute or the mission itself, which was read on 24 December 2026, and the page is named on the card. If a telescope does something that no such page said, it is not here, so an empty cell in the grid means that nothing was found, not that it is not done. The entries for Roman are all planned: it launched on 30 August 2026 and is being tested.
      </p>
      <p style={paragraph}>
        Newer work will change this. Gaia’s Data Release 4 (2 December 2026) and Euclid’s first big release (12 November 2026) are already mentioned on the cards, and later releases will add more.
      </p>
    </section>
  )
}
