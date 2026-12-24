// Our Eyes in Space, Chapter 10 ("The Toolbox"): the data behind the technique cards and the "who uses what" grid.
// See docs/experiments/our-eyes-in-space/chapter-10-toolbox.md and chapter-10-source-check.md.
//
// No physics and no learner-facing sentences: the module holds only which technique belongs to which family, which of the eight telescopes
// use it, and the official page that says so (relayed quote, read 2026-12-24). The wording of the cards is drafted in a later build step
// for the owner's approval (CLAUDE.md §28.1). Only pairings that the source check marks CONFIRMED or CORRECTED are here; everything it marks
// OPEN is in `OPEN_ITEMS` and is shown to nobody (§29 rule 3(c)). The grid and the cards are both made from this one list, so they cannot disagree.

import { MAP_ROWS, TELESCOPE_IDS, type TelescopeId } from './telescopeMap'
import { depthPercent, EARTH_RADIUS_KM as EARTH_KM, JUPITER_RADIUS_KM, SUN_RADIUS_KM, transitDepth } from './tessChapter'
import { parallaxArcsec, proximaParallaxArcsec } from './gaiaChapter'
import { observedWavelength } from './webbChapter'
import { sharePercent } from './euclidChapter'
import { AFTERGLOW_K, fluctuationMicroK, HFI_DETECTOR_K, PLANCK_TECH, timesColderThanSky, WATER_FREEZES_K } from './planckChapter'
import { dipoleOneInParts } from './cosmicMicrowaveBackgroundExperiment'

export type { TelescopeId }
export { TELESCOPE_IDS }

/** The day every source below was read (the tool's extract of each page; each quote is re-read on the live page before it is printed). */
export const SOURCES_READ_ON = '2026-12-24'

export interface Source {
  publisher: string
  url: string
  /** The date the fetch showed, or null where it showed none. */
  dateShown: string | null
  /** A short relayed quote or close paraphrase (the fetch tool summarises pages). */
  says: string
}

function defineSources<T extends Record<string, Source>>(s: T): T {
  return s
}

export const SOURCES = defineSources({
  hubbleLenses: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/hubble/science/universe-uncovered/hubbles-gravitational-lenses/', dateShown: '6 Aug 2026', says: 'Hubble\'s sensitivity and high resolution allow it to see the faint lensed images of distant objects that ground-based telescopes are unable to detect.' },
  hubbleCosmos: { publisher: 'NASA', url: 'https://science.nasa.gov/missions/hubble/nasa-hubble-maps-the-cosmic-web-of-clumpy-dark-matter-in-3-d', dateShown: '7 Jan 2007, updated 17 Apr 2023', says: 'The path of the light is slightly deflected by the dark matter\'s gravity (about half a million galaxy shapes in the COSMOS survey).' },
  hubbleStein: { publisher: 'NASA', url: 'https://science.nasa.gov/missions/hubble-space-telescope/hubble-astronomers-develop-a-new-use-for-a-century-old-relativity-experiment-to-measure-a-white-dwarfs-mass/', dateShown: null, says: 'The white dwarf shifted the background star\'s light about 2 milliarcseconds; Wide Field Camera 3, seven looks over two years.' },
  webbDeepField: { publisher: 'ESA', url: 'https://www.esa.int/ESA_Multimedia/Images/2022/07/webb_s_first_deep_field', dateShown: '11 Jul 2022', says: 'The cluster acts as a gravitational lens, magnifying much more distant galaxies behind it; the image totals 12.5 hours.' },
  webbWeakLensing: { publisher: 'NASA', url: 'https://science.nasa.gov/photojournal/webb-data-reveals-dark-matter/', dateShown: 'updated 30 Jan 2026', says: 'Dark matter\'s distribution inferred from weak gravitational lensing, which leads to much more subtle distortions of the light from thousands of galaxies.' },
  webbH0pe: { publisher: 'NASA', url: 'https://science.nasa.gov/blogs/webb/2024/10/01/webb-researchers-discover-lensed-supernova-confirm-hubble-tension/', dateShown: '1 Oct 2024', says: 'The lens bends the supernova\'s light into multiple images; the Hubble constant is given as 75.4 (plus 8.1, minus 5.5) km/s/Mpc.' },
  euclidDr1: { publisher: 'ESA', url: 'https://www.esa.int/articles/about-us/directorates/science/euclid/euclid-lays-the-foundation-for-its-best-ever-3d-map-of-the-universe', dateShown: '12 Nov 2026', says: 'Approximately 15,000 strong gravitational lensing candidates; 1,900 square degrees.' },
  euclidSpaceWarps: { publisher: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/Euclid/Euclid_Space_Warps_help_spot_galaxies_bending_spacetime', dateShown: '21 Apr 2026', says: '500 galaxy-galaxy strong lenses in the first 0.04% of the data; about 300,000 AI-selected images from 72 million galaxies will be shown to volunteers.' },
  euclidWeak: { publisher: 'ESA', url: 'https://www.esa.int/ESA_Multimedia/Images/2023/05/What_Euclid_will_measure_weak_lensing', dateShown: 'May 2023', says: 'Euclid will measure the distorted shapes of billions of galaxies over 10 billion years of cosmic history.' },
  romanWeak: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/weak-lensing/', dateShown: 'updated 16 Apr 2026', says: 'Roman will study how the universe\'s web of matter has evolved by measuring how gravity subtly bends the path of light.' },
  romanStrongLenses: { publisher: 'STScI', url: 'https://www.stsci.edu/contents/news-releases/2025/news-2025-203', dateShown: '12 Jun 2025', says: 'Over 160,000 gravitational lenses are expected to pop up in Roman\'s vast images.' },
  romanMicrolensing: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/galactic-bulge-time-domain-survey/', dateShown: 'updated 23 Aug 2026', says: 'Light from the distant star bends around the nearer object as it passes close by; views every 12 minutes.' },
  gaiaLensSearch: { publisher: 'ESA', url: 'https://www.cosmos.esa.int/web/gaia/fpr-gravitational-lens-search', dateShown: null, says: 'From a list of 3,760,032 quasar candidates, Gaia presents 381 lensed quasar candidates.' },
  gaiaAlerts: { publisher: 'ESA', url: 'https://www.cosmos.esa.int/web/gaia/dr3-do-they-go-boom', dateShown: null, says: '2,612 alerts over 34 months, including 363 microlensing events (Data Release 3).' },
  gaiaDr4Lensing: { publisher: 'ESA', url: 'https://www.cosmos.esa.int/web/gaia/dr4-lensing', dateShown: null, says: 'For 45 pairs of known lensed quasars\' images, the time delay was measured with an uncertainty of less than 20% (Data Release 4; 1,360 microlensing events).' },
  tessMicrolensing: { publisher: 'NASA', url: 'https://science.nasa.gov/missions/tess/nasas-tess-mission-finds-planetary-system-in-new-way/', dateShown: '1 Jul 2026', says: 'TESS\'s denser time coverage showed extra features in the light curve caused by a planet (Gaia23bra b, first flagged by Gaia).' },
  planckLensing: { publisher: 'ESA', url: 'https://sci.esa.int/web/planck/-/51606-gravitational-lensing-of-the-cosmic-microwave-background', dateShown: 'last updated 1 Sep 2019', says: 'Planck enabled cosmologists to measure the gravitational lensing of the CMB over the whole sky for the first time (the page says the site is under review).' },
  webbCoronagraph: { publisher: 'NASA', url: 'https://science.nasa.gov/missions/webb/nasas-webb-images-young-giant-exoplanets-detects-carbon-dioxide/', dateShown: null, says: 'Webb\'s NIRCam coronagraph blocks light from bright stars to reveal otherwise hidden worlds.' },
  hubbleStisCoronagraph: { publisher: 'NASA', url: 'https://science.nasa.gov/asset/webb/debris-disk-around-star-beta-pictoris-hubble/', dateShown: 'updated 28 Aug 2025', says: 'The Beta Pictoris disk, with the star blocked at the centre by a coronagraph aboard Hubble (2012 image, STIS).' },
  hubbleNicmos: { publisher: 'NASA', url: 'https://science.nasa.gov/asset/hubble/nicmos-image-of-hr-8799-planetary-system/', dateShown: '17 Aug 2025', says: 'A mask within the camera (coronagraph) blocks most of the light from the star (HR 8799, taken 1998).' },
  romanCoronagraph: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/coronagraph/', dateShown: null, says: 'Masks, prisms, detectors and self-flexing mirrors built to block out the glare from distant stars; an initial 18-month technology demonstration phase.' },
  romanDirectImaging: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/direct-imaging/', dateShown: null, says: 'Specially designed masks block the glare from host stars; deformable mirrors counteract small imperfections.' },
  webbCoronagraphExplainer: { publisher: 'NASA', url: 'https://science.nasa.gov/blogs/webb/2023/03/24/how-webbs-coronagraphs-reveal-exoplanets-in-the-infrared/', dateShown: '24 Mar 2023', says: 'Webb\'s coronagraphs block the light from a distant star, while allowing the faint planet light through to reach its sensors.' },
  webbExoplanetsExplainer: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/webb/science-overview/science-explainers/how-will-webb-study-exoplanets/', dateShown: 'updated 4 Jun 2026', says: 'Three techniques: transmission spectroscopy (the planet is backlit by its star), phase curves and direct imaging with coronagraphs, which block 99.99999999% of a star\'s light.' },
  webbSpectroscopy101: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/webb/science-overview/science-explainers/spectroscopy-101-types-of-spectra-and-spectroscopy/', dateShown: '9 Sep 2025', says: 'Different materials emit and interact with different wavelengths (colours) of light in different ways, so a spectrum shows what an object is made of.' },
  nasaTransitExplainer: { publisher: 'NASA', url: 'https://science.nasa.gov/exoplanets/whats-a-transit', dateShown: 'updated 8 Nov 2024', says: 'Transits reveal an exoplanet because the planet passing in front of its star ever so slightly dims its light.' },
  webbAmi: { publisher: 'NASA', url: 'https://science.nasa.gov/blogs/webb/2026/08/04/webb-unravels-small-cosmic-details-with-interferometry-observing-mode/', dateShown: '4 Aug 2026', says: 'This mask effectively turns the primary mirror into multiple smaller telescopes; NIRISS has seven hexagonal pinholes.' },
  starshade: { publisher: 'NASA', url: 'https://science.nasa.gov/science-research/science-enabling-technology/technology-highlights/starshade-enable-first-images-earth-sized-exoplanets/', dateShown: null, says: 'The starshade remains in the technology development phase rather than an active mission (an old page; milestones end in 2016).' },
  tessTransit: { publisher: 'NASA', url: 'https://www.nasa.gov/reference/the-transiting-exoplanet-survey-satellite/', dateShown: null, says: 'TESS employs the transit method, which detects planets by identifying periodic dimming of starlight.' },
  romanBulgeTransits: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/galactic-bulge-time-domain-survey/', dateShown: 'updated 23 Aug 2026', says: 'A type of shadow play will reveal 100,000 transiting planets.' },
  webbTransmission: { publisher: 'NASA', url: 'https://science.nasa.gov/missions/webb/nasas-webb-reveals-steamy-atmosphere-of-distant-planet-in-detail', dateShown: '12 Jul 2022', says: 'The most detailed near-infrared transmission spectrum of an exoplanet atmosphere captured to date (WASP-96 b, NIRISS).' },
  hubbleTransmission: { publisher: 'NASA', url: 'https://science.nasa.gov/missions/hubble/hubble-makes-first-direct-measurements-of-atmosphere-on-world-around-another-star', dateShown: null, says: 'Light from the star filtered through the planet\'s atmosphere; STIS found sodium (a 2001 release).' },
  webbPhaseCurve: { publisher: 'NASA', url: 'https://science.nasa.gov/asset/webb/hot-gas-giant-exoplanet-wasp-43-b-miri-phase-curve', dateShown: 'released 30 Apr 2024', says: 'A phase curve includes the entire orbit; over 8,000 measurements in 24 hours with MIRI.' },
  gaiaExoplanets: { publisher: 'ESA', url: 'https://sci.esa.int/web/gaia/-/58788-detecting-exoplanets-with-astrometry', dateShown: null, says: 'It is expected that Gaia will detect some tens of thousands of exoplanets out to 500 parsec by measuring the wobble they cause (an old page; a forecast).' },
  tessEclipseTiming: { publisher: 'NASA', url: 'https://science.nasa.gov/svs/tess-finds-possible-new-worlds-using-stellar-eclipses/', dateShown: null, says: 'Eclipse timing can reveal other unseen masses, such as planets; 1,590 binaries studied, 27 candidates awaiting confirmation.' },
  webbNirspec: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/webb/nirspec/', dateShown: '2 Jun 2025', says: 'Spectra of up to 100 objects at one time; integral-field spectroscopy; fixed slits for a single object.' },
  webbNirspecEsa: { publisher: 'ESA/Webb', url: 'https://esawebb.org/about/general/spectroscopy-with-webb', dateShown: null, says: 'Webb can obtain spectra of up to 200 targets at once.' },
  webbModes: { publisher: 'NASA', url: 'https://science.nasa.gov/asset/webb/spectroscopy-modes-of-webbs-scientific-instruments/', dateShown: null, says: 'Wide-field slitless: NIRCam and NIRISS. Integral field: NIRSpec and MIRI. Slitted: NIRSpec and MIRI.' },
  hubbleInstruments: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/hubble/observatory/design/instruments', dateShown: '9 Sep 2024', says: 'COS focuses exclusively on ultraviolet light; STIS gives high-resolution spectra of resolved objects; the Fine Guidance Sensors precisely measure the relative positions of stars.' },
  euclidInstruments: { publisher: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/Euclid/Euclid_s_instruments', dateShown: null, says: 'Grisms, or grating prisms, disperse light so that the detector can measure the intensity per wavelength of light.' },
  euclidSurvey: { publisher: 'ESA', url: 'https://www.cosmos.esa.int/web/euclid/euclid-survey', dateShown: null, says: 'The Wide Survey will cover at least 14,000 square degrees; weak lensing and galaxy clustering are the two main core cosmology probes.' },
  romanWfi: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/wfi-technical/', dateShown: 'v1.4, March 2026', says: 'A 300-megapixel imaging camera and slitless spectrometer; grism 1.00 to 1.93 micrometres; prism 0.75 to 1.80 micrometres.' },
  gaiaPerformance: { publisher: 'ESA', url: 'https://www.cosmos.esa.int/web/gaia/science-performance', dateShown: null, says: 'RVS resolving power about 11,500 across 845 to 872 nm; BP and RP give low-resolution spectro-photometry.' },
  chandraInstruments: { publisher: 'Chandra X-ray Center', url: 'https://chandra.harvard.edu/about/science_instruments.html', dateShown: 'Oct 2025', says: 'ACIS can make X-ray images and at the same time measure the energy of each incoming X-ray; HETG covers 0.4 to 10 keV and LETG 0.08 to 2 keV.' },
  gaiaParallax: { publisher: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/Gaia/How_does_Gaia_study_the_Milky_Way', dateShown: '15 Aug 2025', says: 'By measuring the parallax angle, astronomers can determine the star\'s distance using simple trigonometry; proper motions of nearby and distant stars.' },
  hubbleCepheids: { publisher: 'NASA', url: 'https://science.nasa.gov/missions/hubble/hubble-space-telescope-begins-to-provide-accurate-distances-to-galaxies', dateShown: null, says: 'Astronomers found a direct link between a Cepheid\'s pulsation rate and its intrinsic brightness.' },
  hubbleConstant: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/', dateShown: '15 Dec 2026', says: 'Hubble observed Cepheid variable stars and Type 1a supernovae that have known brightnesses; parallax is the apparent shift of an object\'s position.' },
  hubbleDeepestView: { publisher: 'NASA', url: 'https://science.nasa.gov/missions/hubble/hubbles-deepest-view-ever-of-the-universe-unveils-earliest-galaxies/', dateShown: '9 Mar 2004', says: 'The ACS picture required exposures over 400 Hubble orbits, and uncovered galaxies at a redshift of 7.' },
  webbRedshift: { publisher: 'NASA', url: 'https://science.nasa.gov/blogs/webb/2023/12/06/measuring-the-distances-to-galaxies-with-space-telescopes/', dateShown: '6 Dec 2023', says: 'Redshift tells us how long the light has spent being stretched to longer wavelengths by the expansion of the universe.' },
  romanDarkEnergy: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/dark-energy/', dateShown: '17 Dec 2026', says: 'Roman will detect vestiges of sound waves, called baryon acoustic oscillations, and thousands of exploding stars called supernovae.' },
  euclidBao: { publisher: 'ESA', url: 'https://sci.esa.int/web/euclid/-/46681-baryonic-acoustic-oscillations-bao', dateShown: '1 Sep 2019', says: 'BAO provide a standard cosmological ruler; one of Euclid\'s two primary probes with weak lensing.' },
  romanPlannedObservations: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/planned-observations/', dateShown: '17 Dec 2026', says: 'Extragalactic sky, about 2000 square degrees; making a 3D map of the universe with hundreds of millions of galaxies.' },
  romanCoreSurveys: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/core-community-surveys/', dateShown: '21 Aug 2026', says: 'Precision measurements of baryon acoustic oscillations and redshift-space distortions in galaxy clustering; the supernova survey probes cosmic acceleration.' },
  gaiaScanning: { publisher: 'ESA', url: 'https://sci.esa.int/web/gaia/-/51976-gaia-scanning-the-sky', dateShown: null, says: 'Spins every six hours; precession of about 63 days; two fields of view separated by a basic angle of 106.5 degrees.' },
  romanGalacticPlane: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/galactic-plane-general-astrophysics-survey/', dateShown: '28 May 2026', says: 'Cross-band proper motion measurements with precision better than 0.5 mas/yr for the brightest sources (a planned target).' },
  tessData: { publisher: 'NASA HEASARC', url: 'https://heasarc.gsfc.nasa.gov/docs/tess/data-products.html', dateShown: null, says: 'Full-frame images every 30 minutes (Cycles 1 and 2), 10 minutes (Cycles 3 and 4) and 200 seconds (Cycles 5+); 2-minute and 20-second targets.' },
  tessFifthYear: { publisher: 'NASA', url: 'https://www.nasa.gov/centers-and-facilities/goddard/nasas-tess-celebrates-fifth-year-scanning-the-sky-for-new-worlds/', dateShown: 'Apr 2023', says: 'TESS has observed hundreds of supernovae and thousands of other candidate transient events (a 2023 snapshot; no count is used).' },
  romanTimeDomain: { publisher: 'NASA', url: 'https://www.nasa.gov/missions/roman-space-telescope/one-survey-by-nasas-roman-could-unveil-100000-cosmic-explosions/', dateShown: '15 Jul 2025', says: 'The same sky region every five days for two years.' },
  tessSeismology: { publisher: 'NASA', url: 'https://science.nasa.gov/universe/exoplanets/symphony-of-stars-the-science-of-stellar-sound-waves/', dateShown: null, says: 'TESS may observe sound waves in up to one million red giants.' },
  romanBulgeTechnical: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/roman-space-telescope/galactic-bulge-time-domain-survey-technical/', dateShown: '26 May 2026', says: 'Asteroseismic masses for over 10,000 evolved stars.' },
  gaiaStarquakes: { publisher: 'ESA', url: 'https://www.cosmos.esa.int/web/gaia/dr3-how-do-they-blink', dateShown: null, says: 'Most stars experience oscillations, often termed starquakes; about 24,376 oscillators in main-sequence stars (seen in Gaia\'s brightness data).' },
  chandraDeepField: { publisher: 'Chandra X-ray Center', url: 'https://chandra.harvard.edu/photo/2017/cdfs/', dateShown: '5 Jan 2017', says: 'Over 7 million seconds of observing time; stacking gave equivalent exposure up to about 8 billion seconds.' },
  planckInstruments: { publisher: 'ESA', url: 'https://www.esa.int/Science_Exploration/Space_Science/Planck/Instruments', dateShown: null, says: 'An array of 22 tuned radio receivers and 52 bolometric detectors, cooled to about one-tenth of a degree above absolute zero.' },
  planckPolarisation: { publisher: 'ESA', url: 'https://sci.esa.int/web/planck/-/34730-instruments', dateShown: 'last update 1 Sep 2019', says: 'A table of polarised-intensity sensitivities for LFI and HFI (no plain sentence).' },
  planckComponents: { publisher: 'ESA Planck Legacy Archive', url: 'https://wiki.cosmos.esa.int/planck-legacy-archive/index.php/CMB_maps', dateShown: null, says: 'Four component-separation methods: Commander, NILC, SEVEM and SMICA.' },
  planckSz: { publisher: 'ESA', url: 'https://sci.esa.int/web/planck/-/48227-hunting-galaxy-clusters-with-planck-the-sz-effect', dateShown: 'updated 1 Sep 2019', says: 'The SZE is a unique tool for detecting galaxy clusters, even at high redshift.' },
  planckDipole: { publisher: 'ESA', url: 'https://sci.esa.int/web/planck/-/56589-planck-2013-results-v', dateShown: '29 Oct 2014', says: 'Calibration is based on a combination of the orbital dipole plus the solar dipole.' },
  chandraMirrors: { publisher: 'Chandra X-ray Center', url: 'https://chandra.harvard.edu/about/telescope_system.html', dateShown: 'revised 13 May 2012', says: 'Four pairs of mirrors; X-rays ricochet off mirrors at a grazing angle.' },
  nasaImagineXray: { publisher: 'NASA Goddard (Imagine the Universe)', url: 'https://imagine.gsfc.nasa.gov/observatories/technology/xray_telescopes1.html', dateShown: '11 Dec 2018', says: 'If an X-ray just barely glances the surface of the mirror it will be reflected; X-ray telescopes nest their mirrors, one inside the other.' },
  chandraBullet: { publisher: 'Chandra X-ray Center', url: 'https://chandra.harvard.edu/photo/2025/bullet/', dateShown: '30 Jun 2025', says: 'The hot gas in each cluster was slowed by a drag force, separating it from the dark matter and the galaxies; mass is mapped by gravitational lensing.' },
  hubbleKilonova: { publisher: 'NASA', url: 'https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-gravity-waves/', dateShown: '3 Jun 2025', says: 'Hubble tracked the kilonova from the 17 Aug 2017 neutron-star merger as it faded over about six days.' },
  webbMirrors: { publisher: 'NASA', url: 'https://www.nasa.gov/universe/aligning-the-primary-mirror-segments-of-nasas-james-webb-space-telescope-with-light/', dateShown: '20 Sep 2017', says: 'Ground interferometry determines the mirror shape; actuators move the segments in steps about 1/10,000th the diameter of a human hair.' },
})

export type SourceKey = keyof typeof SOURCES

// ---- Families, techniques and who uses them ----

export type FamilyId =
  | 'lensing' | 'glare' | 'planets' | 'spectroscopy' | 'distance' | 'motion'
  | 'change' | 'surveys' | 'oldest-light' | 'xray' | 'combining' | 'craft'

export interface Family { id: FamilyId; title: string }

/** The twelve families, in the order of the page. Titles are working names, for the owner's approval with the wording. */
export const FAMILIES: readonly Family[] = [
  { id: 'lensing', title: 'Bending light with gravity' },
  { id: 'glare', title: 'Blocking a star\'s glare' },
  { id: 'planets', title: 'Finding and studying planets' },
  { id: 'spectroscopy', title: 'Splitting light into colours' },
  { id: 'distance', title: 'Measuring distance' },
  { id: 'motion', title: 'Position and motion' },
  { id: 'change', title: 'Watching things change' },
  { id: 'surveys', title: 'Big surveys and deep looks' },
  { id: 'oldest-light', title: 'The oldest light' },
  { id: 'xray', title: 'X-ray tricks' },
  { id: 'combining', title: 'Putting two kinds of evidence together' },
  { id: 'craft', title: 'The craft inside the telescope' },
]

/** 'used': an official page says the telescope does it. 'planned': the page describes a survey or instrument that Roman (in commissioning in December 2026) or another mission is expected to use, or is a forecast. */
export type Stage = 'used' | 'planned'

export interface Use {
  telescope: TelescopeId
  source: SourceKey
  stage: Stage
  /** A caution from the source check that the wording must keep. */
  note?: string
  /** A second page that gives a different figure or a further statement for the same pairing (both are shown, each named). */
  alsoSources?: readonly SourceKey[]
}

export interface Technique {
  id: string
  family: FamilyId
  /** The technique's name, as the pages use it (not learner-facing wording). */
  name: string
  /** True for a card that explains an idea and names no telescope itself (the lensing overview). */
  overview?: true
  uses: readonly Use[]
}

const used = (telescope: TelescopeId, source: SourceKey, note?: string, alsoSources?: readonly SourceKey[]): Use => ({ telescope, source, stage: 'used', ...(note ? { note } : {}), ...(alsoSources ? { alsoSources } : {}) })
const planned = (telescope: TelescopeId, source: SourceKey, note?: string, alsoSources?: readonly SourceKey[]): Use => ({ telescope, source, stage: 'planned', ...(note ? { note } : {}), ...(alsoSources ? { alsoSources } : {}) })

export const TECHNIQUES: readonly Technique[] = [
  // 1. Gravitational lensing
  { id: 'lens-overview', family: 'lensing', name: 'Gravitational lensing: what a lens is', overview: true, uses: [] },
  { id: 'strong-lensing', family: 'lensing', name: 'Strong lensing', uses: [
    used('hubble', 'hubbleLenses'), used('webb', 'webbDeepField'), used('euclid', 'euclidDr1', '15,000 candidates (12 Nov 2026) and 500 in the first 0.04% (21 Apr 2026) are different counts and are never mixed'),
    used('gaia', 'gaiaLensSearch', '381 candidates from 3,760,032 quasar candidates (not 3.7 million lensed quasars); Data Release 4 gives 445 from about 4.5 million'),
    planned('roman', 'romanStrongLenses', 'expected, not found'),
  ] },
  { id: 'weak-lensing', family: 'lensing', name: 'Weak lensing', uses: [
    used('hubble', 'hubbleCosmos', 'the page describes the method without using the words "weak lensing"'), used('webb', 'webbWeakLensing'), used('euclid', 'euclidWeak'), planned('roman', 'romanWeak'),
  ] },
  { id: 'microlensing', family: 'lensing', name: 'Microlensing', uses: [
    used('gaia', 'gaiaAlerts', '363 events in Data Release 3 and 1,360 in Data Release 4 are never mixed'),
    used('tess', 'tessMicrolensing', 'a single planetary system, found because TESS happened to watch the same area; the page says "extra features", not "bump"'),
    planned('roman', 'romanMicrolensing'),
  ] },
  { id: 'astrometric-microlensing', family: 'lensing', name: 'Astrometric microlensing', uses: [used('hubble', 'hubbleStein')] },
  { id: 'cmb-lensing', family: 'lensing', name: 'Lensing of the cosmic microwave background', uses: [used('planck', 'planckLensing', 'the ESA page is from 2019 and says the site is under review; the link is re-tested at build time')] },
  { id: 'time-delays', family: 'lensing', name: 'Time delays and lensed supernovae', uses: [
    used('webb', 'webbH0pe', 'the extract did not show the words "time delay"; the card says only what the page says'), used('gaia', 'gaiaDr4Lensing'),
  ] },

  // 2. Blocking a star's glare
  { id: 'coronagraph', family: 'glare', name: 'Coronagraph', uses: [
    used('webb', 'webbCoronagraph', 'TWA 7 b, found with the MIRI coronagraph, is "likely" a planet: a candidate', ['webbCoronagraphExplainer', 'webbExoplanetsExplainer']),
    used('hubble', 'hubbleStisCoronagraph', 'STIS and NICMOS (retired) are named; no page names an ACS coronagraph'),
    planned('roman', 'romanCoronagraph', 'a technology demonstration'),
  ] },
  { id: 'aperture-masking', family: 'glare', name: 'Aperture-masking interferometry', uses: [used('webb', 'webbAmi', 'seven hexagonal "pinholes"; the page does not say the mode finds planets')] },

  // 3. Finding and studying planets
  { id: 'transit', family: 'planets', name: 'Transit photometry', uses: [used('tess', 'tessTransit', undefined, ['nasaTransitExplainer']), planned('roman', 'romanBulgeTransits', 'an expectation')] },
  { id: 'transmission-spectroscopy', family: 'planets', name: 'Transmission spectroscopy', uses: [used('webb', 'webbTransmission', undefined, ['webbExoplanetsExplainer']), used('hubble', 'hubbleTransmission')] },
  { id: 'phase-curve', family: 'planets', name: 'Emission spectroscopy and phase curves', uses: [used('webb', 'webbPhaseCurve')] },
  { id: 'direct-imaging', family: 'planets', name: 'Direct imaging', uses: [used('webb', 'webbCoronagraph'), used('hubble', 'hubbleNicmos'), planned('roman', 'romanDirectImaging')] },
  { id: 'astrometric-wobble', family: 'planets', name: 'Astrometric wobble', uses: [planned('gaia', 'gaiaExoplanets', 'an old ESA page words it as an expectation, not a result')] },
  { id: 'eclipse-timing', family: 'planets', name: 'Eclipse timing', uses: [used('tess', 'tessEclipseTiming', '27 candidates awaiting confirmation')] },

  // 4. Splitting light into colours
  { id: 'slit-spectroscopy', family: 'spectroscopy', name: 'Slit spectroscopy', uses: [used('webb', 'webbNirspec', undefined, ['webbSpectroscopy101']), used('hubble', 'hubbleInstruments')] },
  { id: 'multi-object-spectroscopy', family: 'spectroscopy', name: 'Multi-object spectroscopy', uses: [used('webb', 'webbNirspec', 'NASA says up to 100 objects and ESA/Webb says up to 200 targets: both are given, each named', ['webbNirspecEsa'])] },
  { id: 'integral-field-spectroscopy', family: 'spectroscopy', name: 'Integral-field spectroscopy', uses: [used('webb', 'webbModes')] },
  { id: 'grism-spectroscopy', family: 'spectroscopy', name: 'Grism spectroscopy', uses: [used('euclid', 'euclidInstruments', 'ESA says "grisms", not "slitless"'), planned('roman', 'romanWfi'), used('webb', 'webbModes')] },
  { id: 'uv-spectroscopy', family: 'spectroscopy', name: 'Ultraviolet spectroscopy', uses: [used('hubble', 'hubbleInstruments')] },
  { id: 'radial-velocity-spectroscopy', family: 'spectroscopy', name: 'Radial-velocity spectroscopy', uses: [used('gaia', 'gaiaPerformance')] },
  { id: 'colour-spectra', family: 'spectroscopy', name: 'Low-resolution colour spectra', uses: [used('gaia', 'gaiaPerformance')] },
  { id: 'x-ray-gratings', family: 'spectroscopy', name: 'X-ray gratings', uses: [used('chandra', 'chandraInstruments')] },
  { id: 'x-ray-ccd-spectroscopy', family: 'spectroscopy', name: 'X-ray imaging spectroscopy', uses: [used('chandra', 'chandraInstruments')] },
  { id: 'prism-spectroscopy', family: 'spectroscopy', name: 'Prism spectroscopy', uses: [planned('roman', 'romanWfi')] },

  // 5. Measuring distance
  { id: 'parallax', family: 'distance', name: 'Parallax', uses: [used('gaia', 'gaiaParallax'), used('hubble', 'hubbleConstant')] },
  { id: 'standard-candles', family: 'distance', name: 'Standard candles and the distance ladder', uses: [used('hubble', 'hubbleConstant', 'the page also names Webb; no quote of what it says there, so Webb is not listed until the page is re-read', ['hubbleCepheids']), planned('roman', 'romanDarkEnergy')] },
  { id: 'redshift', family: 'distance', name: 'Redshift', uses: [used('webb', 'webbRedshift', 'this page does not mention Euclid'), used('hubble', 'hubbleDeepestView')] },
  { id: 'bao', family: 'distance', name: 'Baryon acoustic oscillations', uses: [used('euclid', 'euclidBao'), planned('roman', 'romanDarkEnergy')] },

  // 6. Position and motion
  { id: 'astrometry', family: 'motion', name: 'Astrometry and proper motion', uses: [used('gaia', 'gaiaParallax'), used('hubble', 'hubbleInstruments'), planned('roman', 'romanGalacticPlane', 'a planned precision target')] },
  { id: 'scanning-law', family: 'motion', name: 'Scanning law', uses: [used('gaia', 'gaiaScanning')] },

  // 7. Watching things change
  { id: 'light-curves', family: 'change', name: 'Light curves and sector monitoring', uses: [used('tess', 'tessData')] },
  { id: 'alerts', family: 'change', name: 'Alerts for sudden brightening', uses: [used('gaia', 'gaiaAlerts', 'no page read says alerts continue after observing ended, so the card describes them as used by the mission')] },
  { id: 'transient-surveys', family: 'change', name: 'Supernova and transient surveys', uses: [planned('roman', 'romanTimeDomain'), used('tess', 'tessFifthYear', 'a 2023 snapshot; no count is used')] },
  { id: 'asteroseismology', family: 'change', name: 'Asteroseismology', uses: [used('tess', 'tessSeismology'), planned('roman', 'romanBulgeTechnical'), used('gaia', 'gaiaStarquakes', 'seen in Gaia\'s brightness data; not an aim of the mission')] },

  // 8. Big surveys and deep looks
  { id: 'wide-surveys', family: 'surveys', name: 'Wide surveys', uses: [used('euclid', 'euclidSurvey'), planned('roman', 'romanCoreSurveys', 'two NASA pages give different wide-survey areas (about 2,000 and over 5,000 square degrees, depending on the Wide Tier): each is quoted with its page', ['romanPlannedObservations']), used('gaia', 'gaiaScanning'), used('tess', 'tessData')] },
  { id: 'galaxy-clustering', family: 'surveys', name: 'Galaxy clustering', uses: [used('euclid', 'euclidSurvey'), planned('roman', 'romanCoreSurveys')] },
  { id: 'deep-fields', family: 'surveys', name: 'Deep fields', uses: [used('hubble', 'hubbleDeepestView'), used('webb', 'webbDeepField'), used('chandra', 'chandraDeepField')] },
  { id: 'stacking', family: 'surveys', name: 'Stacking', uses: [used('chandra', 'chandraDeepField')] },
  { id: 'ai-and-volunteers', family: 'surveys', name: 'Machine-learning and volunteer classification', uses: [used('euclid', 'euclidSpaceWarps', '300,000 images pre-selected by AI "will be shown" (future tense); not "narrowed to"')] },

  // 9. The oldest light
  { id: 'microwave-detectors', family: 'oldest-light', name: 'Radiometers and bolometers', uses: [used('planck', 'planckInstruments')] },
  { id: 'polarisation', family: 'oldest-light', name: 'Polarisation mapping', uses: [used('planck', 'planckPolarisation', 'the page is a sensitivity table; no plain-words quote')] },
  { id: 'component-separation', family: 'oldest-light', name: 'Component separation', uses: [used('planck', 'planckComponents')] },
  { id: 'sz-clusters', family: 'oldest-light', name: 'Sunyaev-Zeldovich cluster detection', uses: [used('planck', 'planckSz', 'no count of detections is used: the pages give only an early sample')] },
  { id: 'dipole-calibration', family: 'oldest-light', name: 'Dipole calibration', uses: [used('planck', 'planckDipole')] },

  // 10. X-ray tricks
  { id: 'nested-mirrors', family: 'xray', name: 'Nested X-ray mirrors', uses: [used('chandra', 'chandraMirrors', '"grazing incidence" is NASA Imagine\'s phrase, not the Chandra page\'s', ['nasaImagineXray'])] },

  // 11. Putting two kinds of evidence together
  { id: 'gas-vs-lensing', family: 'combining', name: 'Hot gas against lensing mass', uses: [used('chandra', 'chandraBullet', 'Chandra supplied the hot gas (pink); the page credits Webb for the galaxies and for the dark-matter map (blue), and names no other telescope for it in this image (re-read 2026-12-24)'), used('webb', 'chandraBullet', 'Webb supplied the infrared picture of the galaxies and the dark-matter map; the page says the map is made by studying how background galaxies\' light is warped')] },
  { id: 'multi-messenger', family: 'combining', name: 'Following up a gravitational-wave source', uses: [used('hubble', 'hubbleKilonova', 'the page does not mention lensing; it says the kilonova faded over about six days, observed 22 to 28 August 2017, and gives no first-observation date')] },

  // 12. The craft inside the telescope
  { id: 'mirror-alignment', family: 'craft', name: 'Aligning mirror segments', uses: [used('webb', 'webbMirrors', 'ground interferometry and the actuators only; the page does not describe in-orbit wavefront sensing')] },
  { id: 'deformable-mirrors', family: 'craft', name: 'Deformable mirrors', uses: [planned('roman', 'romanCoronagraph')] },
  { id: 'cooled-detectors', family: 'craft', name: 'Cooled detectors', uses: [used('planck', 'planckInstruments')] },
]

// ---- Left out, and techniques that none of the eight uses ----

export interface OpenItem {
  id: string
  name: string
  /** The telescope or telescopes whose pairing is open, or null where the whole technique is. */
  telescopes: readonly TelescopeId[] | null
  reason: string
}

/** Everything the source check marks OPEN. None of it appears in TECHNIQUES, and none is shown to learners (§29 rule 3(c)). */
export const OPEN_ITEMS: readonly OpenItem[] = [
  { id: 'time-delays', name: 'Hubble: supernova Refsdal time delay', telescopes: ['hubble'], reason: 'No official page read names the instrument or a delay measurement.' },
  { id: 'microlensing', name: 'Euclid and Webb: microlensing', telescopes: ['euclid', 'webb'], reason: 'Webb: not found. Euclid: ESA says only that it will help confirm planets near the Galactic centre.' },
  { id: 'radial-velocity-planets', name: 'Radial velocity as a planet method', telescopes: null, reason: 'No official page says any of the eight does it.' },
  { id: 'quasar-absorption-lines', name: 'Hubble COS: quasar absorption lines', telescopes: ['hubble'], reason: 'No COS-specific page read.' },
  { id: 'photometric-redshifts', name: 'Euclid: photometric redshifts and redshift-space distortions', telescopes: ['euclid'], reason: 'No official page read.' },
  { id: 'redshift', name: 'Euclid and Roman: redshift from spectra', telescopes: ['euclid', 'roman'], reason: 'The pages read name the grisms but not redshift.' },
  { id: 'difference-imaging', name: 'Roman: difference imaging', telescopes: ['roman'], reason: 'Only a technical page names it; no plain explainer.' },
  { id: 'flares', name: 'TESS: flares', telescopes: ['tess'], reason: 'Only a 2020 superflares and habitability page.' },
  { id: 'continuous-clocking', name: 'Chandra: continuous-clocking mode', telescopes: ['chandra'], reason: 'The calibration document could not be read.' },
  { id: 'x-ray-timing', name: 'Chandra: timing and variability', telescopes: ['chandra'], reason: 'Only a 1999 Crab pulsar image page.' },
  { id: 'drizzling', name: 'Hubble: drizzling', telescopes: ['hubble'], reason: 'Seen only in a search snippet.' },
  { id: 'polarimetry', name: 'Hubble and Chandra: polarimetry', telescopes: ['hubble', 'chandra'], reason: 'No official page read.' },
  { id: 'emission-spectroscopy', name: 'Hubble: emission spectroscopy', telescopes: ['hubble'], reason: 'No official page read.' },
  { id: 'sz-cross-check', name: 'Chandra: Sunyaev-Zeldovich cross-check', telescopes: ['chandra'], reason: 'No official page read.' },
  { id: 'standard-candles', name: 'Webb: Cepheids and the distance ladder', telescopes: ['webb'], reason: 'The Hubble-constant page names Webb, but no quote of what it says was read.' },
]

export interface NotUsedItem {
  id: string
  name: string
  /** The page that says so, or null where no page was read (then the item is not shown). */
  source: SourceKey | null
}

/** Techniques that none of the eight uses, for the short "not used by these eight" note. Only an item with a source is shown. */
export const NOT_USED_BY_THE_EIGHT: readonly NotUsedItem[] = [
  { id: 'starshade', name: 'Starshade', source: 'starshade' },
  { id: 'space-interferometry', name: 'Multi-spacecraft space interferometry', source: null },
  { id: 'x-ray-polarimetry', name: 'X-ray polarimetry (a separate mission, IXPE)', source: null },
]

// ---- Lookups the page uses ----

/** The chapter of this group that took each telescope apart (Chapter 9's table). */
export function chapterOf(id: TelescopeId): number {
  const row = MAP_ROWS.find((r) => r.id === id)
  if (!row) throw new Error('Unknown telescope: ' + id)
  return row.chapter
}

export function techniqueById(id: string): Technique {
  const t = TECHNIQUES.find((x) => x.id === id)
  if (!t) throw new Error('Unknown technique: ' + id)
  return t
}

export function techniquesInFamily(family: FamilyId): Technique[] {
  return TECHNIQUES.filter((t) => t.family === family)
}

/** The telescopes that use a technique, in the order of Chapter 9's list (so the cards and the grid list them the same way). */
export function telescopesFor(id: string): TelescopeId[] {
  const t = techniqueById(id)
  return TELESCOPE_IDS.filter((tel) => t.uses.some((u) => u.telescope === tel))
}

export function techniquesFor(telescope: TelescopeId): Technique[] {
  return TECHNIQUES.filter((t) => t.uses.some((u) => u.telescope === telescope))
}

export type GridMark = Stage | null

export interface GridRow {
  id: string
  name: string
  family: FamilyId
  /** One mark per telescope, in `TELESCOPE_IDS` order: 'used', 'planned' or null. */
  marks: GridMark[]
}

/** The "who uses what" grid: a row for every technique that names a telescope. Made from the same list as the cards. */
export function usageGrid(): GridRow[] {
  return TECHNIQUES.filter((t) => !t.overview).map((t) => ({
    id: t.id,
    name: t.name,
    family: t.family,
    marks: TELESCOPE_IDS.map((tel) => t.uses.find((u) => u.telescope === tel)?.stage ?? null),
  }))
}

export function sourceOf(key: SourceKey): Source {
  return SOURCES[key]
}

// ---- Worked numbers for the lensing cards (the owner's rule: every number on the page comes from a module) ----

/** One arcsecond in radians: a degree is pi/180 radians and an arcsecond is 1/3600 of a degree (arithmetic, no source needed). */
export const ARCSECOND_IN_RADIANS = Math.PI / 180 / 3600

/** NASA's page on the white dwarf Stein 2051 B: the background star's light shifted "about 2 milliarcseconds". */
export const STEIN_2051B_SHIFT_MAS = 2

/** The distance at which something of a given width covers a given angle (the small-angle rule: distance = width ÷ angle, with the angle in radians). This page's own sum, used for a daily-life comparison. */
export function distanceForAngleKm(widthCm: number, angleArcsec: number): number {
  return widthCm / 100_000 / (angleArcsec * ARCSECOND_IN_RADIANS)
}

/** The shift of Stein 2051 B as a fraction of an arcsecond (2 milliarcseconds = 0.002 arcsecond). */
export function steinShiftArcsec(): number {
  return STEIN_2051B_SHIFT_MAS / 1000
}

// ---- Worked numbers for the glare and planet cards ----


/** The dip for a Jupiter-size planet in front of a Sun-size star, in percent: Chapter 5's tested sum (about 1.056). */
export function jupiterDipPercent(): number {
  return depthPercent(transitDepth(JUPITER_RADIUS_KM, SUN_RADIUS_KM))
}

/** The dip for an Earth-size planet in front of a Sun-size star, in percent: Chapter 5's tested sum (about 0.0084). */
export function earthDipPercent(): number {
  return depthPercent(transitDepth(EARTH_KM, SUN_RADIUS_KM))
}

/** "Blocks 99.99999999 percent of a star's light" (NASA, Webb coronagraphs) as "one part in every N that gets through", rounded to three figures. This page's own sum. */
export function oneInEveryAfterBlocking(percentBlocked: number): number {
  return Number((1 / ((100 - percentBlocked) / 100)).toPrecision(3))
}

/** NASA's figure for what Webb's coronagraphs block. */
export const WEBB_CORONAGRAPH_BLOCKS_PERCENT = 99.99999999

/** ESA's figure for a Gaia planet search: "out to 500 parsec (around 1600 light-years)". */
export const GAIA_PLANET_SEARCH_PARSEC = 500


// ---- Worked numbers for the distance, motion, change and survey cards ----


/** Chapter 4's rule (shift = 1 ÷ distance in parsecs): the parallax of a star at 10 parsecs, in arcseconds. */
export function parallaxAt10Parsec(): number {
  return parallaxArcsec(10)
}
export { proximaParallaxArcsec }

/** Chapter 6's rule (observed = (1 + z) × emitted) for the hydrogen line at 121.6 nm in a galaxy at redshift 7 (the redshift of NASA's Ultra Deep Field galaxies, 9 Mar 2004): lands at 972.8 nm. */
export const REDSHIFT_OF_HUBBLE_UDF_GALAXIES = 7
export function lymanAlphaLandsAtNm(z: number): number {
  return observedWavelength(121.6, z)
}

/** A light of known brightness looks dimmer as the square of the distance ratio (the inverse-square rule; arithmetic): twice as far is four times dimmer. */
export function dimmerBy(distanceRatio: number): number {
  return distanceRatio * distanceRatio
}

/** Gaia: spins every 6 hours and precesses in about 63 days (ESA). */
export const GAIA_SPIN_HOURS = 6
export const GAIA_PRECESSION_DAYS = 63
export function gaiaSpinsPerDay(): number {
  return 24 / GAIA_SPIN_HOURS
}
export function gaiaPrecessionsPerYear(): number {
  return 365 / GAIA_PRECESSION_DAYS
}

/** TESS: NASA says a sector is stared at for at least 27 days, and full-frame pictures come every 200 seconds in Cycles 5 and later. This page's own sum for how many pictures that makes. */
export const TESS_SECTOR_DAYS = 27
export const TESS_FFI_SECONDS = 200
export function framesInSector(days: number = TESS_SECTOR_DAYS, cadenceSeconds: number = TESS_FFI_SECONDS): number {
  return (days * 86_400) / cadenceSeconds
}

/** Roman's supernova survey: the same sky region every 5 days for 2 years (NASA). This page's own sum for the number of visits. */
export const ROMAN_SURVEY_DAYS = 2 * 365
export const ROMAN_SURVEY_CADENCE_DAYS = 5
export function romanVisits(): number {
  return ROMAN_SURVEY_DAYS / ROMAN_SURVEY_CADENCE_DAYS
}

/** Euclid's planned Wide Survey, "at least 14,000 square degrees" (ESA), as a share of the whole sky (Chapter 7's sum: 33.9 percent). */
export const EUCLID_WIDE_SURVEY_DEG2 = 14_000
export function euclidWideSurveySharePercent(): number {
  return sharePercent(EUCLID_WIDE_SURVEY_DEG2)
}

/** Chandra's deep field: "over 7 million seconds" and stacking "up to about 8 billion seconds, equivalent to about 260 years" (Chandra, 5 Jan 2017). */
export const CHANDRA_DEEP_FIELD_SECONDS = 7_000_000
export const CHANDRA_STACKED_SECONDS = 8_000_000_000
export const CHANDRA_PAGE_STACKED_YEARS = 260
export function secondsToDays(seconds: number): number {
  return seconds / 86_400
}
export function secondsToYears(seconds: number): number {
  return seconds / (365.25 * 86_400)
}

/** A milliarcsecond is a thousandth of an arcsecond (arithmetic). NASA's planned precision for Roman's Galactic Plane star motions: "better than 0.5 mas/yr" for the brightest sources. */
export function masToArcsec(mas: number): number {
  return mas / 1000
}
export const ROMAN_PROPER_MOTION_MAS_PER_YEAR = 0.5


// ---- Worked numbers for the oldest-light, X-ray, combining and craft cards ----


/** Chapter 3's figures for Planck's two instruments (ESA): LFI 22 receivers over 27 to 77 GHz; HFI 52 bolometers over 84 GHz to 1 THz. */
export const PLANCK_LFI = PLANCK_TECH.lfi
export const PLANCK_HFI = PLANCK_TECH.hfi

/** The cooled detectors: about 0.1 kelvin, which is 0.1 above absolute zero, in degrees Celsius (this page's own sum: 0.1 - 273.15). */
export function planckDetectorCelsius(): number {
  return HFI_DETECTOR_K - WATER_FREEZES_K
}

/** How many times colder the detectors are than the 2.725 K sky (Chapter 3's sum: 27.25). */
export function planckDetectorTimesColder(): number {
  return timesColderThanSky(HFI_DETECTOR_K, AFTERGLOW_K)
}

/** The size of the sky's fluctuations, in millionths of a degree, for one part in 100,000 of 2.725 K (Chapter 3's sum: 27.25). ESA says "millionths of a degree". */
export function planckFluctuationMicroK(): number {
  return fluctuationMicroK()
}

/** ESA: for the Sunyaev-Zeldovich effect, the transition between fainter and brighter corresponds to 217 GHz. */
export const SZ_TRANSITION_GHZ = 217

/** The Sun-motion dipole in thousandths of a degree: 2.725 K ÷ about 810 (the dipole module's figure used in the cosmic microwave background chapter); ESA says "a few mK". */
export function solarDipoleMilliK(): number {
  return (AFTERGLOW_K / dipoleOneInParts()) * 1000
}
