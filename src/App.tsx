import { useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import { Welcome } from './components/Welcome'
import { HubbleTensionExperiment } from './components/HubbleTensionExperiment'
import { EvolvingDarkEnergyExperiment } from './components/EvolvingDarkEnergyExperiment'
import { LumpinessExperiment } from './components/LumpinessExperiment'
import { NeutrinoMassExperiment } from './components/NeutrinoMassExperiment'
import { EarliestGalaxiesExperiment } from './components/EarliestGalaxiesExperiment'
import { DarkMatterSearchesExperiment } from './components/DarkMatterSearchesExperiment'
import { WideBinariesExperiment } from './components/WideBinariesExperiment'
import { AntimatterGravityExperiment } from './components/AntimatterGravityExperiment'
import { ClockHeightExperiment } from './components/ClockHeightExperiment'
import { LunarClocksExperiment } from './components/LunarClocksExperiment'
import { FastestSpacecraftExperiment } from './components/FastestSpacecraftExperiment'
import { BetelgeuseCompanionExperiment } from './components/BetelgeuseCompanionExperiment'
import { CatchingASupernovaExperiment } from './components/CatchingASupernovaExperiment'
import { WhiteDwarfExplosionExperiment } from './components/WhiteDwarfExplosionExperiment'
import { NeutronStarSizeExperiment } from './components/NeutronStarSizeExperiment'
import { FailedSupernovaExperiment } from './components/FailedSupernovaExperiment'
import { HorizonAreaLawExperiment } from './components/HorizonAreaLawExperiment'
import { BlackHoleRingdownExperiment } from './components/BlackHoleRingdownExperiment'
import { HeaviestMergerExperiment } from './components/HeaviestMergerExperiment'
import { BlackHoleShadowExperiment } from './components/BlackHoleShadowExperiment'
import { PulsarTimingBackgroundExperiment } from './components/PulsarTimingBackgroundExperiment'
import { BlackHoleGrowthExperiment } from './components/BlackHoleGrowthExperiment'
import { InterstellarVisitorExperiment } from './components/InterstellarVisitorExperiment'
import { LocalGroupCollisionExperiment } from './components/LocalGroupCollisionExperiment'
import { WormholeExperiment } from './components/WormholeExperiment'
import { TimeTravelExperiment } from './components/TimeTravelExperiment'
import { AddingSpeedsExperiment } from './components/AddingSpeedsExperiment'
import { MuonLifetimeExperiment } from './components/MuonLifetimeExperiment'
import { SunDelayExperiment } from './components/SunDelayExperiment'
import { EarlyUniverseRecipeExperiment } from './components/EarlyUniverseRecipeExperiment'
import { MicrowaveDipoleExperiment } from './components/MicrowaveDipoleExperiment'
import { tutorFigures as sdTutorFigures } from './physics/sunDelay'
import { HELIUM_TO_HYDROGEN_WEIGHT as erHeliumWeight, tutorFigures as erTutorFigures } from './physics/earlyUniverseRecipe'
import { MICROWAVE_TEMPERATURE_K as mdAverage, PLANCK_DIPOLE_AMPLITUDE_UK as mdAmplitude, QUASAR_COUNT as mdQuasarCount, QUASAR_SIGNIFICANCE as mdSigma, tutorFigures as mdTutorFigures } from './physics/microwaveDipole'
import {
  APPROACH_SPEED_KM_S as lgApproach,
  MERGER_DISTANCE_KPC as lgRing,
  PUBLISHED_2025 as lg2025,
  PUBLISHED_2026 as lg2026,
  SIDEWAYS_SPEED_2025_KM_S as lgSideways2025,
  SIDEWAYS_SPEED_2026_KM_S as lgSideways2026,
  distanceKpc as lgDistance,
  orbit as lgOrbit,
  resultsCheckUp as lgCheckUp,
  tutorFigures as lgTutorFigures,
  TOTAL_MASS as lgMass,
} from './physics/localGroupCollision'
import { resultsCheckUp as whCheckUp, tutorFigures as whTutorFigures, ECHO_SEARCHES as whEchoSearches } from './physics/wormholes'
import {
  MOUNT_BETA as mlBeta,
  MOUNT_HEIGHT_M as mlHeight,
  REST_LIFETIME_US as mlRest,
  lightDistanceInOneLifetimeM as mlLightMetres,
  resultsCheckUp as mlCheckUp,
  tutorFigures as mlTutorFigures,
} from './physics/muonLifetime'
import { resultsCheckUp as asCheckUp, tutorFigures as asTutorFigures, pionWorked as asPionWorked, pictureOne as asPictureOne } from './physics/addingSpeeds'
import { resultsCheckUp as ttCheckUp, exampleSteps as ttSteps, tutorFigures as ttTutorFigures, friendlyDuration as ttDuration } from './physics/timeTravel'
import { exampleSteps as visitorSteps, knownObjects as visitorKnown, pictureTwo as visitorPictureTwo, resultsCheckUp as visitorCheckUp } from './physics/interstellarVisitor'
import { nonSpinningEfficiency as growthLowEfficiency, objectMassSolar as growthObjectMass, pictureOne as growthPictureOne, pictureTwo as growthPictureTwo, settingsGrid as growthGrid } from './physics/blackHoleGrowth'
import { exampleSteps as pulsarSteps, hellingsDownsRows, pictureOne as pulsarPictureOne, pictureTwo as pulsarPictureTwo, resultsCheckUp as pulsarCheckUp } from './physics/pulsarTimingBackground'
import { checkUpRows, distanceRatio, fromMassRows, massRatio as shadowMassRatio, rangeRows, ratioRow } from './physics/blackHoleShadow'
import { climbFacts, exampleMerger, GAP_MEASURED_LOW_SOLAR, GAP_THEORY_SOLAR, GW231123, massRuler, ORIGIN_FIGURES, spinPicture } from './physics/heaviestMerger'
import { RINGDOWN_CONFIDENCE } from './physics/blackHoleRingdownGuide'
import { checkUp as ringdownCheckUp, FASTER_SPIN, GW250114_RINGDOWN, pitchGuessResult, ringingWorked, SECOND_TONE_SIGNIFICANCE } from './physics/blackHoleRingdown'
import { NEUTRON_STAR_DATA, predictionOneReal, runNeutronStarSize, surfaceMinutesPerDistantHour } from './physics/neutronStarSize'
import { FAILED_SUPERNOVA_DATA, runCheckUp, SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES } from './physics/failedSupernova'
import { areaScalingWorked, checkUp as areaLawCheckUp, GW250114, massPicture } from './physics/horizonAreaLaw'
import { Experiment1 } from './components/Experiment1'
import { Experiment2 } from './components/Experiment2'
import { Experiment3 } from './components/Experiment3'
import { Experiment4 } from './components/Experiment4'
import { Experiment5 } from './components/Experiment5'
import { Experiment6 } from './components/Experiment6'
import { Experiment7 } from './components/Experiment7'
import { Experiment8 } from './components/Experiment8'
import { Experiment9 } from './components/Experiment9'
import { Experiment10 } from './components/Experiment10'
import { Experiment11 } from './components/Experiment11'
import { EquivalencePrincipleExperiment } from './components/EquivalencePrincipleExperiment'
import { GravitationalTimeDilationExperiment } from './components/GravitationalTimeDilationExperiment'
import { TidalEffectExperiment } from './components/TidalEffectExperiment'
import { CurvedSpacetimeExperiment } from './components/CurvedSpacetimeExperiment'
import { SpacetimeCurvatureSourceExperiment } from './components/SpacetimeCurvatureSourceExperiment'
import { OrbitExperiment } from './components/OrbitExperiment'
import { BlackHoleExperiment } from './components/BlackHoleExperiment'
import { LightBendingExperiment } from './components/LightBendingExperiment'
import { GpsTimeDilationExperiment } from './components/GpsTimeDilationExperiment'
import { GravitationalWaveExperiment } from './components/GravitationalWaveExperiment'
import { GravitationalWaveChirpExperiment } from './components/GravitationalWaveChirpExperiment'
import { GravitationalWaveEnergyExperiment } from './components/GravitationalWaveEnergyExperiment'
import { GravitationalWaveRealEventsExperiment } from './components/GravitationalWaveRealEventsExperiment'
import { GravitationalWaveRedshiftExperiment } from './components/GravitationalWaveRedshiftExperiment'
import { GravitationalWaveTriangulationExperiment } from './components/GravitationalWaveTriangulationExperiment'
import { GravitationalWaveStandardSirenExperiment } from './components/GravitationalWaveStandardSirenExperiment'
import { HubblesLawExperiment } from './components/HubblesLawExperiment'
import { BigBangExperiment } from './components/BigBangExperiment'
import { CosmicMicrowaveBackgroundExperiment } from './components/CosmicMicrowaveBackgroundExperiment'
import { DarkMatterExperiment } from './components/DarkMatterExperiment'
import { DarkEnergyExperiment } from './components/DarkEnergyExperiment'
import { UniverseAgeExperiment } from './components/UniverseAgeExperiment'
import { GravitationalLensingExperiment } from './components/GravitationalLensingExperiment'
import { ObservableUniverseExperiment } from './components/ObservableUniverseExperiment'
import { StructureFormationExperiment } from './components/StructureFormationExperiment'
import { FateOfTheUniverseExperiment } from './components/FateOfTheUniverseExperiment'
import { BlackHoleSizeExperiment } from './components/BlackHoleSizeExperiment'
import { TimeNearBlackHoleExperiment } from './components/TimeNearBlackHoleExperiment'
import { OrbitsNearBlackHoleExperiment } from './components/OrbitsNearBlackHoleExperiment'
import { LightNearBlackHoleExperiment } from './components/LightNearBlackHoleExperiment'
import { FallingInExperiment } from './components/FallingInExperiment'
import { SeeingTheFallExperiment } from './components/SeeingTheFallExperiment'
import { ColorOfTheFallExperiment } from './components/ColorOfTheFallExperiment'
import { SpinningBlackHoleExperiment } from './components/SpinningBlackHoleExperiment'
import { BlackHoleFormationExperiment } from './components/BlackHoleFormationExperiment'
import { HawkingRadiationExperiment } from './components/HawkingRadiationExperiment'
import { QuasarBrightnessExperiment } from './components/QuasarBrightnessExperiment'
import { SpacetimeIntervalExperiment } from './components/SpacetimeIntervalExperiment'
import { LightConesExperiment } from './components/LightConesExperiment'
import { CauseBeforeEffectExperiment } from './components/CauseBeforeEffectExperiment'
import { SeeingThePastExperiment } from './components/SeeingThePastExperiment'
import { EnergyMomentumExperiment } from './components/EnergyMomentumExperiment'
import { MakingNewParticlesExperiment } from './components/MakingNewParticlesExperiment'
import { AberrationExperiment } from './components/AberrationExperiment'
import { DopplerShiftExperiment } from './components/DopplerShiftExperiment'
import { TravelerSkyExperiment } from './components/TravelerSkyExperiment'
import { RotatedObjectExperiment } from './components/RotatedObjectExperiment'
import { ProjectConclusion } from './components/ProjectConclusion'
import { WhyGoToSpaceExperiment } from './components/WhyGoToSpaceExperiment'
import { HubbleChapterExperiment } from './components/HubbleChapterExperiment'
import { hubbleNumbers, widerMirror } from './physics/hubbleChapter'
import { ChandraChapterExperiment } from './components/ChandraChapterExperiment'
import { chandraNumbers, visibleLightEnergyKeV } from './physics/chandraChapter'
import { PlanckChapterExperiment } from './components/PlanckChapterExperiment'
import { planckNumbers } from './physics/planckChapter'
import { GaiaChapterExperiment } from './components/GaiaChapterExperiment'
import { gaiaNumbers } from './physics/gaiaChapter'
import { TessChapterExperiment } from './components/TessChapterExperiment'
import { tessNumbers } from './physics/tessChapter'
import { WebbChapterExperiment } from './components/WebbChapterExperiment'
import { webbNumbers } from './physics/webbChapter'
import { EuclidChapterExperiment } from './components/EuclidChapterExperiment'
import { RomanChapterExperiment } from './components/RomanChapterExperiment'
import { ToolboxChapter } from './components/ToolboxChapter'
import { euclidNumbers } from './physics/euclidChapter'
import { cameraFieldDeg2, romanNumbers, WFI } from './physics/romanChapter'
import { bandShareThrough } from './physics/whyGoToSpace'

interface Chapter {
  title: string
  // The named group of experiments this chapter belongs to; shown once as the page heading.
  group: string
  Component: ComponentType<{ onComplete?: () => void; onTutorComplete?: () => void }>
  // Shown below the experiment once the learner has run it and finished the tutor's questions.
  learned: string
  next: string
}

// The order groups appear in the sidebar. A group with no chapters yet (its next
// experiment's specification not yet approved) still gets a heading, so the learner can see
// what's coming, but no chapter list beneath it.
const groupOrder = [
  'Relativity of Time and Motion',
  'Our Eyes in Space',
  'Gravity and Curved Spacetime',
  'Gravitational Waves',
  'Cosmology',
  'Black Holes and Strong Gravity',
  'Spacetime Geometry: What Is Real, What Is Seen',
  'Evidence and Imagination: What Has Been Tested, What Has Not',
  'Cosmic Horizons',
]

// A one-sentence overview of a group, shown under its title on every chapter page of that group. Only groups that have one
// are listed. Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1), including the last clause, "and how one might
// end", which was added for Experiment 10 (Hawking radiation). It names only what is built.
const groupOverviews: Record<string, string> = {
  // DRAFT wording of 2026-12-20, for the owner's approval (CLAUDE.md §28.1). Names only what is built: Chapter 0.
  'Our Eyes in Space':
    'This group looks at the telescopes in space behind many of the results in this project, and why they have to be up there. It starts with the air itself: which kinds of light it lets through to the ground.',
  'Evidence and Imagination: What Has Been Tested, What Has Not':
    'This group asks what has been tested in relativity and cosmology and what has not: real measurements of effects the theories predict, and ideas that the mathematics allows but that nobody has seen. Each experiment says how settled its result is, as of December 2026.',
  'Black Holes and Strong Gravity':
    'This group follows black holes from several sides: how small something must be to become one, what happens to time, orbits, light and a falling traveler near one, what spin changes, where black holes come from, how one might end, and how one that is fed gas can outshine a whole galaxy.',
  'Cosmic Horizons':
    'This group follows recent results that are still being tested: where measurements disagree, where something unexpected has been seen, and what a result must show before it counts as a discovery. Each experiment says how settled its result is, and the month its sources were last checked (October, November or December 2026).',
}

// The chapter summary of Our Eyes in Space, Chapter 0 (DRAFT of 2026-12-20, for the owner's approval; shown only after the tutor's explanation, which is built in a later step). Every number is
// read from the physics module (src/physics/whyGoToSpace.ts), so the text cannot drift from the page.
function whyGoToSpaceSummary(): string {
  const pct = (x: number) => `${Math.round(x * 100)} percent`
  return (
    `The air does not treat every kind of light the same way. On a clear day at sea level, NASA’s picture shows that visible light mostly gets through (${pct(bandShareThrough('visible'))} of its wavelengths), while X-rays, ultraviolet and gamma rays are mostly blocked ` +
    `(${pct(bandShareThrough('xray'))} and ${pct(bandShareThrough('ultraviolet'))} of X-ray and ultraviolet wavelengths get through; gamma rays are blocked by NASA’s own statement). Infrared (${pct(bandShareThrough('infrared'))}), microwaves (${pct(bandShareThrough('microwave'))}) and ` +
    `long radio waves (${pct(bandShareThrough('radio'))} of the radio band, which here runs to 1 kilometre) get through only in stretches. That is one reason telescopes that look at the blocked kinds of light have to fly above the air. The picture is an illustration, so every number is approximate, ` +
    `and it is for one clear day at sea level. Blur and city lights are two more reasons NASA gives, and they are not modelled here.`
  )
}

// The chapter summary of Our Eyes in Space, Chapter 1 (Hubble) (DRAFT of 2026-12-21, for the owner's approval; shown only after the tutor's explanation, which is built in a later step). Every number is read from
// the physics module (src/physics/hubbleChapter.ts), so the text cannot drift from the page.
function hubbleChapterSummary(): string {
  const n = hubbleNumbers()
  const w = widerMirror(4)
  const commas = (x: number) => Math.round(x).toLocaleString('en-US')
  return (
    `Hubble’s mirror is 2.4 metres across and a dark-adapted eye’s pupil about 7 millimetres, so by area the mirror gathers about ${commas(n.lightRatio)} times as much light as an eye. NASA’s page says ${commas(n.lightRatioNasa)} and does not say how it got that number; it would need a pupil ` +
    `${Math.round(n.pupilNasaImpliesM * 1000)} millimetres across. For sharpness, the spreading of light waves limits a 2.4-metre mirror to about ${n.diffractionArcsec.toFixed(3)} arcseconds in visible light (NASA says ${n.nasaResolutionArcsec}), while the air limits a telescope on the ground to about ${n.groundArcsec}, so Hubble can ` +
    `separate details about ${Math.round(n.sharpnessCalculated)} times finer. A mirror four times wider would gather ${w.lightFactor} times as much light and, above the air, see ${w.finerFactor} times finer; on the ground the air’s blur would still set the limit. The pupil, the formula and the ground’s blur each rest on a weaker source ` +
    `than NASA’s own pages, and two of NASA’s own figures do not match arithmetic, so each number is approximate.`
  )
}

// The chapter summary of Our Eyes in Space, Chapter 2 (Chandra) (DRAFT of 2026-12-21, for the owner's approval; shown only after the tutor's explanation). Every number is read from
// the physics module (src/physics/chandraChapter.ts), so the text cannot drift from the page.
function chandraChapterSummary(): string {
  const n = chandraNumbers()
  return (
    `Gas at 50 million degrees gives photons of about kT, which is ${n.clusterEnergyKeV.toFixed(2)} keV: about ${Math.round(n.clusterEnergyKeV / visibleLightEnergyKeV()).toLocaleString('en-US')} times the energy of a photon of green light, which is why very hot gas shows up in X-rays. That link is a rule of thumb that this page worked out, not a figure that an official page states. ` +
    `X-rays go into an ordinary mirror like bullets into a wall and bounce only at a glancing angle, so Chandra’s mirrors are nested barrels: the outermost meets the X-rays at about ${n.outerShellAngleDeg.toFixed(3)} degrees, about ${Math.round(n.headOnRatio)} times shallower than head-on, by a rule of thumb that is an approximation.`
  )
}

// The chapter summary of Our Eyes in Space, Chapter 3 (Planck) (DRAFT of 2026-12-21, for the owner's approval; shown only after the tutor's explanation). Every number is read from
// the physics module (src/physics/planckChapter.ts), so the text cannot drift from the page.
function planckChapterSummary(): string {
  const n = planckNumbers()
  return (
    `The sky’s afterglow is at ${n.afterglowK} K, measured by COBE, and a glow that cold is brightest at waves about ${n.peakWavelengthMm.toFixed(2)} mm long (Wien’s law, worked out here): microwaves, which is what Planck’s instruments were built to see. Planck measured the tiny differences across the sky, about 1 part in 100,000, not the temperature itself. ` +
    `A detector that senses heat must be colder than what it measures, or its own glow would drown the signal; Planck’s High Frequency Instrument ran at ${n.detectorK} K, about ${Math.round(n.detectorTimesColder)} times colder than the afterglow itself.`
  )
}

// The chapter summary of Our Eyes in Space, Chapter 4 (Gaia) (DRAFT of 2026-12-22, for the owner's approval; shown only after the tutor's explanation). Every number is read from
// the physics module (src/physics/gaiaChapter.ts), so the text cannot drift from the page.
function gaiaChapterSummary(): string {
  const n = gaiaNumbers()
  return (
    `A nearby star seems to shift against the far-away stars as Earth goes round the Sun, the same trick as your finger and two eyes. A star ${n.guessStarParsec} parsecs away (${n.guessStarLightYears.toFixed(1)} light-years) shifts by ${n.shiftArcsec} arcsecond, and even the nearest star, Proxima Centauri, shifts by only about ${n.proximaShiftArcsec.toFixed(2)} arcsecond (calculated here: shift = 1 ÷ distance in parsecs, which follows from ESA’s definition of the parsec). ` +
    `A shift as small as the ${n.factsheetErrorMicroArcsec} microarcseconds that ESA’s factsheet gives for Gaia’s faint stars belongs to a star about ${Math.round(n.reachLightYears / 1000)},000 light-years away, but at that edge the error is as big as the shift, so a useful distance needs a shift well above the error.`
  )
}

// The chapter summary of Our Eyes in Space, Chapter 5 (TESS) (DRAFT of 2026-12-22, for the owner's approval; shown only after the tutor's explanation). Every number is read from
// the physics module (src/physics/tessChapter.ts), so the text cannot drift from the page.
function tessChapterSummary(): string {
  const n = tessNumbers()
  return (
    `A planet that crosses in front of its star blocks the part of the star’s face that it covers, so the dip is the ratio of the two discs’ areas, the radii squared (worded by the NASA Exoplanet Archive and ESA; the sums here are this page’s own). A Jupiter-size planet in front of a Sun-size star blocks ${n.jupiterPercent.toFixed(2)} percent of its light, and an Earth-size one only ${n.earthPercent.toFixed(4)} percent (${Math.round(n.earthPpm)} parts per million), about ${Math.round(n.jupiterOverEarth)} times less. ` +
    `A dip tells the planet’s size, not its weight, and a candidate has to be followed up before it is called a planet.`
  )
}

// The chapter summary of Our Eyes in Space, Chapter 6 (Webb) (DRAFT of 2026-12-23, for the owner's approval; shown only after the tutor's explanation). Every number is read from
// the physics module (src/physics/webbChapter.ts), so the text cannot drift from the page.
function webbChapterSummary(): string {
  const n = webbNumbers()
  return (
    `Light that travels through expanding space is stretched: a wave arrives (1 + z) times longer than it left, where z is the galaxy’s redshift (this page’s own working from the definition; no agency page states it). For MoM-z14, at z = ${n.z}, every wave is stretched ${n.stretch.toFixed(2)} times, so green light of 550 nm arrives at ${n.green.observedUm.toFixed(2)} micrometres and ultraviolet light of 121.6 nm at ${n.ultraviolet.observedUm.toFixed(2)} micrometres. ` +
    `That is why Webb looks in the infrared, and why it has to be kept very cold.`
  )
}

// The chapter summary of Our Eyes in Space, Chapter 7 (Euclid) (DRAFT of 2026-12-23, for the owner's approval; shown only after the tutor's explanation). Every number is read from
// the physics module (src/physics/euclidChapter.ts), so the text cannot drift from the page.
function euclidChapterSummary(): string {
  const n = euclidNumbers()
  return (
    `A survey lays one picture beside another until a share of the sky is covered. The whole sky is about ${Math.round(n.skyDeg2).toLocaleString('en-US')} square degrees (this page’s own sum), so Euclid’s planned ${n.surveyDeg2.toLocaleString('en-US')} square degrees is ${n.surveyPercent.toFixed(1)} percent of it, a little more than a third. ` +
    `The first big release, of about ${n.releaseDeg2.toLocaleString('en-US')} square degrees, would take about ${Math.round(n.releaseMoons).toLocaleString('en-US')} full Moons to cover (ESA says 9,500). Euclid sees a wide field and, ESA says, fewer fine details than Hubble: a wide survey is how a question about dark matter and dark energy, found only by statistics over very many galaxies, can be asked.`
  )
}

// The chapter summary of Our Eyes in Space, Chapter 8 (Roman) (DRAFT of 2026-12-23, for the owner's approval; shown only after the tutor's explanation). Every number is read from
// the physics module (src/physics/romanChapter.ts), so the text cannot drift from the page.
function romanChapterSummary(): string {
  const n = romanNumbers()
  return (
    `A camera's field of view is its number of detectors times the square of the pixels on a side, times the square of each pixel's width on the sky. Roman's camera has 18 detectors of 4,096 by 4,096 pixels, each pixel 0.11 arcsecond wide, so it sees ${cameraFieldDeg2(WFI.detectors, WFI.pixelsPerSide, WFI.pixelScaleArcsec).toFixed(3)} square degrees at once, about ${Math.round(n.fieldRatio)} times Hubble's infrared camera's field (this page's own calculation). ` +
    `It has about ${Math.round(n.pixelRatio)} times as many pixels, but each pixel is a little larger on the sky, which is why it sees a wide view and not a finer one.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 15 (wording approved by the owner on 2026-10-24). Every number is read from the experiment's physics module, so the
// text cannot drift from the page.
function neutronStarSummary(): string {
  const r = runNeutronStarSize()
  const q = predictionOneReal()
  const d = NEUTRON_STAR_DATA
  const minutes = surfaceMinutesPerDistantHour(r.massSolar, r.radiusKm)
  // "about 20 percent": the slowdown (20.5) to the nearest 5, as in the approved wording.
  return (
    `A neutron star is tiny and very dense. The one NICER measured has a radius of ${r.radiusKm} km (give or take about 1 km) and a weight of ${r.massSolar} Suns: more than the Sun’s weight ` +
    `squeezed into the size of a city. It is only ${r.ratio.toFixed(2)} times wider than a black hole of its own weight would be (${r.radiusKm} km compared with ${r.blackHoleRadiusKm.toFixed(2)} km), ` +
    `and a black hole would be exactly 1. So a neutron star is close to being a black hole, but it is not one. Even a ${q.massSolar}-Sun star squeezed to ${q.radiusKm} km would still be ` +
    `${q.ratio.toFixed(2)} times wider than its black-hole size. Gravity at the surface is about 100 billion times the Earth’s, and a clock there runs about ` +
    `${Math.round((r.clockSlowerPercent ?? 0) / 5) * 5} percent slow, counting about ${(minutes ?? 0).toFixed(1)} minutes in an hour. These two figures are calculated here, not measured. NICER found the size by ` +
    `watching X-ray pulses from hot spots as the star spins, like a lighthouse. Two things are still open: how heavy a neutron star can be before it collapses (one 2026 estimate is ` +
    `${d.maximumMassEstimateRangeSolar[0]} to ${d.maximumMassEstimateRangeSolar[1]} Suns, and it depends on assumptions), and what the heavier object in GW230529 is, a neutron star or a black hole.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 17 (DRAFT wording, for the owner's approval). Every number is read from the experiment's physics module, so the text cannot
// drift from the page.
function failedSupernovaSummary(): string {
  const c = runCheckUp()
  const d = FAILED_SUPERNOVA_DATA
  const thousands = (n: number) => Math.round(n).toLocaleString('en-US')
  return (
    `Can a star’s core collapse and nothing bright happen? The star M31-2014-DS1, in the Andromeda galaxy, brightened a little in infrared light from 2014, then faded in visible light by ` +
    `more than ${thousands(c.visibleFadeFactor)} times, and no bright supernova was seen. That part is strong evidence. The discovery team estimates that the star weighed about ${c.starSolar} Suns at the ` +
    `end of its life and that at most about ${c.thrownOffSolar} Sun was thrown off, so about ${c.remnantSolar.toFixed(1)} Suns (${c.collapsedPercent.toFixed(0)} percent) stayed collapsed. That is ${c.overEstimateTop.toFixed(1)} times the top of one estimate ` +
    `of the most a neutron star can weigh (${d.maximumMassEstimateRangeSolar[1]} Suns) and above the ${SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES.toFixed(1)} Suns above which nothing known can hold a core up, so by those limits it would be a black hole. ` +
    `The push that followed the collapse was only 1 in ${thousands(c.pushOneIn.lowOneIn)} to 1 in ${thousands(c.pushOneIn.highOneIn)} of a typical supernova’s, too weak to throw the outer layers out, and with too little push there is no flash. ` +
    `What the object is, is contested: the discovery team says a black hole hidden in dust, and two other 2026 papers read it as two stars that merged. X-rays, which the discovery team expects in about ` +
    `${d.xrayWaitYears} years, and later infrared pictures could help settle it. How often massive stars end this way is open: one survey found ${c.failedRange.central.toFixed(0)} in every 100, but the range is ` +
    `${c.failedRange.low.toFixed(0)} to ${c.failedRange.high.toFixed(0)}, because it rests on one clearly detected failed supernova. The weights and the push are estimates from a model, not measurements.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 18 (DRAFT wording, for the owner's approval). Every number is read from the experiment's physics module, so the text cannot
// drift from the page.
function horizonAreaLawSummary(): string {
  const c = areaLawCheckUp()
  const m = massPicture()
  const w = areaScalingWorked()
  const thousands = (n: number) => Math.round(n).toLocaleString('en-US')
  return (
    `Does a black hole’s surface area ever shrink? In ${GW250114.detected.slice(3)} the LIGO detectors recorded GW250114, the clearest gravitational-wave signal so far, from two black holes of ` +
    `${m.massesBeforeSolar[0]} and ${m.massesBeforeSolar[1]} Suns that merged into one of ${m.massAfterSolar} Suns. About ${m.radiatedSolar.toFixed(1)} Suns’ worth of energy (${c.mass.lessByPercent.toFixed(1)} percent of the mass) ` +
    `left as gravitational waves, so the new black hole was lighter. But its horizon area was larger: ${thousands(c.areaBefore.formulaKm2)} km² before and ${thousands(c.areaAfter.formulaKm2)} km² after by this page’s formula, ` +
    `${c.areaChange.formulaRatio.toFixed(2)} times as much (about ${thousands(c.areaBefore.pressKm2)} and ${thousands(c.areaAfter.pressKm2)} in a press release, ${c.areaChange.pressRatio.toFixed(2)} times). The reason is that a black hole’s area goes ` +
    `as the square of its mass: ${m.massesBeforeSolar[0]}² + ${m.massesBeforeSolar[1]}² = ${thousands(w.sumOfSquares)} before, against ${m.massAfterSolar}² × ${w.spinFactorAfter.toFixed(2)} = ${thousands(w.afterInSameUnits)} after. That is consistent with the area theorem ` +
    `that Stephen Hawking proved in 1971: in general relativity, the combined area of black hole horizons can only grow, never shrink. The theorem puts a ceiling on how much of its mass a merger can ` +
    `radiate: about ${c.ceiling.ceilingPercent.toFixed(1)} percent at the measured spin, and GW250114 radiated ${c.ceiling.sharePercent.toFixed(1)}. This is strong evidence, from one very clear event, that a prediction of general relativity holds; ` +
    `it is not a new law. The masses and spins were fitted from the signal and the areas here are calculated from them, the press and the formula differ by ${c.areaAfter.pressOverFormulaPercent.toFixed(1)} percent about the area after, and the ` +
    `scientists’ own figures were not read for this page. So the direction, up, is firm, and the size is not known to the last digit.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 19 (DRAFT wording, for the owner's approval). Every number is read from the experiment's physics module, so the text cannot
// drift from the page.
function blackHoleRingdownSummary(): string {
  const w = ringingWorked()
  const c = ringdownCheckUp()
  const p = pitchGuessResult('higher')
  return (
    `Do black holes ring like bells? Just after two black holes merge, the one they make is shaken, and it settles by giving off gravitational waves with a pitch and a fade time, like a struck bell. ` +
    `For the black hole that GW250114 made (${GW250114_RINGDOWN.finalMassSolar} Suns, spin ${GW250114_RINGDOWN.finalSpin}), a published formula gives a pitch of ${Math.round(w.frequencyHz)} Hz in its own frame, which is ` +
    `${c.pitch.calculated.toFixed(1)} Hz as the detectors recorded it after the redshift stretch of ${w.stretch.toFixed(2)}, and a fade time of ${c.fadeTime.calculated.toFixed(2)} ms. The detectors measured ` +
    `${c.pitch.measured.toFixed(1)} Hz and ${c.fadeTime.measured.toFixed(2)} ms, which differ from the calculation by ${Math.abs(c.pitch.percent).toFixed(1)} and ${Math.abs(c.fadeTime.percent).toFixed(1)} percent, inside the measured give-or-take. ` +
    `A heavier black hole rings lower (doubling the mass halves the pitch, from ${Math.round(w.frequencyHz)} Hz to ${Math.round(w.doubledMassFrequencyHz)} Hz), and a faster spin raises the pitch (${Math.round(p.fastHz)} Hz at spin ${FASTER_SPIN}, ` +
    `${p.ratio.toFixed(2)} times as high) and makes the ringing last longer. The ringing of GW250114’s black hole fades to a third of its size in about ${w.swingsToFade.toFixed(1)} swing, so it is a very dull bell. ` +
    `General relativity says that a settled black hole has no features beyond its mass and spin (“no hair”), so its pitch and fade time are fixed by those two numbers, and the ringing is a test of them. ` +
    `For the main tone the test was passed, to a few percent. This is strong evidence, from one very clear event, that a prediction of general relativity holds; it is not a new law. The second, faster-fading tone is weaker ` +
    `evidence (one 2026 analysis says ${SECOND_TONE_SIGNIFICANCE.earlierPercent} percent with an earlier method and ${SECOND_TONE_SIGNIFICANCE.laterPercent} percent with a newer one, and the second figure depends on the newer method’s own choices), the formula’s largest error is ${RINGDOWN_CONFIDENCE.fitMaxErrorPitchPercent} percent for the pitch and ${RINGDOWN_CONFIDENCE.fitMaxErrorQualityPercent} percent for the fade, and the give-or-takes of the mass and spin are not combined on this page.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 20 (DRAFT wording, for the owner's approval). Every number is read from the experiment's physics module, so the text cannot
// drift from the page.
function heaviestMergerSummary(): string {
  const r = massRuler()
  const ex = exampleMerger()
  const f = climbFacts()
  const sp = spinPicture()
  const [heavier, lighter] = GW231123.masses
  const n = (x: number) => String(Number(x.toFixed(1)))
  return (
    `Black holes that should not exist: how can a merger contain them? Stars in a certain range of very heavy weights are expected to blow themselves apart, leaving no black hole, so black holes should be rare or absent between about ` +
    `${GAP_THEORY_SOLAR.low} and ${GAP_THEORY_SOLAR.high} Suns (a 2025 study put the lower edge nearer ${GAP_MEASURED_LOW_SOLAR.value}). In ${GW231123.detected.slice(3)} the detectors recorded GW231123, a merger of two black holes of about ${heavier.value} and ${lighter.value} Suns ` +
    `(the lighter one’s mass is only known to lie between about ${n(lighter.value - lighter.minus)} and ${n(lighter.value + lighter.plus)}, with a 90 percent chance) into one of more than ${GW231123.finalBestFitSolar}, the heaviest seen so far in gravitational waves, and both were probably spinning fast ` +
    `(${sp.rows[0].value.toFixed(2)} and ${sp.rows[1].value.toFixed(2)}). The teams put the chance that the lighter one is in the gap at ${r.lighterInGapPercent} percent. Merging can fill the gap: two black holes of ${ex.startSolar} Suns, each below it, make ` +
    `${ex.startSolar} + ${ex.startSolar} − ${n(ex.radiatedSolar)} = ${n(ex.resultSolar)}, inside it, because each equal merger multiplies the mass by ${f.stepFactor.toFixed(2)}, which is less than the gap’s upper edge divided by its lower edge, ${f.bandRatio.toFixed(2)}, so a climb that starts below the gap has to land in it. ` +
    `But the spins are a clue: two equal black holes that do not spin make one that spins at about ${sp.simple.toFixed(2)}, and the measured best estimates are ${sp.rows[0].gapFromSimple.toFixed(2)} and ${sp.rows[1].gapFromSimple.toFixed(2)} higher. Four explanations have been proposed: earlier mergers, ` +
    `primordial black holes, gravitational lensing (which would make the total ${ORIGIN_FIGURES.lensedTotalRangeSolar[0]} to ${ORIGIN_FIGURES.lensedTotalRangeSolar[1]} Suns) and two overlapping signals. None is confirmed, and the papers disagree on how likely each is. ` +
    `So there is strong evidence for what was seen, and what made it is open. The numbers come from LIGO’s summary page and from summaries of the discovery paper’s abstract, which was not read, the ${Math.round(ex.share * 100)} percent sent out as waves is assumed from GW250114, ` +
    `and the ${sp.simple.toFixed(2)} was read only in a summary of simulations.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 21 (DRAFT wording, for the owner's approval). Every number is read from the experiment's physics module, so the text cannot
// drift from the page.
function blackHoleShadowSummary(): string {
  const [sgr, m87] = fromMassRows()
  const ratios = ratioRow()
  const check = checkUpRows()
  const ranges = rangeRows()
  const n1 = (x: number) => x.toFixed(1)
  const commas = (x: number) => Math.round(x).toLocaleString('en-US')
  return (
    `Can we photograph a black hole’s shadow? A black hole gives out no light, but the glowing gas round it does, and light that passes too close to the black hole is captured. That leaves a dark patch, the shadow, ` +
    `inside a bright ring. The Event Horizon Telescope, a set of radio telescopes across the Earth that act as one, has imaged two of them: Sagittarius A* at the centre of our galaxy (${sgr.shadowMicroarcsec.toFixed(1)} µas calculated) ` +
    `and M87* (${m87.shadowMicroarcsec.toFixed(1)} µas calculated). The shadow is always ${sgr.shadowOverHorizon.toFixed(2)} times as wide as the black hole’s edge, and how wide it looks in the sky depends on the mass and the distance together: ` +
    `M87* is ${commas(shadowMassRatio())} times heavier but ${commas(distanceRatio())} times farther, so its shadow looks ${ratios.calculated.toFixed(2)} times as wide as Sagittarius A*’s, a little narrower. ` +
    `The measured rings are ${check[0].comparison.measured} ± ${check[0].comparison.uncertainty} µas and ${check[1].comparison.measured} ± ${check[1].comparison.uncertainty} µas (${check[2].comparison.measured} ± ${check[2].comparison.uncertainty} in a later analysis). ` +
    `The calculated shadows are ${n1(Math.abs(check[0].comparison.differencePercent))} to ${n1(Math.abs(check[2].comparison.differencePercent))} percent narrower than the rings, and each ring lies inside the calculated shadow’s own range, which comes from the give-or-take on the mass ` +
    `and the distance (${n1(ranges[1].range.both.low)} to ${n1(ranges[1].range.both.high)} µas for M87*). This is strong evidence that the ring sizes are close to what the masses and distances give; how tightly it tests gravity is open. ` +
    `The formula is for a black hole that does not spin, the ring is glowing gas and not the shadow, the link between them is not modelled here (the Event Horizon Telescope teams put it at about 10 percent), and the numbers come from the teams’ papers, whose full text was read for this page.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 22 (DRAFT wording, for the owner's approval). Every number is read from the experiment's physics module, so the text cannot
// drift from the page.
function pulsarTimingBackgroundSummary(): string {
  const steps = pulsarSteps()
  const check = pulsarCheckUp()
  const p1 = pulsarPictureOne()
  const p2 = pulsarPictureTwo()
  const hd = hellingsDownsRows()
  const lowest = hd.find((r) => r.isLowest)!
  const n1 = (x: number) => x.toFixed(1)
  const n2 = (x: number) => x.toFixed(2)
  const sigma = (low: number, high: number) => (low === high ? `about ${low}` : `about ${low} to ${high}`)
  const [nanograv, epta, ppta, cpta] = check.arrays
  return (
    `Does the universe hum? A passing gravitational wave very slightly stretches and squeezes space, so the pulses of a pulsar, a spinning neutron star that sends out a beam of radio waves, arrive a little early or late. ` +
    `Two supermassive black holes of ${steps.massEachSolar / 1e9} billion Suns each, ${steps.separationPc} parsecs apart, go round each other in ${n2(steps.orbitalPeriodYears)} years and send out a wave with one cycle every ${n2(steps.waveCycleYears)} years ` +
    `(${n1(steps.waveFrequencyNanohertz)} nHz), about ${n1(p1.pairOverLigoLongest / 1e9)} to ${n1(p1.pairOverLigoShortest / 1e9)} billion times longer than LIGO’s, so ${n1(steps.cyclesInSpan)} cycles fit in 15 years of timing. ` +
    `A wave of the published strength, ${(check.strain * 1e15).toFixed(1)} × 10⁻¹⁵, shifts a pulse by about ${n1(check.shiftNanoseconds)} billionths of a second, roughly ${(Math.round(p2.pulsePeriodOverShift / 1000) * 1000).toLocaleString('en-US')} times less than the gap ` +
    `between pulses a millisecond apart. A single pulsar can drift for its own reasons, so the teams look for a pattern shared by pairs of pulsars, the Hellings–Downs pattern: ${hd[0].value.toFixed(1)} for two pulsars in the same direction, ` +
    `${lowest.value.toFixed(3).replace('-', '−')} at about ${n1(lowest.angleDegrees)} degrees and ${hd[hd.length - 1].value.toFixed(2)} on opposite sides of the sky. In 2023 NANOGrav reported evidence for a background of such waves at ` +
    `${sigma(nanograv.sigmaLow, nanograv.sigmaHigh)} sigma, and the other arrays report ${sigma(epta.sigmaLow, epta.sigmaHigh)}, ${sigma(ppta.sigmaLow, ppta.sigmaHigh)} and ${sigma(cpta.sigmaLow, cpta.sigmaHigh)} sigma; none reaches the 5 sigma that is the usual bar for a discovery. ` +
    `So there is strong evidence for a background of very slow gravitational waves, and what makes it is open: many pairs of supermassive black holes is the most likely source, but this is not proven, and the NANOGrav abstract also names new physics in the early universe. ` +
    `The sigma values and strengths come from the teams’ papers, whose full text was read for this page; the ${n1(check.shiftNanoseconds)} nanoseconds is our own rough estimate, not a number from any paper; and one team argues that the usual statistical settings make the strength look larger than it is.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 25 (wording approved by the owner). Every number is read from the experiment's physics module, so the text cannot drift from the page.
function localGroupCollisionSummary(): string {
  const c = lgCheckUp()
  const t = lgTutorFigures()
  const n1 = (x: number) => x.toFixed(1)
  const n2 = (x: number) => x.toFixed(2)
  return (
    `Will the Milky Way and Andromeda collide? Andromeda is about ${Math.round(lgDistance())} kiloparsecs away and is coming towards us at about ${lgApproach} km/s. If it fell straight in with no sideways motion, the fall would take ${n2(c.straightFallGyr)} billion years, ` +
    `not the ${n2(c.constantSpeedGyr)} you get by dividing distance by speed, because the pull grows as the galaxies get closer and the speed keeps rising. But Andromeda has a sideways speed, and that speed is hard to measure. ` +
    `With the 2026 study's ${n1(lgSideways2026)} km/s, a two-point model gives a first pass of ${n1(c.firstPass2026Kpc)} kpc after ${n2(c.firstPass2026Gyr)} billion years: a near miss, outside the ${lgRing} kpc distance the studies call a merger. ` +
    `With the 2025 study's ${lgSideways2025} km/s the first pass is ${Math.round(lgOrbit(lgMass, lgSideways2025).firstPassKpc)} kpc. The first pass grows faster than the sideways speed (doubling the speed gives about ${n1(t.doublingRatio)} times the distance), ` +
    `and the 2026 give-or-take, ${n1(c.rangeLowKmS)} to ${n1(c.rangeHighKmS)} km/s, covers first passes from ${n1(t.firstPassForRange.low)} to ${n1(t.firstPassForRange.high)} kpc. A speed of ${n1(c.sidewaysFor20Kpc)} km/s would give exactly ${lgRing} kpc. ` +
    `That is why two careful studies, a year apart, found just over ${lg2025.mergerPercentWithin10Gyr} percent (2025) and about ${lg2026.mergerPercent} percent (2026) for a merger. A near miss is not yet a merger: the studies also include a drag called dynamical friction, which this page does not model, ` +
    `and the 2026 study's median merger time is ${lg2026.medianMergerTimeGyr} billion years. That Andromeda is approaching is strong evidence. Whether the pair merge within 10 billion years is contested. Andromeda's true sideways motion is open: Gaia's new release of December 2, 2026 has already produced two papers that disagree about it. ` +
    `This page's model has two points and leaves out M33, the Large Magellanic Cloud, the halos' size, friction and the studies' random trial runs, and it does not compute a probability. ` +
    `The numbers come from the papers' full texts (arXiv versions) and summaries; the journal versions were not read, and the papers do not say which frame their sideways speeds are given in.`
  )
}

// The chapter summary of Evidence and Imagination Experiment 1 (wording approved by the owner). Every number is read from the experiment's physics module, so the text cannot drift from the page.
function wormholeSummary(): string {
  const c = whCheckUp()
  const t = whTutorFigures()
  const n2 = (x: number) => x.toFixed(2)
  const sup: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }
  const sci = (x: number) => {
    const e = Math.floor(Math.log10(x))
    return `${(x / Math.pow(10, e)).toFixed(1)} × 10${String(e).split('').map((ch) => sup[ch]).join('')}`
  }
  const [t1, t2, t3] = c.closingTimes
  const [f1, f2, f3] = c.closingFractions
  return (
    `Can a wormhole exist? A wormhole is a tunnel through spacetime that the equations of general relativity allow. It is mathematics: no one has seen one. The simplest one, the Einstein–Rosen bridge, is not a shortcut. ` +
    `Its throat shrinks to ${n2(f1)}, ${n2(f2)} and ${n2(f3)} of its opening size at T = ${t1}, ${t2} and ${t3}, and it is shut at T = ${c.shutAtT}, before a ray of light from one side can cross. ` +
    `A tunnel that stays open needs matter with negative energy, so that its walls flare outward. For a throat 1 metre in radius that is about ${sci(c.massKg)} kg of negative mass, ${n2(c.massJupiters)} Jupiters (adding it up a second way gives ${n2(c.secondaryJupiters)}), and a throat twice as wide needs ${n2(t.massRatio)} times as much. ` +
    `The best-known negative energy we can measure, the Casimir effect between plates ${c.casimirGapM * 1e6} µm apart, is ${sci(c.casimirJPerM2)} J per square metre, which is ${sci(c.shortfall)} times too small. ` +
    `${whEchoSearches.length === 2 ? 'Two' : String(whEchoSearches.length)} searches of gravitational-wave data for echoes found nothing significant. ` +
    `What the equations say is settled. Whether any wormhole exists is open: this page says neither that they exist nor that they cannot. ` +
    `The numbers come from abstracts and summaries, with no paper read in full, and the mass formula and the throat's shape were not checked against Morris and Thorne's paper.`
  )
}

// The chapter summary of Evidence and Imagination Experiment 3 (wording approved by the owner, 2026-10-30). Every number is read from the experiment's physics module, so the text cannot drift from the page.
function addingSpeedsSummary(): string {
  const p1 = asPictureOne()
  const c = asCheckUp()
  const t = asTutorFigures()
  const w = asPionWorked()
  const fmt = (x: number) => {
    const r = x.toFixed(5).replace(/0+$/, '')
    return r.endsWith('.') ? r + '0' : r
  }
  const num = (x: number) => String(Number(x.toFixed(3)))
  const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return (
    `Can speeds simply be added? On a train they can: a walker at ${t.trainWalker} metre per second on a train at ${t.trainSpeed} metres per second is seen at ${t.trainEveryday} metres per second, and the rule that special relativity gives, (a + b) ÷ (1 + a × b), agrees to about ${(t.trainExcess * 1e16).toFixed(1)} parts in 10 000 000 000 000 000. ` +
    `Near the speed of light it does not. A spaceship at ${p1.ship} c that fires a probe at ${p1.probe} c is seen to fire it at ${fmt(p1.rule)} c, not ${fmt(p1.everyday)} c, because the bottom of the rule, 1 + ${p1.ship} × ${p1.probe} = ${fmt(1 + p1.ship * p1.probe)}, holds the result back. ` +
    `For any two speeds below c the result stays below c: ${t.fastest.ship} c and ${t.fastest.probe} c give ${fmt(t.fastest.rule)} c. If the probe is a flash of light the top and the bottom are the same number, so the result is c for every spaceship. ` +
    `Two old tests agree with the rule. In 1851 Fizeau found that flowing water carries along only a fraction of its own speed to the light going through it; the rule gives ${num(c.waterRuleShare)} for water, where the everyday sum gives all of it, and in 1886 Michelson and Morley measured ${num(c.waterMeasured)} with a possible error of ±${num(c.waterMeasuredGiveOrTake)}, which agrees with the rule. ` +
    `In 1964 gamma rays from pions moving at ${w.a} c were measured at ${spaced(w.measuredKmPerS)} kilometres per second, give-or-take ${spaced(w.giveOrTakeKmPerS)}, against ${spaced(w.lightKmPerS)} for c: the speed of light, not the everyday sum of about ${spaced(w.everydayKmPerS)}. ` +
    `This is settled, and the tests are old. They do not cover speeds that are not along one line, and this page did not check other tests of the rule. ` +
    `The numbers come from this page's own calculation, a Wikipedia account of Fizeau, a typed copy of Michelson and Morley's 1886 paper and a machine-read scan of the 1964 paper, whose figures still need checking against its pages. No paper was read in full.`
  )
}

// The chapter summary of Evidence and Imagination Experiment 4 (wording approved 2026-10-31; the mountain figures were changed to the paper's own on 2026-12-05 at the owner's decision). Every number is read from the experiment's physics module, so the text cannot drift from the page.
function muonLifetimeSummary(): string {
  const c = mlCheckUp()
  const t = mlTutorFigures()
  const n1 = (x: number) => x.toFixed(1)
  const n2 = (x: number) => x.toFixed(2)
  const n3 = (x: number) => x.toFixed(3)
  const spaced = (x: number) => String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  return (
    `How long does a muon live? A muon is a particle that falls apart after a short time, so its falling apart can be used as a clock. At rest it lasts ${n3(mlRest)} millionths of a second on average, so light goes only about ${Math.round(mlLightMetres())} metres in that time, yet muons made around 15 kilometres up reach the ground. ` +
    `On the mountain, if a moving muon lasted only ${n3(mlRest)} µs, about ${n1(c.mount.everyday * 100)} of every 100 would reach sea level after a fall of ${spaced(mlHeight)} metres at ${mlBeta} c. The count in 1962 was ${n1(c.mount.counted * 100)} of every 100, and a calculation that gives a moving muon a lifetime ${n2(t.fast.gamma)} times longer, ${n1(t.fast.slowClockLifetimeUs)} µs, gives ${n1(c.mount.slow * 100)}. ` +
    `In the storage ring at CERN in 1977, muons going round at ${t.ringWorked.beta.toFixed(5)} c lasted ${n3(c.ring.plus.measuredUs)} and ${n3(c.ring.minus.measuredUs)} µs, against a calculated ${n2(c.ring.predictedUs)} µs, which is ${n2(c.ring.predictedOverRest)} times the lifetime at rest, to within ${n2(Math.abs(c.ring.minus.differencePercent))} percent. ` +
    `A muon's own description gives the same count: its road is ${n1(t.view.roadM)} metres and the trip is ${n2(t.view.tripUs / t.view.lifetimeUs)} of a lifetime, so ${n1(t.view.share * 100)} of every 100 arrive, and the ground says the clock runs slow where the muon says the road is short. ` +
    `That a moving clock runs slow, by a factor that depends only on its speed, is settled, and these two tests are old. This page's model is simpler than the real tests: one steady speed gives a factor of ${n2(t.simpleModelFactor)}, where the mountain paper's own calculation gave ${t.factorPredicted} (give-or-take ${t.factorPredictedGiveOrTake}) and its measurement ${t.factorMeasured} (give-or-take ${t.factorMeasuredGiveOrTake}). ` +
    `The numbers come from this page's own calculation, Frisch and Smith's paper on the mountain test (read from a scan), the abstract of the CERN paper and the Particle Data Group's listing. The CERN paper was read only as an abstract.`
  )
}

// The chapter summary of Evidence and Imagination Experiment 5. Claude's DRAFT of 2026-11-01, for the owner's approval (CLAUDE.md §28.1). Every number is read from the experiment's physics module, so the text cannot drift from the page.
function sunDelaySummary(): string {
  const t = sdTutorFigures()
  const n1 = (x: number) => x.toFixed(1)
  const n2 = (x: number) => x.toFixed(2)
  const commas = (x: number) => Math.round(x).toLocaleString('en-US')
  const e5 = (x: number) => `${(x * 1e5).toFixed(1)} × 10⁻⁵`
  return (
    `How long does the Sun's gravity delay a radio signal? A signal sent from the Earth to Venus and back, passing so that it just touches the Sun's surface, would take ${n1(t.grazing.flatMinutes)} minutes with no effect from the Sun. By this page's calculation the Sun's gravity adds ${n1(t.grazing.delayUs)} millionths of a second to that, which is ${n1(t.grazing.pathKm)} km of extra path and about 1 part in ${n1(t.grazing.oneInMillions)} million of the trip. Shapiro estimated about ${t.shapiroUs} µs in 1964, as quoted, and this page's number is ${n1(t.shapiroDifferenceUs)} µs more, which the page does not explain. ` +
    `The extra time has two equal parts: time runs slower near the Sun, which gives ${n1(t.parts.timeSlowingUs)} µs, and space near the Sun is stretched, which gives another ${n1(t.parts.spaceStretchingUs)} µs. The ordinary picture of gravity has only the first part, so it gives half. ` +
    `Passing ten times farther out gives ${n1(t.at10Us)} µs, which is ${n2(t.timesSmaller10)} times smaller and not ten, because each time the closest distance is multiplied by ten about the same amount, about ${n1(t.tenfoldStepUs)} µs, comes off, so the delay falls slowly. ` +
    `The Viking landers in 1979 checked the delay to about 1 part in 1,000, and the Cassini spacecraft in 2002 to ${t.tests.cassiniPpm} parts per million, ${Math.round(t.tests.vikingOverCassini)} times closer. The Cassini paper's abstract gives gamma, which is 1 in general relativity and 0 in the Newtonian model, as 1 + (${e5(t.gamma.gammaMinusOne)} ± ${e5(t.gamma.giveOrTake)}), so the gap between the two pictures is about ${commas(t.gamma.gapOverGiveOrTake)} times the give-or-take of the test, and real signals follow the full calculation and not the half. ` +
    `That the Sun adds time to a signal that passes it, by this amount, is settled, and these tests are old. This page's model is simpler than the real tests: it uses the logarithm part of the formula, as Will's review and the Viking and Cassini papers do (Shapiro's own 1964 formula also has a second term, which subtracts about ${n1(t.shapiroEq2.secondTermUs)} µs for this trip), and it leaves out the Sun's hot outer atmosphere, the planets' gravity and the motion of the Earth and Venus. ` +
    `The numbers come from this page's own calculation, NASA's release about the Cassini test, the abstract of the Cassini paper and Wikipedia's account of Shapiro's figures (his paper was not read). No paper was read in full.`
  )
}

function earlyUniverseRecipeSummary(): string {
  const t = erTutorFigures()
  const n1 = (x: number) => x.toFixed(1)
  const n2 = (x: number) => x.toFixed(2)
  return (
    `What was the early universe's recipe? About a quarter of the weight of the early universe's ordinary matter was helium (${n2(t.lbtPercent)} percent, measured with the Large Binocular Telescope) and about three-quarters was hydrogen, with only traces of deuterium and lithium. Counting atoms, that is ${n2(t.atomsFromMeasured)} helium atoms for every 100 hydrogen atoms, because a helium atom weighs ${erHeliumWeight} times as much as a hydrogen atom. ` +
    `This page's own simplified calculation runs in steps. Neutrons were scarce at the start, 1 for every ${n1(1 / t.real.freezeOutNeutronsPerProton)} protons, by a temperature that this page chose and did not measure. They fell to 1 for every ${n1(t.real.neutronsPerProtonAsOneIn)} protons while they waited ${t.waitS} seconds, because a free neutron lasts only ${Math.round(t.lifetimeS)} seconds on average, and every neutron left was paired with a proton in a helium-4 nucleus. That gives ${n1(t.real.heliumMassShare * 100)} percent helium by weight. A longer wait gives less: ${n1(t.longHeliumPercent)} percent after ${t.longWaitS} seconds. The calculation is a teaching estimate, not a test. ` +
    `The real tests: for helium (the Large Binocular Telescope's value) and for deuterium, the published calculation and the measurement agree within their give-or-takes. A second helium value, from the EMPRESS collaboration, is lower and its range does not reach the calculation's. For lithium-7 the published calculation is ${n1(t.lithiumRatio)} times the measurement, and no cause has been settled. ` +
    `That the light elements were made in the first minutes, and that helium and deuterium match the measurements, is settled, and these tests are long-standing. The lithium gap is open. The numbers come from this page's own calculation, a 2026 review of the calculations and the Large Binocular Telescope and EMPRESS papers (all read as full text), the Particle Data Group's review (its text, two tables and a figure), NIST's page on the neutron's lifetime and two Berkeley Lab pages. Newer work from 2026 was read only as summaries.`
  )
}

// The chapter summary of Evidence and Imagination Experiment 7 (DRAFT wording, for the owner's approval). Every number is read from the experiment's physics module, so the text cannot drift from the page.
function microwaveDipoleSummary(): string {
  const t = mdTutorFigures()
  const r = t.real
  const c = t.check
  const n1 = (x: number) => x.toFixed(1)
  const n2 = (x: number) => x.toFixed(2)
  const k6 = (x: number) => x.toFixed(6)
  const low26 = Math.min(...mdSigma.bashir2026)
  const high26 = Math.max(...mdSigma.bashir2026)
  return (
    `Is the microwave sky equally warm in every direction? Almost, but not quite. Straight ahead the glow is ${k6(r.aheadK)} K, straight behind it is ${k6(r.behindK)} K, and sideways it is about the average, ${mdAverage} K. The difference between straight ahead and straight behind is ${n2(r.aheadMinusBehindK * 1000)} mK, about 1 part in ${Math.round(t.differenceOneInParts)} of the glow's temperature. This warm-and-cool pattern is called the dipole. ` +
    `A Solar System moving at ${n2(r.speedKmS)} km/s relative to the glow's own frame would give that pattern. Planck measured the size of the pattern as ${mdAmplitude.value} µK. Divided by the average temperature and multiplied by the speed of light, that gives ${n2(t.planckSpeedKmS)} km/s, about ${n1(t.timesEarthSpeed)} times the Earth's speed round the Sun and ${n2(t.percentOfLightSpeed)} percent of the speed of light. A speed is always a speed relative to something: the glow's frame is a convenient reference, not a special place in space. ` +
    `A second test uses distant quasars. If our motion makes the microwave pattern, the count of ${mdQuasarCount.toLocaleString('en-US')} quasars should be lopsided in the same direction, by an amount that can be calculated. The direction is similar, ${n2(c.direction.separationDegrees)}° apart, but the counted size is ${n2(c.quasarSize.timesExpected)} times the expected size. Three analyses give ${mdSigma.secrest2021}σ (2021), "now exceeds 5σ" (a 2025 review) and ${low26}σ to ${high26}σ (a 2026 reanalysis of the same quasars), and the page does not choose between them. ` +
    `That the microwave sky has a warm side and a cool side matching a motion of about ${Math.round(r.speedKmS)} km/s is settled, and these measurements are old and much repeated. Whether the quasars agree is contested. ` +
    `The numbers come from this page's own calculation, NASA's table of the dipole's size, the Planck 2018 overview (its tables checked against the PDF), a 2025 review, the 2021 quasar paper and the 2026 reanalysis, all read in full. Newer papers on the quasars and radio sources were read only as summaries, and the page does not show what set the Solar System moving.`
  )
}

function timeTravelSummary(): string {
  const s = ttSteps()
  const c = ttCheckUp()
  const t = ttTutorFigures()
  const n = (x: number) => String(Number(x.toFixed(2)))
  const yrs = (x: number) => ttDuration(Number(x.toFixed(6)))
  return (
    `Can you travel back in time? This experiment kept two questions apart. Travel to the future is measured: a clock that moves fast counts less time than one that stays put, and clocks flown on aircraft and carried on satellites have shown it. ` +
    `At ${s.speed} c, over ${s.tripYears} years on A's clock, mouth B's clock counted ${n(s.movingYears)} years, so it ended ${n(s.offsetYears)} years behind. ` +
    `Travel to the past is not measured. In a model with a wormhole, a tunnel that joins equal clock readings turns that ${n(s.offsetYears)}-year gap into a path that returns ${yrs(s.timeGainedYears)} before it left, because the gap is longer than the ${yrs(s.lightTravelYears)} that light needs to cross between the mouths (${n(c.offsetOverLight)} times as long). ` +
    `A path back needs two things at once, a big enough gap and mouths close enough together: at ${t.slowSpeed} c the gap is only ${yrs(t.slowOffsetYears)}, too short for mouths 1 light-year apart but long enough for 1 light-day. ` +
    `No wormhole and no path back in time has been seen. "Chronology protection", Hawking's 1992 idea that something would stop such a path from forming, is a conjecture, not proved; in the two black-hole models studied in 2024 and 2025 it held, and a 2021 survey says no general mechanism is known. ` +
    `Travel to the future is settled. Travel to the past is open: this page says neither that it is possible nor that it is impossible. ` +
    `The numbers come from this page's own calculation. Visser's paper states the rule that the gap must be longer than the light-travel time; no paper was read in full, and the 1988 abstract does not say how moving one mouth makes the time machine.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 24 (DRAFT wording, for the owner's approval). Every number is read from the experiment's physics module, so the text cannot drift from the page.
function interstellarVisitorSummary(): string {
  const c = visitorCheckUp()
  const s = visitorSteps()
  const known = visitorKnown()
  const gain = visitorPictureTwo().gainShare
  const n1 = (x: number) => x.toFixed(1)
  const n2 = (x: number) => x.toFixed(2)
  return (
    `A visitor from another star. 3I/ATLAS, found on July 1, 2025, is only the third object known to have come from outside our solar system. At its closest approach, ${n2(s.closestApproachAu)} times the Earth's distance from the Sun, it was going ${n1(c.speedAtClosestKmS)} km/s, ` +
    `${n2(c.speedOverEscape)} times the escape speed there, ${n1(c.escapeSpeedAtClosestKmS)} km/s, so the Sun could not hold it: it came in on an open path and is leaving for good. Far from the Sun it was going ${n1(s.speedFarAwayKmS)} km/s. ` +
    `The Sun's pull sped it up on the way in, by ${Math.round(gain * 100)} percent, and slowed it again on the way out. The Sun bent its path by ${n1(c.bendDegrees)} degrees in all. A slower visitor, or a closer pass, is bent more: ` +
    `ʻOumuamua, with an eccentricity of ${known[0].eccentricity}, by ${n1(known[0].bendDegrees)} degrees, and Borisov, with ${known[1].eccentricity}, by ${n1(known[1].bendDegrees)} degrees. ` +
    `The path of 3I/ATLAS is settled, to about three figures. What it is made of and how old it is are separate questions that are still being studied, and are not part of this experiment. The calculation uses the Sun's gravity alone and leaves out the planets' pulls and the push of the comet's own gas. ` +
    `The orbit comes from a 2026 paper that fitted it to the observations, read in full; the dates and speeds come from NASA's and ESA's pages.`
  )
}

// The chapter summary of Cosmic Horizons Experiment 23 (DRAFT wording, for the owner's approval). Every number is read from the experiment's physics module, so the text cannot drift from the page.
function blackHoleGrowthSummary(): string {
  const p1 = growthPictureOne()
  const p2 = growthPictureTwo()
  const grid = growthGrid()
  const n1 = (x: number) => x.toFixed(1)
  const my = (years: number) => `${Math.round(years / 1e6).toLocaleString('en-US')} million years`
  const suns = (x: number) => (x >= 1e6 ? `${Math.round(x / 1e6).toLocaleString('en-US')} million Suns` : `${Math.round(x).toLocaleString('en-US')} Suns`)
  const low = growthLowEfficiency()
  return (
    `How fast can a black hole grow? A black hole feeds on gas, and the light of the glowing gas pushes outward on the gas still falling in, so there is a fastest rate at which it can take in gas, the Eddington limit. ` +
    `At that limit the mass is multiplied by the same factor in every equal span of time: with an efficiency of ${Math.round(p1.efficiency * 100)} percent, by ${Math.E.toFixed(2)} every ${my(p1.growthTimeYears)}. ` +
    `The black hole of CAPERS-LRD-z9, seen when the universe was about ${my(p1.ageYears)} old, is estimated at ${suns(growthObjectMass())}, with a wide give-or-take (${n1(p2.lowSolar / 1e6)} to ${Math.round(p2.highSolar / 1e6)} million Suns). ` +
    `A seed of ${p1.seedSolar} Suns would need ${n1(p1.growthTimesNeeded)} growth times, so ${my(p1.neededYears)}, against ${my(p1.availableYears)} if it began to feed when the universe was ${my(p1.startAgeYears)} old (a choice made for the question). ` +
    `The smallest seed that fits is ${suns(p2.smallestSeedSolar)}. Both the seed and the efficiency matter: at ${(low * 100).toFixed(1)} percent a seed of ${p1.seedSolar} Suns needs ${my(grid[0][0].yearsNeeded)}, so the model leaves it only barely in time, and at 40 percent no seed in the table is in time. ` +
    `So the calculation neither shows that a seed from a single star could not grow this big, nor that it could. Heavier seeds, feeding faster than the limit, mergers, or masses that are much lower than first estimated have each been proposed, and the sources do not agree. ` +
    `The speed limit is settled physics, and there is strong evidence that the James Webb Space Telescope sees growing black holes very early; how they grew, and what the little red dots are, is open. ` +
    `The numbers for CAPERS-LRD-z9 come from its discovery paper, read in full, and the growth time from a published review; the model assumes the black hole feeds at the limit all the time, with no mergers.`
  )
}

const chapters: Chapter[] = [
  {
    title: 'One clock',
    group: 'Relativity of Time and Motion',
    Component: Experiment1,
    learned:
      "A clock measures how much time passes between two events. Here, the two events were the start and the end of the experiment. The elapsed time is the difference between the clock's two readings.",
    next: 'You used one clock. Next, two clocks in two different places will measure the same two events. Will they agree?',
  },
  {
    title: 'Two clocks at rest',
    group: 'Relativity of Time and Motion',
    Component: Experiment2,
    learned:
      'Two clocks standing still in the same reference frame, set to the same reading at the start, measured the same elapsed time between the same two events.',
    next: 'So far, nothing has moved. Next, one clock moves compared with the lab. Will it still agree with the clocks that stand still?',
  },
  {
    title: 'A moving clock',
    group: 'Relativity of Time and Motion',
    Component: Experiment3,
    learned:
      'When a clock moves compared with the lab, it measures less elapsed time than the lab clock between the same two events. This effect is called time dilation. The faster the clock moves, the bigger the difference. The moving clock is not broken: the time that passes between two events depends on who is measuring (their reference frame) and how they are moving. (At speed 0 nothing moves, and the two clocks agree.)',
    next: 'Why does time dilation happen? Next, we look inside a clock to find the reason.',
  },
  {
    title: 'Why time dilation happens',
    group: 'Relativity of Time and Motion',
    Component: Experiment4,
    learned:
      "In the lab, light travels at the same speed for both light clocks. The moving clock's pulse of light has a longer, slanted path to travel, so each of its ticks takes longer on the lab's clocks. That is why the moving clock measures less time than the lab clock (time dilation), by the same factor you saw in Experiment 3.",
    next: 'In Experiment 4 we assumed that light always travels at the same speed, c. Next, we ask what would change if light did not work that way.',
  },
  {
    title: "Why can't light go faster?",
    group: 'Relativity of Time and Motion',
    Component: Experiment5,
    learned:
      "We compared two rules for light. In the everyday rule, light gets the speed of the moving clock added to its own, like a ball thrown from a moving train. Then the moving clock would tick at the same rate as the clock standing still, but its light would travel faster than c. In light's actual rule, light always travels at c. The light has a longer path but cannot go faster, so the moving clock's tick takes longer. That is time dilation. In this model, time dilation happens because light always travels at c.",
    next: 'So far, the light in our clocks went across the motion. Next, we turn the clock so that its mirrors are in a line with the motion. Does motion change how long a clock is?',
  },
  {
    title: 'Does motion change length?',
    group: 'Relativity of Time and Motion',
    Component: Experiment6,
    learned:
      "Time dilation says that a moving clock must tick slowly, whichever way it is turned. Light in the lab always goes at c, so a clock moving along its own length can only tick that slowly if it is shorter, as seen from the lab. It is shorter by the same factor as the time dilation factor. This effect is called length contraction. Only the length along the motion changes.",
    next: "So far you compared elapsed time and length between the lab and a moving clock. Next, we ask about something else that felt certain: whether two events happen at the same time.",
  },
  {
    title: 'At the same time... for whom?',
    group: 'Relativity of Time and Motion',
    Component: Experiment7,
    learned:
      "Someone riding along with a moving block sees a flash from its center reach both ends at the same time. The lab does not: the back end moves toward the flash and the front end moves away, so the lab sees the back end reached first. This is not a delay in either frame's own clocks. It is called relativity of simultaneity: two events that are simultaneous in one reference frame need not be simultaneous in another.",
    next: 'Next, we look at the same block and flash a different way: as a single picture, with position and time drawn together.',
  },
  {
    title: 'Drawing Spacetime',
    group: 'Relativity of Time and Motion',
    Component: Experiment8,
    learned:
      "A spacetime diagram plots position and time together: a still object is a vertical line, a moving object is a slanted line (a worldline), and light is always drawn at the same slope. The same two events from \"At the same time... for whom?\" — the flash reaching the back end, then the front end — are just where the block's worldlines cross the light's. The picture agrees with the numbers.",
    next: "Next, we draw one more line on the same picture: one that shows what 'the same moment' looks like for someone riding along with the block.",
  },
  {
    title: 'Same Time, Different Line',
    group: 'Relativity of Time and Motion',
    Component: Experiment9,
    learned:
      "A flat line straight across the diagram shows what the lab calls \"the same moment.\" But the two events that \"At the same time... for whom?\" said were simultaneous for the block are not on a flat line at all — they're on a tilted one. \"The same moment\" really does depend on who is watching: it isn't a trick of measurement, it's a different, real line on the same page.",
    next: 'Next, we apply time dilation to a whole round trip: two twins, one who travels and one who stays home, and a famous puzzle about which one is older when they reunite.',
  },
  {
    title: 'The Twin Paradox',
    group: 'Relativity of Time and Motion',
    Component: Experiment10,
    learned:
      "It looked like a contradiction at first: motion is relative, so each twin could argue the other one's clock should run slow. But the two twins aren't in the same situation — only the traveling twin turns around. That difference breaks the symmetry, and it's why, when they're back together comparing the same two clocks, they both agree the traveling twin aged less. It's not a matter of opinion. It's the same time dilation from Experiment 3, just added up over the whole trip.",
    next: "Next, we complete the picture from Experiments 8 and 9: drawing the block's own two axes on the diagram, and using the actual math that converts the lab's numbers into the block's own.",
  },
  {
    title: "The Block's Own Axes",
    group: 'Relativity of Time and Motion',
    Component: Experiment11,
    learned:
      "The block has its own two tilted axes on the same diagram as the lab's — its own \"straight up\" and \"straight across,\" just like the lab's vertical and horizontal lines, only tilted because it's moving. The Lorentz transformation is the actual mathematical rule for converting an event's lab-frame numbers into the numbers the block's own frame would assign to it. Applying it to the two flash-arrival events gives the same time for both, in the block's frame — confirming, by direct calculation, exactly what Experiments 7 and 9 already showed by other means. Nothing physically changed: it's the same block, the same flash, the same two events, just described using the block's own ruler-and-clock convention instead of the lab's.",
    next: 'This completes "Relativity of Time and Motion." Next, a new chapter begins: Gravity and Curved Spacetime, starting from a sealed cabin and a dropped ball.',
  },
  {
    title: 'The Equivalence Principle',
    group: 'Gravity and Curved Spacetime',
    Component: EquivalencePrincipleExperiment,
    learned:
      "A ball dropped in a cabin at rest under gravity, and a ball dropped in a cabin accelerating through empty space at the same rate, move in exactly the same way relative to their own cabin. Sealed inside, watching only the ball, there was no experiment that told you which cabin you were in. This is called the equivalence principle — it's the idea that first led Einstein to suspect gravity might not be an ordinary force, but something about the geometry of space and time itself.",
    next: 'Next, we apply the same equivalence principle to clocks instead of a ball: does gravity make time itself run differently?',
  },
  {
    title: 'Does Gravity Change Time?',
    group: 'Gravity and Curved Spacetime',
    Component: GravitationalTimeDilationExperiment,
    learned:
      "In an accelerating rocket, a clock at the ceiling ticks faster than a clock at the floor, because a light signal sent upward arrives redshifted — stretched to a lower frequency — since the cabin keeps speeding up while the signal is in transit. Because gravity and acceleration are locally indistinguishable, the same thing must happen in a real gravitational field: a clock closer to the ground runs slower than a clock higher up. This is gravitational time dilation, and it's real — GPS satellites have to correct for it.",
    next: 'Next, we test the limits of the equivalence principle itself: does it hold no matter how big the cabin is?',
  },
  {
    title: "Why Gravity Isn't Just Acceleration",
    group: 'Gravity and Curved Spacetime',
    Component: TidalEffectExperiment,
    learned:
      "Two balls dropped side by side in a cabin resting on a planet drift slightly toward each other, because gravity pulls each one toward the planet's center, and that's a slightly different direction from two different spots. The same two balls dropped in an accelerating rocket stay exactly the same distance apart, because the rocket pushes every part of the cabin the same way. So a big enough cabin, or two balls far enough apart, actually can tell gravity and acceleration apart — the equivalence principle from Experiment 1 only holds exactly for a small enough cabin. This convergence is called a tidal effect, and it means something more than plain acceleration is going on with real gravity.",
    next: 'Next, we ask what that tidal effect actually means: why paths that start out parallel can still drift together.',
  },
  {
    title: 'Curved Spacetime',
    group: 'Gravity and Curved Spacetime',
    Component: CurvedSpacetimeExperiment,
    learned:
      "Two travelers walking dead straight, starting the same fixed distance apart, stay exactly the same distance apart on a flat surface, but drift together on a curved surface (a sphere) — purely from the surface's shape, with nothing pushing them sideways. Experiment 3's converging balls are the same kind of thing: their free-falling paths are as straight as gravity allows, and they converge because spacetime itself is curved near a planet, not flat. This is what curved spacetime means.",
    next: 'Next, we ask where that curvature actually comes from: a nearby mass, and how far away it is.',
  },
  {
    title: 'What Curves Spacetime?',
    group: 'Gravity and Curved Spacetime',
    Component: SpacetimeCurvatureSourceExperiment,
    learned:
      "Experiments 2 and 3's abstracted 'strength' sliders were standing in for a real mass at a real distance all along — both effects grow stronger closer to a mass and for a bigger mass, though at different rates.",
    next: 'Next, we ask why planets orbit instead of falling straight into the Sun or flying off into space.',
  },
  {
    title: 'Why Do Planets Orbit Instead of Falling In?',
    group: 'Gravity and Curved Spacetime',
    Component: OrbitExperiment,
    learned:
      'An orbit is not a special force holding something up — it is just falling under gravity, curved by the one push the object got at the start. The same mass and the same starting distance can make an object fall in, fly away, or orbit forever, depending only on how strong that starting push was. This is the same geodesic idea as Experiment 4, now curving around a mass instead of converging with another path.',
    next: 'Next, we ask what happens if a mass is so concentrated that not even light could escape it.',
  },
  {
    title: 'What Is a Black Hole?',
    group: 'Gravity and Curved Spacetime',
    Component: BlackHoleExperiment,
    learned:
      "A black hole isn't a mysterious, different kind of object — it's what a mass becomes once it's concentrated enough that its escape speed would need to exceed the speed of light. Since nothing can go faster than light, nothing can escape from inside that boundary, the event horizon. It's the exact same escape-speed idea from Experiment 6, pushed to its physical limit. Real black holes are real, too — astronomers have directly imaged the region around two of them, using the Event Horizon Telescope.",
    next: 'Next, we ask whether gravity affects light in a different way: not just holding it back entirely, but bending its path when it only passes nearby.',
  },
  {
    title: 'Does Gravity Bend Light?',
    group: 'Gravity and Curved Spacetime',
    Component: LightBendingExperiment,
    learned:
      "Light passing near a mass, even without being aimed at it, has its path bent — gravity affects paths themselves, not just things that can be pulled to a stop. This experiment's ordinary-gravity simulation calculates one bending angle, but the real universe bends light exactly twice as much, because real gravity also curves space itself. That doubling is exactly what a 1919 solar eclipse expedition, led by Arthur Eddington, measured — the first confirmation of general relativity over Newtonian gravity — and this same bending, gravitational lensing, is now a routine astronomical tool.",
    next: 'Next, and last, we bring both chapters together: a real satellite clock experiencing both kinds of time dilation at once.',
  },
  {
    title: 'Real Clocks in Orbit (GPS and the Balance of Two Effects)',
    group: 'Gravity and Curved Spacetime',
    Component: GpsTimeDilationExperiment,
    learned:
      "A satellite's clock is pulled two ways at once: its speed slows it down (Experiment 3/4's effect), and its altitude speeds it up (Experiment 2's effect). Which one wins depends on altitude — below about 3,186 km the speed effect wins, above it the altitude effect wins. Real GPS satellites orbit well above that crossover, so their clocks really do run about 38 millionths of a second fast every day, a correction real GPS receivers apply. This is the first calculation in the whole project using real Earth numbers rather than an abstracted stand-in — and, in the closing section on this page, the two theories behind everything in this journey, special and general relativity, are named and explained in full for the first time.",
    next: 'This is the last experiment in this two-chapter journey — see "Putting It All Together" on this page for the full picture.',
  },
  {
    title: 'Ripples in Spacetime: Gravitational Waves',
    group: 'Gravitational Waves',
    Component: GravitationalWaveExperiment,
    learned:
      "A gravitational wave is a ripple of spacetime curvature traveling outward from a violently accelerating mass, like two colliding black holes. As it passes, it stretches space one way while squeezing the perpendicular way, then swaps back and forth — the same kind of curvature effect as the converging travelers in the Curved Spacetime experiment, just moving instead of fixed in place. LIGO actually detected one in 2015, using detectors built in exactly this L-shape.",
    next: "Next, we model the wave the way a real inspiral actually produces it: building in both pitch and loudness right up to a final moment, instead of staying steady.",
  },
  {
    title: 'The Chirp: A Wave That Builds',
    group: 'Gravitational Waves',
    Component: GravitationalWaveChirpExperiment,
    learned:
      "A real gravitational wave from an inspiraling pair \"chirps\": its pitch and loudness both rise as the two objects spiral closer together, right up to an idealized final moment, instead of arriving at one steady note. This happens because the pair orbits faster as it gets closer — the same \"closer and faster\" relationship the Orbit experiment already showed — and a faster orbit produces a faster-oscillating, stronger wave. A bigger mass pair follows this pattern on a shorter timescale, reaching its final moment sooner. LIGO's real 2015 detection, GW150914, was recognized as a chirp for exactly this reason, its pitch and loudness both rising over about two-tenths of a second before the two black holes merged.",
    next: 'Next, we ask why the orbit shrinks at all: the wave itself drains the pair of real orbital energy.',
  },
  {
    title: 'Where the Energy Comes From',
    group: 'Gravitational Waves',
    Component: GravitationalWaveEnergyExperiment,
    learned:
      "A gravitational wave is not a free side-effect of two objects orbiting each other — producing it costs the orbit real energy. Losing that orbital energy is what causes the pair to spiral closer together and orbit faster, which is why Experiment 2's chirp happens at all — this experiment shows the cause behind that already-observed effect. A bigger mass pair has more orbital energy to lose, which is part of why it produces a louder wave. LIGO's real GW150914 detection converted roughly 3 solar masses' worth of energy into gravitational waves in about two-tenths of a second, briefly releasing more power than the combined light of every star in the observable universe.",
    next: 'Next, we apply this same model to two real, named detections: a black-hole merger and a neutron-star merger.',
  },
  {
    title: 'Comparing Two Real Events',
    group: 'Gravitational Waves',
    Component: GravitationalWaveRealEventsExperiment,
    learned:
      "The same chirp-and-energy-loss model from the last two experiments applies to any inspiraling pair — only the mass differs. In this page's toy model, the larger mass (standing in for GW150914's two black holes) gave a much louder, shorter chirp than the smaller one (standing in for GW170817's two neutron stars). GW170817 was also seen in light — a burst of gamma rays about 1.7 seconds after the wave, then visible light — while merging black holes are not expected to give off light, and GW150914 had no confirmed light. Seeing one event in more than one way, with gravitational waves and light together, is called multi-messenger astronomy; the light let telescopes find GW170817's galaxy within about half a day.",
    next: 'Next, we ask what happens if the source of a gravitational wave is moving away from the detector.',
  },
  {
    title: 'Stretched by Motion',
    group: 'Gravitational Waves',
    Component: GravitationalWaveRedshiftExperiment,
    learned:
      "A source moving away from the detector stretches the wave it sends out to a lower frequency than it was emitted at — the Doppler effect, the same basic effect as a receding ambulance's siren dropping in pitch, now called a redshift. The real amount of stretching is always more than that everyday Doppler effect alone would predict, because relativistic time dilation adds an extra stretch on top of it. The extra is small at low speed (1.36 against 1.30 at 0.3c) and large at high speed (4.36 against 1.90 at 0.9c). This experiment only models that velocity-based piece; for a real, very distant detected event, the much larger contributor to its redshift is the separate cosmological expansion of space itself while the wave travels, not modeled here.",
    next: 'Next, we ask whether a single detector can tell you where a signal came from — or whether you need more than one.',
  },
  {
    title: 'Triangulation',
    group: 'Gravitational Waves',
    Component: GravitationalWaveTriangulationExperiment,
    learned:
      "A single detector can tell you a gravitational wave arrived, but not which direction it came from. Because the wave travels at a fixed, finite speed and real detectors sit far apart on Earth, the same wave reaches the nearest detector first and the others slightly later — comparing those tiny arrival-time gaps across a network of detectors narrows down the direction, the same way a time gap between your two ears tells you which way a sound came from. This is how real discoveries like GW170817 (Experiment 4) could be matched to a patch of sky that telescopes could then point at.",
    next: 'Next, we ask whether a gravitational wave can tell you how far away its source was.',
  },
  {
    title: 'Standard Sirens',
    group: 'Gravitational Waves',
    Component: GravitationalWaveStandardSirenExperiment,
    learned:
      "A gravitational wave's amplitude weakens with distance, but the chirp's own shape depends only on mass, not distance — so comparing the two (a 'standard siren') reveals the distance to the source without any other distance measurement. Pairing that distance with a separately measured recession velocity gives an estimate of the Hubble constant, exactly as astronomers did with GW170817 (Experiment 4) in 2017 — the first-ever gravitational-wave measurement of cosmic expansion. GW150914 could not be used this way, since it had no light counterpart and so no host-galaxy recession velocity was ever measured for it.",
    next: 'Next, a new chapter: Cosmology. If distant galaxies are all receding, what does that say about the universe as a whole?',
  },
  {
    title: "Hubble's Law",
    group: 'Cosmology',
    Component: HubblesLawExperiment,
    learned:
      "Essentially every distant galaxy's light is redshifted, and the farther away a galaxy is, the more redshifted its light is — Hubble's Law. The cause is space itself expanding while the light travels, not a galaxy moving through space.",
    next: "Next, we run that relationship backward in time: does every galaxy really point back to the same moment?",
  },
  {
    title: 'The Big Bang',
    group: 'Cosmology',
    Component: BigBangExperiment,
    learned:
      "Running Hubble's Law backward in time, every galaxy's distance from us implies the same moment in the past — the 'Hubble time' — no matter how far away it is today. That naive, constant-speed estimate comes out close to the universe's real measured age, which is informative but not proof of the real expansion history.",
    next: 'Next, the oldest light there is: the Cosmic Microwave Background.',
  },
  {
    title: 'The Cosmic Microwave Background',
    group: 'Cosmology',
    Component: CosmicMicrowaveBackgroundExperiment,
    learned:
      "About 380,000 years after the Big Bang, the universe became transparent, and that first light is still arriving today as the Cosmic Microwave Background. Stretched by the universe's expansion, it has cooled from about 3,000 K to 2.725 K, following the exact rule T = T0 × (1 + z). It looks almost the same temperature in every direction, the real observation behind the horizon problem.",
    next: 'Next, we zoom in on a single galaxy: is the matter we can see all the matter there is?',
  },
  {
    title: 'Dark Matter',
    group: 'Cosmology',
    Component: DarkMatterExperiment,
    learned:
      "Orbit speed depends on the mass inside the orbit, so measuring how fast stars orbit weighs a galaxy. If only the visible matter counted, far-out stars should orbit more slowly, but their measured speeds stay high. The simplest explanation is unseen mass called dark matter, which pulls with gravity but gives off no light. It is inferred from its gravity alone, and what it is made of is still unknown.",
    next: 'Next, back to the whole universe: has its expansion been speeding up or slowing down?',
  },
  {
    title: 'Dark Energy',
    group: 'Cosmology',
    Component: DarkEnergyExperiment,
    learned:
      "Distant Type Ia supernovae, whose true brightness is known, look dimmer than a matter-only universe predicts, so they are farther away than expected: the expansion has been speeding up. Dark energy is the name for whatever drives this, estimated at about 70% of the universe's energy today. It is inferred from observations like this one, what it is remains unknown, and it is a different idea from dark matter.",
    next: 'Next, we put the expansion history together to ask how old the universe really is.',
  },
  {
    title: 'The Age of the Universe',
    group: 'Cosmology',
    Component: UniverseAgeExperiment,
    learned:
      "The age of the universe depends on its whole expansion history, not only today's rate. With matter only, the universe would be about two thirds of the Hubble time, too young. Dark energy makes it older, and about 70% gives an age close to the measured 13.8 billion years.",
    next: 'Next, a second and independent way to find dark matter: weighing a galaxy cluster with light.',
  },
  {
    title: 'Gravitational Lensing',
    group: 'Cosmology',
    Component: GravitationalLensingExperiment,
    learned:
      "A mass between us and a distant galaxy bends its light into a ring, and the ring grows with the square root of the mass, so the ring weighs the cluster. The ring seen for a real cluster is about 2.6 times as wide as its visible matter could make, which needs about 6.7 times the visible mass. Most of the mass is unseen: dark matter, found without measuring any star's speed.",
    next: 'Next, back to the oldest light: how far away is its source, and how can that be more than the light could have travelled?',
  },
  {
    title: 'The Observable Universe',
    group: 'Cosmology',
    Component: ObservableUniverseExperiment,
    learned:
      "The farthest light we can see has travelled about 13.5 billion years, yet its source is now about 45 billion light-years away, because space stretched while the light was on its way. The source was only about 41 million light-years away when the light left.",
    next: 'Next, how a nearly smooth early universe grew into galaxies: tiny ripples, and how fast gravity can grow them.',
  },
  {
    title: 'Structure Formation',
    group: 'Cosmology',
    Component: StructureFormationExperiment,
    learned:
      'A region that starts slightly denser than average grows only in step with the size of the universe while matter dominates, and dark energy slows it later. Dark matter can start growing earlier than ordinary matter, which gives it a head start.',
    next: 'Next, we follow the expansion into the future: does it ever stop?',
  },
  {
    title: 'The Fate of the Universe',
    group: 'Cosmology',
    Component: FateOfTheUniverseExperiment,
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1).
    learned:
      'With only matter, the expansion slows down forever without quite stopping. With dark energy, each doubling of the universe takes about the same time as the one before, so the growth becomes steady and endless.',
    next: 'Next, a new chapter, Black Holes and Strong Gravity, begins with a simple question: how small would an ordinary object have to be squeezed to become a black hole?',
  },
  {
    title: 'How Small Is a Black Hole?',
    group: 'Black Holes and Strong Gravity',
    Component: BlackHoleSizeExperiment,
    learned:
      'Any mass becomes a black hole if all of it is squeezed inside its horizon radius, 2GM/c². That radius is proportional to the mass, about 3 kilometers for each Sun. Real objects are far from that limit: the Sun would have to shrink about 236,000 times and Earth about 720 million times, while a neutron star is only about 3 times too big.',
    // Wording approved by the owner on 2026-10-10 (CLAUDE.md §28.1): changed to point to Experiment 2.
    next: 'Next, time near a black hole: how much does gravity slow a clock that is held close to the horizon?',
  },
  {
    title: 'Time Near a Black Hole',
    group: 'Black Holes and Strong Gravity',
    Component: TimeNearBlackHoleExperiment,
    // Wording approved by the owner on 2026-10-10 (CLAUDE.md §28.1).
    learned:
      'A clock held still near a black hole ticks more slowly than a clock far away, by the factor √(1 − r_s ÷ r). It depends only on how many horizon radii away the clock is, so it is the same for a small black hole and a giant one. The factor falls toward zero at the horizon. The simple formula from the earlier experiments is accurate far away and fails near the horizon.',
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1): changed to point to Experiment 3.
    next: 'Next, orbits near a black hole: is it safe to circle one at any distance?',
  },
  {
    title: 'Orbits Near a Black Hole',
    group: 'Black Holes and Strong Gravity',
    Component: OrbitsNearBlackHoleExperiment,
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1).
    learned:
      'In ordinary gravity, a circular orbit that gets a small nudge only wobbles, at any distance. In the exact theory, there is a last safe circular orbit at 6GM/c², which is 3 horizon radii, the same number for every black hole. At or inside it, a small nudge sends the probe spiraling into the black hole. Far away, the two rules give nearly the same orbit.',
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1): changed to point to Experiment 4.
    next: 'Next, light near a black hole: how much does it bend light, and can light be trapped?',
  },
  {
    title: 'Light Near a Black Hole',
    group: 'Black Holes and Strong Gravity',
    Component: LightNearBlackHoleExperiment,
    // Wording approved by the owner on 2026-10-11 (CLAUDE.md §28.1).
    learned:
      'Close to a black hole, light is bent far more than the simple formula from Gravity and Curved Spacetime says. There is a critical aim, about 2.6 horizon radii, the same for every black hole: light aimed closer than that is captured, even though it was aimed to miss the edge. Light aimed just outside it swings right round the black hole before it escapes, because light itself can circle at 1.5 horizon radii.',
    // Wording approved by the owner on 2026-10-11 (CLAUDE.md §28.1): changed to point to Experiment 5.
    next: 'Next, falling in: what does a traveler who falls into a black hole experience, and does a far-away observer agree?',
  },
  {
    title: 'Falling In',
    group: 'Black Holes and Strong Gravity',
    Component: FallingInExperiment,
    // Wording approved by the owner on 2026-10-11 (CLAUDE.md §28.1).
    learned:
      "A traveler who falls straight into a black hole reaches the horizon after a finite time on their own watch, while a clock far away reads later and later, without limit, as the traveler nears the horizon. They are different clocks, and neither is the real time. What the traveler feels is the stretching, the difference in pull between head and feet. It grows very fast closer in, and at the horizon it is far larger for a small black hole than for a giant one, so crossing a giant black hole's horizon is, locally, unremarkable.",
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1): changed to point to Experiment 6.
    next: 'Next, seeing the fall from far away: what does an observer far from the black hole actually receive, and do they ever see the traveler cross?',
  },
  {
    title: 'Seeing the Fall From Far Away',
    group: 'Black Holes and Strong Gravity',
    Component: SeeingTheFallExperiment,
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1). Shown only after the tutor's explanation.
    learned:
      "A far-away observer receives a falling traveler's flashes further and further apart, even though the traveler sent them at equal steps of their own watch. The stretching comes from two effects that multiply: gravity slowing the traveler's watch, and the traveler moving away. It has no limit near the horizon, so the flash sent at the horizon never arrives. The observer never sees the traveler cross, yet the traveler's own watch reaches the horizon in a finite time. These are two descriptions of the same event, and neither is the real time.",
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1): changed to point to Experiment 7.
    next: 'Next, the color of the fall: what color does the traveler\'s light have when it reaches the far-away observer?',
  },
  {
    title: 'The Color of the Fall',
    group: 'Black Holes and Strong Gravity',
    Component: ColorOfTheFallExperiment,
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1). Shown only after the tutor's explanation.
    learned:
      "The crests of a light wave are stretched apart just as the flashes in Black Holes 6 were, by the same stretch factor, so the wavelength the observer receives is the lamp's wavelength times that factor. A falling traveler's green lamp turns redder (this is called redshift), leaves visible light well before the horizon, and goes on into infrared and then microwaves, with no limit near the horizon. Two effects multiply to give the stretching: gravity slowing the traveler's clock, and the traveler moving away. The color depends only on the distance in horizon radii, not on the mass of the black hole.",
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1): changed to point to Experiment 8.
    next: 'Next, spinning black holes: does the direction a probe circles, and how fast the black hole spins, change where orbits are safe?',
  },
  {
    title: 'Spinning Black Holes',
    group: 'Black Holes and Strong Gravity',
    Component: SpinningBlackHoleExperiment,
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1). Shown only after the tutor's explanation.
    learned:
      "A black hole can spin, and the space around it is dragged around in the direction of the spin (frame dragging). That moves the last safe orbit: closer in for a probe circling with the spin, farther out for one circling against it. At a spin of 0.9 they are at 1.16 and 4.36 reference radii, where a black hole that does not spin has 3. The horizon gets smaller, and the closer in the last safe orbit is, the more of its rest-mass energy a probe gives up on the way down (15.6% with the spin, against 5.7% with no spin and 3.9% against it). In reference radii, all of this is the same for every black hole.",
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1): changed to point to Experiment 9.
    next: 'Next, how a black hole forms: what can hold up a dead star\'s core, and what happens when nothing can?',
  },
  {
    title: 'How a Black Hole Forms',
    group: 'Black Holes and Strong Gravity',
    Component: BlackHoleFormationExperiment,
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1). Shown only after the tutor's explanation.
    learned:
      "A dead star's core is held up only by pushes that run out at certain masses. Electrons hold up a white dwarf, which gets smaller as it gets heavier, up to 1.44 Suns (the Chandrasekhar limit). Neutrons hold up a neutron star, about 12 to 13 km in radius, up to somewhere between about 2 and 3 Suns, which is not known exactly. Above that, nothing known holds the core up, so it collapses until it is inside its horizon: a black hole. The heavier the core, the closer it gets to its own horizon before that happens.",
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1): changed to point to Experiment 10.
    next: 'Next, Hawking radiation: does a black hole slowly disappear?',
  },
  {
    title: 'Hawking Radiation',
    group: 'Black Holes and Strong Gravity',
    Component: HawkingRadiationExperiment,
    // Wording approved by the owner on 2026-10-12 (CLAUDE.md §28.1). Shown only after the tutor's explanation.
    learned:
      "A black hole is not perfectly black: it gives off a very faint heat, called Hawking radiation, and the smaller the black hole, the hotter it is (1 Sun: about 0.00000006 K). Heat flows from hot to cold, so a black hole hotter than its surroundings loses mass and one colder gains it. The cosmic microwave background is at 2.725 K, warmer than every black hole found in space, so today they gain mass. A lone black hole would take a time that grows as the cube of its mass to evaporate: about 2 × 10⁶⁷ years for 1 Sun, against the universe's 1.4 × 10¹⁰ years.",
    // Wording approved by the owner on 2026-11-21 (CLAUDE.md §28.1): changed to point to Black Holes 11, which sits after this chapter in the sidebar.
    next: 'Next, quasars: how can something so small shine brighter than a whole galaxy of stars?',
  },  {
    title: 'The Interval',
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: SpacetimeIntervalExperiment,
    // Wording approved by the owner on 2026-10-13 (CLAUDE.md §28.1); "What's next" is version A.
    learned:
      "Two observers who move differently can measure different times and different distances between the same two events. But there is one number they agree on. Square the time, square the distance, and subtract. For two ticks of one clock, the answer came out the same for the lab, for the clock itself and for the passing observer, however fast each was moving. It is called the interval squared, and its square root, the interval, is the time the clock's own face shows between the two ticks. It is a little like a stick on a table. As you turn the stick, its east-west and north-south parts change, but its length does not. The comparison is not exact, though. A stick's length comes from adding the squares of its parts, while the interval comes from subtracting them, and this experiment did not explain why.",
    next: "You saw this for one pair of events: two ticks of one clock, measured by three observers. Next, we ask whether the same number can be found for other pairs of events, and how what an observer actually sees, because of the light that reaches them, differs from what they measure.",
  },
  {
    title: 'Light Cones',
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: LightConesExperiment,
    // Wording approved by the owner on 2026-10-13 (CLAUDE.md §28.1). Shown only after the tutor's explanation.
    learned:
      "Whether one event can affect another depends on whether a signal could cover the distance between them in the time available. Light is the fastest signal, so the events a flash of light from an event could reach make up its light cone. Measure the time in seconds and the distance in light-seconds. If there is more time than distance, something slower than light could make the trip; if the two are equal, only light could; if there is less time than distance, nothing could. Squaring the time and the distance and subtracting, as in the last experiment, gives a positive number, zero or a negative number in those three cases. Different observers measure different times and distances, but they all get the same sign, so they all agree on which case an event is. Physicists call the three cases timelike, lightlike and spacelike. The comparison with a shout across a field is not exact, because observers can disagree about how fast sound goes, but they all agree on how fast light goes.",
    next: "You saw which events can be reached from one event, and that every observer agrees on it. This experiment left the order of events alone. Next, we ask whether observers can disagree about which of two events came first, and what that means for cause and effect.",
  },
  {
    title: 'Cause Before Effect',
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: CauseBeforeEffectExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1). Shown only after the tutor's explanation.
    learned:
      "Two observers can disagree about which of two events came first, but only for some pairs of events. If an event is inside or on the edge of another event's light cone, then something could travel from the first to the second, and every observer finds the first one first. If an event is outside the cone, then nothing could make the trip, and an observer moving fast enough can find the order reversed. For example, take an event 3 seconds after O and 5 light-seconds away. The lab finds it 3.00 seconds after O, but an observer passing at +0.9c finds it 3.44 seconds before O. The reason is that every observer's same-moment line through O is tilted by their speed. Their speed is always below the speed of light, so the line is always flatter than the edge of the cone. Events inside the cone always stay on the later side of it, and events outside the cone can end up on the earlier side. The events whose order can change are exactly the ones that could not be cause and effect, so no observer ever finds a cause after its effect. If something could go faster than light, this protection would fail. At everyday speeds, the order changes only for events millions of light-seconds apart, so we never notice it.",
    next: "Everything in this experiment was the order that each observer works out from their own ruler and clocks, after allowing for the time light takes to travel. It is not what the observer sees with their eyes. A later experiment looks at that difference.",
  },
  {
    title: 'What You See Is the Past',
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: SeeingThePastExperiment,
    // Wording approved by the owner on 2026-10-14 (CLAUDE.md §28.1). Shown only after the tutor's explanation.
    learned:
      "What a telescope shows is light that reached it now, and that light left the spaceship earlier. So a moving spaceship is not where it looks to be, and its image can seem to move at a different speed from the spaceship. A spaceship coming toward the lab looks faster than it is, and one going away looks slower, because each later picture has a shorter or longer trip. For example, a spaceship flying toward the lab at 0.6c covers 4 light-seconds in 6.67 seconds. The first image arrives at time 5.00 and the last at time 7.67, so the image covers the same distance in 2.67 seconds, which is 1.50c. An image that looks faster than light breaks no rule. The spaceship itself is below the speed of light, and nothing travels along the image. This effect comes only from the time light takes to travel, and it would happen even without relativity.",
    next: "You saw only where the spaceship looks to be, along one line. You did not see its brightness or color, or a spaceship moving across the line of sight. Next, we ask a different question about a moving thing: what do different observers find for its energy, its momentum and its mass?",
  },
  {
    title: 'Energy, Momentum and Mass',
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: EnergyMomentumExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1). Shown only after Part 3's tutor explanation.
    learned:
      "Different observers measure different energies and momenta for the same moving thing, but the combination E² − (pc)² is the same for all of them, and it is the square of the thing's mass. So mass is the number every observer agrees on, and a particle at rest still has energy, its rest energy mc². In a collision, the total energy and the total momentum are conserved for every observer, but the sum of the separate masses is not. Two lumps of mass m that meet at 0.6c each make one lump of mass 2.5 m, not 2 m, because their energy of motion becomes internal energy. What does not change is the mass of the whole system, worked out from its total energy and total momentum. The same holds when pieces are created or destroyed. An electron and a positron at rest turn into two pulses of light: the sum of the masses goes from 2 to 0, while the system's mass stays 2. Two beams of light can make a pair only if each has at least one rest energy. And a helium nucleus weighs 28.3 MeV, about 0.75 percent, less than its two protons and two neutrons, because that energy leaves when they bind.",
    next: "You saw particles and light along one line, and the formulas were used, not derived. Forces, acceleration, electric charge, and the force that holds a nucleus together were not shown. The next experiment applies the system's mass to a practical question: how much energy it takes to make a new particle, and how a particle decays.",
  },
  {
    title: 'Making New Particles',
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: MakingNewParticlesExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after
    // Part 2's tutor reaches its explanation.
    learned:
      "To make a new particle, the system's mass must reach the total mass of what comes out. Two head-on beams make all of their energy of motion usable, while a beam on a stationary target locks part of it into the motion of the whole system. For K = 10, 7.1 of the 10 is locked in, and the system's mass is 4.90 against 12.00. That is why colliders reach much higher masses. A particle can decay only into pieces that weigh less than it in total, with the difference becoming their energy of motion.",
    next: "The experiment used one line, no probabilities and two equal pieces. The next experiment goes back to what observers see, and asks which direction the light from a star comes from for a fast traveler.",
  },
  {
    title: 'Where is the star?',
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: AberrationExperiment,
    // Wording approved by the owner on 2026-10-16 (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after the tutor's
    // explanation.
    learned:
      "Two observers who move relative to each other measure different directions for the same ray of light, so a traveler sees the stars crowded toward the direction of travel and thinned out behind, and the faster the traveler, the stronger the crowding: for the star the lab sees sideways, the traveler sees it at 72.5 degrees at 0.3c, 53.1 degrees at 0.6c and 25.8 degrees at 0.9c. The cause is that a moving observer finds a different push from the light along the line of travel, while the push across it stays the same, and that changes the direction the light seems to come from. The two stars straight ahead and straight behind do not move. The stars themselves have not moved; it is the direction of the light, as each observer measures it, that differs.",
    next: "You saw only the direction of the light. Its colour changes too, which the next experiment shows.",
  },
  {
    title: 'Does the color change?',
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: DopplerShiftExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after the tutor's
    // explanation. The "What's next" pointer follows Decision 9 of the specification (a pointer to Experiment 9 only if the owner
    // approves that experiment's direction). The owner approved Experiment 9 on 2026-10-16, so it now points to it.
    learned:
      "Yes: two observers who move relative to each other measure different frequencies, and so different colors, for the same ray of light. A traveler sees starlight shifted toward blue ahead and toward red behind, by (1 + β cos θ) ÷ D: at 0.6c, 2.00 times the frequency straight ahead and 0.50 times straight behind. Even the star the lab sees sideways is shifted toward blue, by 1 ÷ D (1.25 at 0.6c), because the traveler's clock runs slow. The stars have not changed color.",
    next: "You saw only the colors. The stars' brightness changes too, which the next experiment shows, together with the direction and the color.",
  },
  {
    title: "The traveler's whole sky",
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: TravelerSkyExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after the tutor's
    // explanation. The "What's next" pointer follows Decision 7 of the
    // specification (a pointer to Experiment 10, the fast object looking rotated, now that the owner has chosen the order).
    learned:
      "A traveler's whole sky differs from the lab's in three linked ways: the stars are crowded ahead, shifted toward blue ahead and toward red behind, and brighter ahead and dimmer behind, by ((1 + β cos θ) ÷ D)²: at 0.6c, 4.00 times as bright straight ahead and 0.25 times straight behind. Even the star the lab sees sideways is brighter, by 1 ÷ D² (1.56 at 0.6c). A star is brighter exactly when it is bluer. The stars have not changed.",
    next: "You saw stars, which are points. The next experiment asks what a fast object with a shape looks like.",
  },
  {
    // Renamed in the audit of 2026-11-25 (docs/audit/spacetime-geometry/10-draft-wording.md, Question 1): the old title gave away the answer to Prediction 1.
    title: 'What does a fast cube look like?',
    group: 'Spacetime Geometry: What Is Real, What Is Seen',
    Component: RotatedObjectExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after the tutor's
    // explanation. "What's next" points to the closing recap below it on the page (Decision 2 of closing-synthesis.md, approved 2026-10-16).
    learned:
      "A camera records the light that arrives at one moment, and light from the far side of an object left earlier, when the object was farther back. So a very fast cube is photographed turned, not squashed: its front face is contracted to D × its side and its trailing face, of width β × its side, comes into view, exactly like a cube at rest turned by arcsin β (at 0.6c, 0.80 + 0.60 = 1.40 wide, as a cube turned 36.9 degrees). The cube has not turned, and the lab's ruler still measures it as shorter: measured and seen are different questions.",
    next: "This is the last experiment of this group. \"Putting It All Together\", below on this page, steps back and shows how the ten experiments fit together.",
  },
  {
    title: 'Two measurements of the expansion rate',
    group: 'Cosmic Horizons',
    Component: HubbleTensionExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after the tutor's
    // explanation, which is not built yet.
    learned:
      "Two kinds of measurement of how fast the universe is expanding disagree. The microwave background gives 67.4 ± 0.5, and the distance ladder gives about 73 (73.04 ± 1.04 in 2022, 73.50 ± 0.81 in 2026), which is about 5 to 6 sigma apart, where sigma is the gap divided by the combined uncertainty. JWST's sharper images did not change the nearby-universe value, and a third method gives about 70, in between. Nobody knows whether a hidden error or new physics is behind it.",
    next: 'The next experiment asks whether dark energy, the other big unknown of the expansion, changes over time.',
  },
  {
    title: 'Does dark energy change?',
    group: 'Cosmic Horizons',
    Component: EvolvingDarkEnergyExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after the tutor's
    // explanation. Every number is the published one the experiment uses (DESI arXiv:2503.14738 and 2607.27410, DES arXiv:2511.07517).
    learned:
      "Dark energy might not be constant. DESI's 2025 data, combined with the microwave background and a collection of supernovae, fit a dark energy that changes over time slightly better than a constant one, by 2.8 to 4.2 sigma depending on the supernova collection. The effect on distances is small, about 1 to 3 percent at redshift 0.5 for the published fits, so only very large surveys can see it. The preference fell from 4.2 to 3.2 sigma when the Dark Energy Survey supernovae were recalibrated, and DESI's July 2026 Lyman-alpha analysis, on its own, agrees with a constant dark energy, though the combined preference stays at 2.7 to 3.2 sigma. None reaches the 5 sigma bar, so this is a hint, not a discovery: Contested, as of December 2026.",
    next: 'The next experiment looks at a tension that went away: how lumpy is the universe, and why a disagreement between surveys shrank when a measurement was improved.',
  },
  {
    title: 'How lumpy is the universe?',
    group: 'Cosmic Horizons',
    Component: LumpinessExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after the tutor's explanation.
    // Every number is the published one the experiment uses (KiDS arXiv:2007.15633 and 2503.19441, DES arXiv:2602.10065, Planck as quoted by KiDS-Legacy).
    // "What's next" was changed on 2026-10-19, at the owner's request after Experiment 4 was built, to point to Experiment 4 (Decision 13 had kept it silent until then); the owner approved the new sentence on 2026-10-19.
    learned:
      "Lensing measures how lumpy matter is today, summarised in one number, S₈ = σ₈ × √(Ωm ÷ 0.3). The microwave background predicts about 0.834 ± 0.016. The Kilo-Degree Survey's first full analysis (2020) gave 0.759, about 3 sigma below that. Its re-analysis of the complete survey (2025) gave 0.815, in agreement with the microwave background (0.73 sigma in the paper's own comparison); the authors say the rise comes mainly from improved calibration of how far away the lensed galaxies are, together with new sky area and better image processing. But the Dark Energy Survey's 2026 Year 6 result (0.798 or 0.783) is still 2.0 to 2.3 sigma below, in its own paper's comparison. So a tension went away in one survey, stayed in another, and a third (Subaru's reanalysis) moved toward the microwave-background value, from 0.769 to 0.804, and a 2026 review finds survey-specific systematic effects may contribute, while physics beyond the standard model remains possible. Contested, as of December 2026.",
    next: 'The next experiment asks whether the universe, by the way it expands and clumps, can weigh a neutrino, and whether that agrees with what laboratories find.',
  },
  {
    title: 'Can the universe weigh a neutrino?',
    group: 'Cosmic Horizons',
    Component: NeutrinoMassExperiment,
    // Wording approved by the owner on 2026-10-19 (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after the tutor's explanation.
    // Every number is the published one the experiment uses (DESI arXiv:2503.14744 and 2607.27410, Planck arXiv:1807.06209, NuFIT 6.0 arXiv:2410.05380).
    // "What's next" says nothing about Experiment 5 until it has an approved specification (Decision 13).
    learned:
      "Neutrinos left over from the Big Bang fill space, and the sky can weigh them, because even a tiny mass changes how the universe expanded and how matter clumped. For three equal masses adding up to 0.06 eV, the neutrinos turn from light-like to matter-like about 74 million years after the Big Bang, long after the microwave background was released (380,000 years). They make up well under 1 percent of the matter, and smooth the smallest clumps by about 3.6 percent. Oscillation experiments set a floor on the total of about 0.059 eV, or about 0.099 eV if the masses are in the inverted order. The sky's ceiling has come down from 0.12 eV (Planck, 2018) to 0.0642 eV (DESI, March 2025) to 0.0592 eV (DESI, July 2026), almost level with the normal-ordering floor (0.0588 eV) and below the inverted-ordering floor (0.0989 eV). DESI's March 2025 paper reported a 3 sigma tension with the floor, and allowing a changing dark energy relaxes the limit to 0.163 eV. Possible explanations are a data or analysis choice, a different dark energy, or new neutrino physics; none is established, and no result reaches 5 sigma. This model shows why a tiny mass leaves a mark, not DESI's limit itself. Contested, as of December 2026.",
    next: 'The next experiment asks how early galaxies can form: what the redshift of the most distant galaxy confirmed with a spectrum tells us about time and distance.',
  },
  {
    title: 'How early can galaxies form?',
    group: 'Cosmic Horizons',
    Component: EarliestGalaxiesExperiment,
    // Draft wording for the owner's review (CLAUDE.md §28.1), from the specification's chapter summary. Shown only after the tutor's explanation.
    // Every number is the one the experiment uses (the model's, at Planck's expansion rate) or the published one (Naidu et al., arXiv:2505.11263).
    // "What's next" says nothing about Experiment 6 until it has an approved specification (Decision 12).
    learned:
      "A redshift of 14.44, the most distant galaxy confirmed with a spectrum (MoM-z14; even a measured redshift can move in its last decimal place, as another galaxy's went from 14.32 to about 14.18, and no galaxy beyond 14.44 had been confirmed with a spectrum as of December 2026), means its light was stretched 15.44 times on the way to us, so ultraviolet light that left at 121.6 nm arrived at about 1,877 nm, in the near-infrared, which is why Webb was needed. In the model, that light left about 284 million years after the Big Bang (the paper says 280), only about 2 percent of the universe's present age of 13.8 billion years. It travelled for about 13.5 billion years, and the galaxy was about 2.2 billion light-years away when the light left and is about 33.85 billion light-years away now. The survey behind it implies about 182 times the number of bright galaxies the models used before Webb predicted, in a range from 77 to 511 times, which is one survey's estimate (another paper argues some redshifts may be biased, so the count could change). The age and the distance come from how the universe expands, so the puzzle is how galaxies could form so early, not the age shown here. Proposed explanations include short, strong bursts of star formation and very efficient early star formation. None is settled. This model gives ages and distances. It does not model how galaxies form, so it cannot say which explanation is right. Strong evidence that these galaxies exist; Open: what built them so fast, as of December 2026.",
    next: 'The next experiment turns to dark matter and asks where it is: what can a search that finds nothing still teach us?',
  },
  {
    title: 'Where is the dark matter?',
    group: 'Cosmic Horizons',
    Component: DarkMatterSearchesExperiment,
    // Draft chapter summary, for the owner's line-by-line approval (CLAUDE.md §28.1). Every number is the one the experiment uses or the published one
    // (LZ, arXiv:2410.17036 and arXiv:2609.02823; the SLAC release of 8 December 2025). "What's next" says nothing about Experiment 7 until it has an
    // approved specification.
    learned:
      "A search that sees nothing still teaches something: it rules out every interaction strong enough that seeing nothing would have been less than a 1-in-10 accident. That limit sits where a search would expect about 2.3 bumps, so a particle ten times weaker, searched for ten times longer, is expected to give the same 2.3, and more data tests weaker interactions. With no background, LZ's limit of 2.2 × 10^-48 cm² after 280 live days would fall to about 6.2 × 10^-49 cm² after 1,000, and with a background that grows with the data, only to about 1.2 × 10^-48 cm² (two idealised rules, not LZ's forecast). Neutrinos from the Sun are a real signal and also a background: LZ saw the boron-8 kind at 4.5 sigma, above PandaX-4T's 2.64 and XENONnT's 2.73. LZ's 2026 search reported one event at 248 keV, at 3.4 sigma, the largest local significance across the models tested. Counting all the places the search looked, LZ gives 2.6 sigma, below the 3 sigma of evidence (about 14 independent places would do this, as an illustration). The collaboration says the event does not establish a dark matter origin, so it is a hint, not a discovery, and what it is remains open. This experiment is a counting model: it does not reproduce LZ's limits, and it cannot say what the event is. Strong evidence about what dark matter is not; Open: what it is, and what one unexplained event means, as of December 2026.",
    next: 'The next experiment asks a different question about dark matter: do we need it at all, or does gravity itself change? It looks at pairs of stars that orbit very far apart.',
  },
  {
    title: 'Do we need dark matter, or does gravity change?',
    group: 'Cosmic Horizons',
    Component: WideBinariesExperiment,
    // Draft chapter summary, for the owner's line-by-line approval (CLAUDE.md §28.1). Every number is the one the experiment uses (the physics model's,
    // for a pair of 1.5 Suns) or a published one (the abstracts of arXiv:2311.03436, 2305.04613, 2309.10404, 2601.21728, 2603.11015 and 2602.24035).
    // "What's next" points to Experiment 8 (the owner approved fixing it on 2026-10-21; wording for the owner's approval).
    learned:
      "Two stars very far apart orbit slowly, at v = √(G × M ÷ s): a pair of 1.5 Suns moves at about 1,154 m/s at 1,000 AU and only about 365 m/s at 10,000 AU, where the pull is about 8.9 × 10^-11 m/s², 0.74 of a₀ and about 110 billion times weaker than the Earth's. If a modified law of gravity made that pull 1.4 times as strong, the speed would be √1.4 = 1.183 times higher, about 18 percent (432 m/s in place of 365), and not 40 percent, because the square of the speed follows the pull. Dark matter would add almost nothing inside a pair (about 1.3 × 10^-4 of a Sun inside 30,000 AU, a rough estimate), so a speed-up would not be hidden mass. But hidden companions can fake one: if 1 pair in 5 is secretly a triple moving twice as fast, the average is 0.8 × 1 + 0.2 × 2 = 1.20, a fake boost of 20 percent, and about 18.3 percent of triples would fake the whole expected boost. As of December 2026 the published results disagree (Gaia's Data Release 4 came out on 2 December 2026, and we have not found a wide-binary result from it yet): Banik and colleagues (2024, 8,611 binaries) report that Newton's law is preferred at 19 sigma; Chae (2023, 26,615 binaries) reports a boost of 1.43 ± 0.06 at 10 sigma and Chae (2024, 2,463 binaries) about 5 sigma; and the same 36 binaries gave γ = 1.60 (Chae and colleagues, 2026, a value dominated by two systems) and γ = 1.00 when Saad and Ting modelled the orbits forward, and 1.56 with another way of working out the separation; Cookson and colleagues (2026) report no 20 percent enhancement in their cleanest sample. This experiment is a simple model: it did not analyse any Gaia data, decide between the teams, or say whether gravity changes or whether dark matter exists in some other form. Contested, as of December 2026.",
    next: 'The next experiment asks a different question about gravity: does antimatter, matter’s mirror image, fall down, fall up, or fall at a different rate, and what can a measurement with a give or take really tell us?',
  },
  {
    title: 'Does antimatter fall down?',
    group: 'Cosmic Horizons',
    Component: AntimatterGravityExperiment,
    // Draft chapter summary, for the owner's line-by-line approval (CLAUDE.md §28.1). Every number is the one the experiment uses (the physics model's) or a
    // published one (Nature 621, 716-722, and arXiv:2503.22471, whose plans are as of March 2025). "What's next" points to Experiment 9 (the owner asked for it on 2026-10-21; wording for the owner's approval).
    learned:
      "A ratio says how strongly gravity pulls on antimatter compared with ordinary matter: 1 means it falls like ordinary matter (4.9 metres in the first second), 0 means no pull, and −1 means it rises as far as matter falls. ALPHA measured (0.75 ± 0.13 ± 0.16) g in 2023, and this experiment combines the two give-or-takes into one, √(0.13² + 0.16²) = 0.206 (its own simplification). The ratio −1 is 8.49 sigma from the measurement, so falling up with the full strength of g is ruled out. No gravity (ratio 0) is 3.64 sigma away, disfavoured. And the ratio 1 is only 1.21 sigma away, which is compatible: the measurement cannot rule it out. That is why 0.75 does not show that antimatter falls more slowly, and does not show that it falls exactly like matter either. The same 0.75 with an error bar of ±0.10 would be 2.5 sigma from 1, and to see a difference of 1 percent at 3 sigma the error bar would have to be 0.0033. As of December 2026 the evidence is strong that antihydrogen is attracted to the Earth, to within about 20 percent (a December 2025 review says about 25 percent); in 2025 the team said a precision of 1 percent or better is possible in the existing machine, while the December review says it needs ten-fold cuts in two sources of systematic error, and other experiments, AEgIS and GBAR, plan different methods but have no result yet, and no newer free-fall result was found. The Antimatter Factory's last beams were on 31 August 2026, with a restart in stages from 2028. This experiment did not re-analyse ALPHA's data, model the trap or the simulation, or claim a new law of gravity. Strong evidence that antihydrogen is attracted to the Earth; Open: whether it falls exactly as ordinary matter does, as of December 2026.",
    next: 'The next experiment asks another question about gravity, this time with time: can a clock tell how high it is, and how small a height difference can the best clocks now notice?',
  },
  {
    title: 'Can a clock tell how high it is?',
    group: 'Cosmic Horizons',
    Component: ClockHeightExperiment,
    // Draft chapter summary, for the owner's line-by-line approval (CLAUDE.md §28.1). Every number is the one the experiment uses (the physics model's) or a
    // published one (Bothwell et al., Nature 602, 420-424; Zheng et al., Nature Communications 14; the BIPM's Resolution 4 of the 28th CGPM). "What's next"
    // points to Experiment 10 (the owner asked for it on 2026-10-21; wording for the owner's approval).
    learned:
      "A clock that is higher ticks a little faster than one lower down, by the fraction g × h ÷ c²: 9.81 × 1 ÷ (8.988 × 10^16) = 1.09 × 10^-16 for 1 metre, a straight line on the picture, because ten times the height gives ten times the fraction. The tiny fraction adds up: 3.44 nanoseconds after a year for 1 metre, 34.4 picoseconds for 1 centimetre and 3.44 picoseconds for 1 millimetre (31,557,600 seconds in a year). A clock's precision turns the rule round into the smallest height it can notice: a clock good to 10^-18 notices 9.2 millimetres, one good to 10^-19 notices 0.92 millimetre, and the JILA clock's 7.6 × 10^-21 would notice 0.070 millimetre. In 2022 JILA compared the top and bottom of a cloud of about 100,000 strontium atoms about a millimetre tall: the effect, 1.09 × 10^-19, was 14.4 times its precision. In the Wisconsin team's 2022 to 2023 measurement across 1 centimetre, 12.4 ± 0.7 ± 2.5 (in units of 10^-19 per centimetre) was 0.58 sigma from the expected 10.9, which is compatible. The two clocks tick at different rates when compared; neither slows time in an absolute way. Clocks have already measured height differences in field tests, as proofs of principle (about 1,000 metres in 2018 and 450 metres in 2020), but measuring heights with clocks is not yet routine, and redefining the second is a plan: on 13 to 15 October 2026 the 28th CGPM did not adopt a new definition and asked for a proposal in 2030, noting no consensus on which atom or atoms to use. This experiment is a simple model with one constant g: it does not model an optical clock, analyse any laboratory's data, or show that the second will be redefined. Settled: a higher clock ticks faster, seen across about a millimetre, a centimetre and, in field tests, hundreds of metres to a kilometre; Demonstrated in principle, not yet routine: measuring heights with clocks; Being worked toward: redefining the second, as of December 2026.",
    next: 'The next experiment asks the same question about a clock on the Moon: does time tick faster there than on the Earth, and by how much?',
  },
  {
    title: 'Does time tick faster on the Moon?',
    group: 'Cosmic Horizons',
    Component: LunarClocksExperiment,
    // Draft chapter summary, for the owner's line-by-line approval (CLAUDE.md §28.1). Every number is the one the experiment uses (the physics model's) or a
    // published one (Ashby and Patla, The Astronomical Journal, 2024; the BIPM's Resolution 6 of the 28th CGPM). "What's next" says nothing about Experiment 11
    // until it has an approved specification.
    learned:
      "A clock is slowed, compared with a clock far from everything, by the fraction Φ ÷ c² + v² ÷ (2 × c²): gravity (how deep in gravity the clock sits) plus motion. A clock on the Earth's equator is slowed by 6.97 × 10^-10, almost all of it from the Earth's gravity (6.95 × 10^-10; the spin adds 1.2 × 10^-12). A clock on the Moon's surface is slowed by only 4.87 × 10^-11: the Moon's own gravity 3.14 × 10^-11, the Earth's pull at the Moon's distance 1.15 × 10^-11 and the Moon's motion round the Earth 5.8 × 10^-12. The difference, 6.48 × 10^-10, means the Moon's clock ticks faster than the Earth's, by 55.97 microseconds a day (NIST's calculation gives 56.02), about 1.7 milliseconds a month and 20 milliseconds a year. The two clocks tick at different rates when compared; neither is slowed or sped up in an absolute way. The sign depends on the place: the International Space Station's clock loses 24.6 microseconds a day on the Earth's equator, a GPS clock gains 38.6 and a clock in an orbit 100 km above the Moon gains 54.8; round the Moon an orbiting clock matches one on the surface at 869 km altitude, half a Moon radius. Some sources quote 58.7 microseconds a day: that is the gain of a clock out in space at the Moon's distance, which the Moon's own gravity does not slow. A clock sitting on the Moon is slowed by 2.7 microseconds a day by the Moon's gravity, so it gains about 56. The 56 microseconds is a calculation from relativity that has been tested with clocks on the Earth, in orbit and across small heights; as far as the sources read say, no clock on the Moon has yet been compared with one on the Earth, ACES on the International Space Station had not published a result, and the 28th CGPM of October 2026 supported an international lunar reference time scale based on TCL, without giving a rate difference or a date. This experiment is a simple model: it uses the Moon's average distance and speed, leaves out the Sun, and does not define a lunar time scale. Strong evidence that a lunar clock gains about 56 microseconds a day; Open: as far as the sources read say, no clock on the Moon has yet measured it, as of December 2026.",
    next: 'The next experiment asks the same question for the fastest spacecraft, NASA’s Parker Solar Probe, which flies close to the Sun: how much does its clock lag, and why is this the opposite of the Moon, where gravity and motion work against each other?',
  },
  {
    title: 'The fastest spacecraft: how much does its clock lag?',
    group: 'Cosmic Horizons',
    Component: FastestSpacecraftExperiment,
    // Draft chapter summary, for the owner's line-by-line approval (CLAUDE.md §28.1). Every number is the one the experiment uses (the physics model's) or a
    // published one (NASA's pages of 18 December 2025 and 10 September 2026, the Guinness World Records entry). "What's next" named no experiment, because
    // Experiment 12 has no approved specification.
    learned:
      "Near the Sun, gravity and motion both slow a clock, and by almost the same amount. Parker Solar Probe, at its closest point (6.17 million km above the Sun's surface, 192.22 km/s), is slowed compared with a clock far from everything by 2.15 × 10^-7 from the Sun's gravity (GM ÷ (r × c²)) and 2.06 × 10^-7 from its motion (v² ÷ (2 × c²)): 4.21 × 10^-7 in all, like two leaks that add. A clock on the Earth is slowed by 1.55 × 10^-8 (the Earth's own gravity, the Sun's gravity at 1 AU, and the Earth's speed round the Sun), so the probe's clock falls behind it by 4.05 × 10^-7, which is 35.0 milliseconds a day at that point (about 36 against a clock far from everything). This is not a steady rate. As the probe moves out on its 88-day oval orbit, gravity's part falls about 16 times and motion's part about 256 times (the probe slows from 192 to 12 km/s, and the part depends on the square of the speed), so in this model the lag shrinks to zero at 0.70 AU and the probe's clock is slightly ahead of the Earth's beyond that (0.1 millisecond a day at the far end, a model number). If the closest-point rate lasted a whole orbit the lag would be 3.08 seconds; averaged over the real orbit it is 0.173 seconds. The distance and speed are NASA's (the distance matched on every pass since, and the speed on seven up to the 29th, on 4 September 2026; the 30th, on 1 December 2026, was again within 3.8 million miles, with no speed given), and the formula has been tested with clocks on the Earth and in orbit; the lag itself is a calculation, and the sources read for this page do not report the mission measuring it. This experiment did not follow the real orbit, include the Sun's spin or shape, or say how the mission keeps or corrects its clock. Status, as of December 2026: Settled (the probe's distance and speed, and the physics); a calculation, not a measurement by this mission (the lag).",
    next: 'Experiment 12 turns from clocks to the stars themselves. It looks at Betelgeuse, a star near the end of its life, and asks whether it has a companion hiding next to it.',
  },
  {
    title: 'A star near the end of its life: what is Betelgeuse, and does it have a companion?',
    group: 'Cosmic Horizons',
    Component: BetelgeuseCompanionExperiment,
    // Draft chapter summary, for the owner's line-by-line approval (CLAUDE.md §28.1). Every number is the one the experiment uses (the physics model's) or a published one
    // (Howell and others 2025; Goldberg and others 2024; Joyce and others 2020; the 2026 papers of Dupree and others and of Matthews and others). "What's next" names no
    // experiment, because Experiment 13 had no approved specification when this summary was written; its "What's next" now points to Experiment 13 (owner approval pending).
    learned:
      "A red supergiant is a star that has used up the hydrogen in its core and swollen, and Betelgeuse is one. Its size comes from an angle and a distance: half of 41 milliarcseconds × 168 parsecs × 0.001 gives a radius of 3.44 AU (741 times the Sun's), so its surface would reach past Mars and stop short of Jupiter, however the distance is chosen within the papers' range of 153 to 195 parsecs. A companion orbiting at 8.60 AU, about 2.5 Betelgeuse radii, would take 5.77 years to go round (Kepler's third law), close to the star's long cycle of about 2,000 to 2,170 days. The orbit time tells us about the total mass, not about how it is shared, so the companion's mass comes from other methods that give different answers, from about 1.2 to 2 solar masses, one analysis excludes more than about 1.5, and ESO's July 2026 image points to about two to three. A faint spot at 1.5 sigma, which noise alone makes about 1 time in 15, is a hint and not a discovery; what makes the claim stronger is that it appeared where five predictions said it would, and that other kinds of data, the wake in the star's gas and the star's shape in radio waves, follow the same cycle. That is strong evidence but not a confirmation, and the next good chance for a direct look is 26 November 2027.",
    next: 'Experiment 13 follows a star that did explode. In May 2023 a supernova appeared in the galaxy M101, and the star that blew up had been photographed before. You will see where the energy of the explosion went, and how long ago its light left.',
  },
  {
    title: 'Catching a supernova in the act: what exploded, and where did the energy go? (SN 2023ixf)',
    group: 'Cosmic Horizons',
    Component: CatchingASupernovaExperiment,
    // Draft chapter summary, for the owner's line-by-line approval (CLAUDE.md §28.1). Every number is the one the experiment uses (the physics model's) or a published one
    // (Jacobson-Galan and others 2023; the mass estimates of the papers listed on the page; the 2026 paper). "What's next" names no experiment, because Experiment 14 has no
    // approved specification.
    learned:
      "A core-collapse supernova is what happens when the core of a very heavy star can no longer hold itself up: it falls in on itself, rebounds, and the outer layers are blown away, leaving a neutron star. SN 2023ixf, in the galaxy M101, was caught in May 2023, and the star had been photographed before it exploded. By a rough estimate the collapse frees about 4.3 × 10^53 erg, about 357 times everything the Sun will give out in its whole life. The blast's motion carries about 1 × 10^51 erg (1 part in 431) and the visible light about 1 × 10^49 erg (1 part in 43,104). Almost all the rest leaves as neutrinos, and none were reported from this supernova. The light we saw left the star 22.3 million years before May 2023, because M101 is 22.3 million light-years away. The first spectra showed dense gas that, at the authors' assumed 50 km/s, was shed 3 to 6 years before the explosion. How heavy the star was is contested: seven estimates run from 8 to 24 solar masses, and a 2026 paper argues that dust could hide about 9 solar masses.",
    next: 'Experiment 14 turns to the other kind of supernova, the explosion of a white dwarf. It asks whether a white dwarf has to reach its weight limit before it can explode, and looks at what two shells of calcium in an old remnant can tell us.',
  },
  {
    title: 'What makes a white dwarf explode? (the double-detonation remnant SNR 0509-67.5)',
    group: 'Cosmic Horizons',
    Component: WhiteDwarfExplosionExperiment,
    // Draft chapter summary, for the owner's line-by-line approval (CLAUDE.md §28.1). Every number is the one the experiment uses (the physics model's) or a published one
    // (Das and others 2025; Mandal and others 2026). "What's next" names no experiment, because Experiment 15 has no approved specification.
    learned:
      "A white dwarf is held up by electron degeneracy pressure, which can hold only up to a limit of about 1.4 Suns' worth of material (1.44 in the model used here), and the heavier it is the smaller it is: 0.6 Suns gives a radius of 1.41 Earth radii, 1.4 Suns only 0.25. Two routes to a Type Ia explosion have been proposed: the white dwarf grows to near the limit, or a thin helium layer ignites first and sets off the core, a double detonation. In SNR 0509-67.5, a remnant 300 to 350 years old in the Large Magellanic Cloud, astronomers found two separate shells of calcium, at 1.73 and 2.06 parsecs from the centre (5.6 and 6.7 light-years), 0.33 parsecs apart. The simulation that matches them has a core of 1.028 Suns and a helium layer of 0.027, 1.055 in all, which is 0.385 Suns (27 percent) below the limit. Radius divided by age gives average speeds of about 4,800 to 6,700 km/s, about 2 percent of the speed of light. That is strong evidence for this one remnant; one author reads the two shells another way, and how many white dwarfs explode like this is open. It matters because a distance worked out from brightness assumes the explosions are alike: a supernova 20 percent dimmer than assumed would give a distance 11.8 percent too large.",
    next: 'Experiment 15 turns from white dwarfs to neutron stars, the other dense leftovers of stars. It asks how big a neutron star is, and how heavy one can be before nothing can hold it up.',
  },
  {
    title: 'How big is a neutron star, and where do they end? (NICER and GW230529)',
    group: 'Cosmic Horizons',
    Component: NeutronStarSizeExperiment,
    // Chapter summary, wording approved by the owner on 2026-10-24 (CLAUDE.md §28.1). Every number is the one the experiment uses (the physics model's). "What's next" names no
    // experiment, because Experiment 16 has no approved specification.
    learned: neutronStarSummary(),
    next: 'Experiment 16 asks about a star that may have ended without a bright explosion: can a star’s core collapse into a black hole while the star simply fades from view?',
  },
  {
    title: 'A star that vanished: can a star become a black hole without exploding? (M31-2014-DS1)',
    group: 'Cosmic Horizons',
    Component: FailedSupernovaExperiment,
    learned: failedSupernovaSummary(),
    next: 'Experiment 17 asks a different question about black holes. When two black holes merge, a little of their mass leaves as gravitational waves, so the new black hole is lighter. Does the surface of the black hole shrink too?',
  },
  {
    title: 'Does a black hole’s surface area ever shrink? (GW250114 and Hawking’s area theorem)',
    group: 'Cosmic Horizons',
    Component: HorizonAreaLawExperiment,
    // Chapter summary, draft wording for the owner's approval. Every number is the one the experiment uses (the physics model's).
    learned: horizonAreaLawSummary(),
    next: 'Experiment 18 asks what the new black hole does after the merger. Just after two black holes merge, the one they make is shaken, and it rings, a little like a struck bell. Does the pitch of that ringing match what the black hole’s mass and spin say it should be?',
  },
  {
    title: 'Do black holes ring like bells? (GW250114’s ringdown and the “no-hair” test)',
    group: 'Cosmic Horizons',
    Component: BlackHoleRingdownExperiment,
    // Chapter summary, draft wording for the owner's approval. Every number is the one the experiment uses (the physics model's).
    learned: blackHoleRingdownSummary(),
    next: 'Experiment 19 asks about black holes that seem too heavy to exist. Single stars should leave no black holes in a range of masses, yet the heaviest merger seen so far contains black holes in or above that range. How could that be?',
  },
  {
    title: 'Black holes that should not exist: the heaviest merger (GW231123)',
    group: 'Cosmic Horizons',
    Component: HeaviestMergerExperiment,
    // Chapter summary, draft wording for the owner's approval. Every number is the one the experiment uses (the physics model's). "What's next" named no experiment, because
    // Experiment 21 (the shadow) now has one: this "What's next" is draft wording for the owner's approval.
    learned: heaviestMergerSummary(),
    next: 'Experiment 20 asks how a black hole looks from Earth. Light bent into a black hole leaves a dark shadow against the glowing gas around it, and the Event Horizon Telescope has photographed two of them. How big should such a shadow look?',
  },
  {
    title: 'Can we photograph a black hole’s shadow? (Event Horizon Telescope)',
    group: 'Cosmic Horizons',
    Component: BlackHoleShadowExperiment,
    // Chapter summary, draft wording for the owner's approval. Every number is the one the experiment uses (the physics model's).
    learned: blackHoleShadowSummary(),
    // "What's next" named no experiment, because Experiment 22 (the hum) now has one: this "What's next" is draft wording for the owner's approval.
    next: 'Experiment 21 asks about much heavier black holes, and about a very different kind of detector. Pairs of supermassive black holes should send out gravitational waves too, but waves very different from the ones LIGO detects. How could they be detected, using stars as clocks?',
  },
  {
    title: 'Does the universe hum? (pulsar timing arrays)',
    group: 'Cosmic Horizons',
    Component: PulsarTimingBackgroundExperiment,
    // Chapter summary, draft wording for the owner's approval. Every number is the one the experiment uses (the physics model's).
    learned: pulsarTimingBackgroundSummary(),
    // "What's next" now points to Experiment 23: this is draft wording for the owner's approval. It does not give away either of Experiment 23's predictions.
    next: 'Experiment 22 asks about the other end of the story of black holes: how fast one can grow. The very heavy black holes that the James Webb Space Telescope finds in the young universe had to start small and feed, and there is a limit on how fast a black hole can feed. Was there enough time?',
  },
  {
    title: 'How fast can a black hole grow? (the little red dots)',
    group: 'Cosmic Horizons',
    Component: BlackHoleGrowthExperiment,
    // Chapter summary, draft wording for the owner's approval. Every number is the one the experiment uses (the physics model's).
    learned: blackHoleGrowthSummary(),
    // "What's next" now points to Experiment 24: this is draft wording for the owner's approval. It does not give away either of Experiment 24's predictions.
    next: 'Experiment 23 turns from black holes to our own neighbourhood. In 2025 a comet from another star, 3I/ATLAS, passed the Sun and left again. How did the Sun’s gravity shape its path?',
  },
  {
    title: 'A visitor from another star (how far does the Sun bend its path?)',
    group: 'Cosmic Horizons',
    Component: InterstellarVisitorExperiment,
    // Chapter summary, draft wording for the owner's approval. Every number is the one the experiment uses (the physics model's).
    learned: interstellarVisitorSummary(),
    next: 'Experiment 24 turns from a visitor passing the Sun to our own galaxy and its nearest large neighbour. Will the Milky Way and Andromeda collide? Two careful studies, a year apart, gave different answers.',
  },
  {
    title: 'Will the Milky Way and Andromeda collide? (two studies, two answers)',
    group: 'Cosmic Horizons',
    Component: LocalGroupCollisionExperiment,
    // Chapter summary: wording approved by the owner. Every number is the one the experiment uses (the physics model's).
    learned: localGroupCollisionSummary(),
    next: 'This is the last experiment of this group. “Putting It All Together”, below on this page, sorts the twenty-four findings by how settled they are, and a last chapter, “Looking back”, in the sidebar looks back over the whole project.',
  },
  // Appended at the end of the list so that the saved progress (kept by position in this list) is not disturbed; the sidebar and Previous/Next follow `groupOrder`, which puts this group
  // between "Spacetime Geometry" and "Cosmic Horizons".
  {
    title: 'Can a wormhole exist? (what would it take to hold one open?)',
    group: 'Evidence and Imagination: What Has Been Tested, What Has Not',
    Component: WormholeExperiment,
    // Chapter summary: wording approved by the owner. Every number is the one the experiment uses (the physics model's). "What's next" is a planned direction only: Experiment 2 has no specification yet.
    learned: wormholeSummary(),
    next: 'The next experiment in this group asks whether the past can be reached at all. A wormhole is one way the mathematics allows a closed path in time, and the question is what else would have to be true.',
  },
  {
    title: 'Can you travel back in time?',
    group: 'Evidence and Imagination: What Has Been Tested, What Has Not',
    Component: TimeTravelExperiment,
    // Chapter summary: wording approved by the owner (2026-10-30). "What's next" is a planned direction only: Experiment 3 has no specification yet.
    learned: timeTravelSummary(),
    next: 'The next experiment in this group looks at the speed limit this page leaned on: how two speeds combine when each is a large fraction of the speed of light, and what real measurements show.',
  },  {
    title: 'Can speeds simply be added?',
    group: 'Evidence and Imagination: What Has Been Tested, What Has Not',
    Component: AddingSpeedsExperiment,
    // Chapter summary and "What's next": Claude's DRAFT of 2026-10-30, for the owner's approval. "What's next" is a planned direction only: Experiment 4 has no specification yet.
    learned: addingSpeedsSummary(),
    next: 'The next experiment in this group turns to another prediction of special relativity that has been tested with real particles: how the ticking of a moving clock is slowed, shown by particles made high in the air that decay very quickly.',
  },
  {
    title: 'How long does a muon live?',
    group: 'Evidence and Imagination: What Has Been Tested, What Has Not',
    Component: MuonLifetimeExperiment,
    // Chapter summary and "What's next": wording approved 2026-10-31; "What's next" points to Experiment 5 (the Sun's delay of a radio signal) in plain words.
    learned: muonLifetimeSummary(),
    next: 'The next experiment in this group turns from motion to gravity: whether a radio signal that passes close to the Sun arrives late, and by how much.',
  },
  {
    title: 'How long does the Sun\'s gravity delay a radio signal?',
    group: 'Evidence and Imagination: What Has Been Tested, What Has Not',
    Component: SunDelayExperiment,
    // Chapter summary and "What's next": Claude's DRAFT of 2026-11-01, for the owner's approval. "What's next" is a planned direction only: Experiment 6 has no specification yet.
    learned: sunDelaySummary(),
    next: 'The next experiment in this group turns from the Sun to the early universe: why the first atomic nuclei came out in the proportions they did, and what the amounts of the lightest elements left in the sky tell us.',
  },
  {
    title: 'What was the early universe\'s recipe?',
    group: 'Evidence and Imagination: What Has Been Tested, What Has Not',
    Component: EarlyUniverseRecipeExperiment,
    // Chapter summary and "What's next": Claude's DRAFT of 2026-11-01, for the owner's approval. "What's next" is a planned direction only: Experiment 7 has no specification yet.
    learned: earlyUniverseRecipeSummary(),
    next: 'The next experiment in this group turns from the first minutes of the universe to the glow they left behind: whether the sky’s microwave glow is equally warm in every direction, and what that could tell us about our own motion.',
  },
  {
    title: 'Is the microwave sky equally warm in every direction?',
    group: 'Evidence and Imagination: What Has Been Tested, What Has Not',
    Component: MicrowaveDipoleExperiment,
    // Chapter summary and "What's next": wording approved by the owner on 2026-11-02. This is the last experiment of its group, so "What's next" points to the group that follows in the sidebar.
    learned: microwaveDipoleSummary(),
    next: 'This is the last experiment in this group. The group that follows, Cosmic Horizons, turns to recent results that are still being tested, beginning with two measurements of how fast the universe is expanding that do not agree.',
  },
  // Appended at the end of the list so that the saved progress (kept by position) is not disturbed; the sidebar and Previous/Next put it after "Hawking Radiation" through its group name.
  // Wording approved by the owner on 2026-11-21 (CLAUDE.md §28.1). Shown only after the tutor's explanation. The numbers are the physics module's (src/physics/quasarBrightness.ts).
  {
    title: 'Why Do Quasars Outshine Galaxies?',
    group: 'Black Holes and Strong Gravity',
    Component: QuasarBrightnessExperiment,
    learned:
      "A quasar is the very bright centre of a distant galaxy, powered by gas falling toward a supermassive black hole. 3C 273 gives out about 4 trillion Suns of light, about 160 times as much as the whole Milky Way (the sources differ, so this is good to about a factor of two). Two things explain it. First, falling toward a black hole turns a much larger share of a kilogram's mass into light than fusion does: 5.7 percent with no spin and up to about 42 percent in theory, against 0.71 percent for fusion, so the same light needs only about 4.7 Suns of mass a year instead of about 38 Suns of hydrogen. Second, a source whose brightness changes as a whole in a week (a week is the example used here) cannot be wider than the distance light travels in a week, about 1,200 AU, about 1 part in 5 million of the Milky Way's width. How the disk makes its light, what drives the jets and how fast a black hole can be fed are not modeled here.",
    next: 'This is currently the last experiment in this group. Cosmic Horizons 22 takes up a related question: how fast can a black hole grow?',
  },
  // Appended at the end of the list so that the saved progress (kept by position) is not disturbed; the sidebar and Previous/Next put it second through its group name.
  // Chapter summary and "What's next": Claude's DRAFT of 2026-12-20, for the owner's approval. "What's next" is a planned direction only: Chapter 1 (Hubble) has no specification yet.
  {
    title: 'Why go to space? (what the air lets through)',
    group: 'Our Eyes in Space',
    Component: WhyGoToSpaceExperiment,
    learned: whyGoToSpaceSummary(),
    next: 'The next chapter in this group looks at the most famous telescope above the air, the Hubble Space Telescope: how much more light its mirror gathers than an eye, and how sharp a picture it can make.',
  },
  // Appended at the end of the list so that the saved progress (kept by position) is not disturbed; the sidebar and Previous/Next put it after Chapter 0 through its group name.
  // Chapter summary and "What's next": Claude's DRAFT of 2026-12-21, for the owner's approval. "What's next" is a planned direction only: Chapter 2 (Chandra) has no specification yet.
  {
    title: 'Hubble: how much light, how sharp? (a mirror and the air)',
    group: 'Our Eyes in Space',
    Component: HubbleChapterExperiment,
    learned: hubbleChapterSummary(),
    next: 'The next chapter looks at Chandra, the X-ray telescope. Its mirrors are built differently from Hubble’s: they are nested like barrels, and X-rays “ricochet” off them at very shallow angles.',
  },
  // Appended at the end of the list so that the saved progress (kept by position) is not disturbed. Chapter summary and "What's next": Claude's DRAFT of 2026-12-21, for the owner's approval.
  // "What's next" is a planned direction only: Chapter 3 (Planck) has no specification yet.
  {
    title: 'Chandra: hot gas and mirrors like barrels (what makes X-rays, and how to catch them)',
    group: 'Our Eyes in Space',
    Component: ChandraChapterExperiment,
    learned: chandraChapterSummary(),
    next: 'The next chapter looks at Planck, a telescope for microwaves: the faint glow left over from the early universe, and why its detectors had to be cooled to a tenth of a degree above absolute zero.',
  },
  // Appended at the end of the list so that the saved progress (kept by position) is not disturbed. Chapter summary and "What's next": Claude's DRAFT of 2026-12-21, for the owner's approval.
  // "What's next" is a planned direction only: Chapter 4 (Gaia) has no specification yet.
  {
    title: 'Planck: the afterglow and the coldest detectors (how cold is the sky, and how cold must a detector be?)',
    group: 'Our Eyes in Space',
    Component: PlanckChapterExperiment,
    learned: planckChapterSummary(),
    next: 'The next chapter looks at Gaia, the telescope that is mapping the positions of stars: how far a star appears to shift in the sky over a year, and what that shift tells us about its distance.',
  },
  // Appended after Planck so that the saved progress (kept by position) is not disturbed. Chapter summary and "What's next": Claude's DRAFT of 2026-12-22, for the owner's approval.
  // "What's next" is a planned direction only: Chapter 5 (TESS) has no specification yet.
  {
    title: 'Gaia: the yearly shift and the map of the Milky Way (how big is a star’s shift, and how far can it reach?)',
    group: 'Our Eyes in Space',
    Component: GaiaChapterExperiment,
    learned: gaiaChapterSummary(),
    next: 'The next chapter looks at TESS, a telescope that watches for the tiny dimming of a star when a planet passes in front of it, and what that dimming tells us about the planet’s size.',
  },
  // Appended after Gaia so that the saved progress (kept by position) is not disturbed. Chapter summary and "What's next": Claude's DRAFT of 2026-12-22, for the owner's approval.
  // "What's next" is a planned direction only: Chapter 6 (Webb) has no specification yet.
  {
    title: 'TESS: the dip and the planet (how much does a planet dim its star?)',
    group: 'Our Eyes in Space',
    Component: TessChapterExperiment,
    learned: tessChapterSummary(),
    next: 'The next chapter looks at the James Webb Space Telescope: how the light of a very distant galaxy is stretched on its way to us, and where in the spectrum it lands when it reaches Webb.',
  },
  // Appended after TESS so that the saved progress (kept by position) is not disturbed. Chapter summary and "What's next": Claude's DRAFT of 2026-12-23, for the owner's approval.
  // "What's next" is a planned direction only: Chapter 7 (Euclid) has no specification yet.
  {
    title: 'Webb: the stretched light (where does a galaxy’s light land?)',
    group: 'Our Eyes in Space',
    Component: WebbChapterExperiment,
    learned: webbChapterSummary(),
    next: 'The next chapter looks at Euclid, a telescope that is mapping a huge part of the sky, and how much of it it can cover compared with Hubble.',
  },
  // Appended after Webb so that the saved progress (kept by position) is not disturbed. Chapter summary and "What's next": Claude's DRAFT of 2026-12-23, for the owner's approval.
  // "What's next" is a planned direction only: Chapter 8 (Roman) has no specification yet.
  {
    title: 'Euclid: the wide sky and the Moon (how much of the sky can one telescope map?)',
    group: 'Our Eyes in Space',
    Component: EuclidChapterExperiment,
    learned: euclidChapterSummary(),
    next: 'The next chapter looks at Roman, a telescope launched in 2026 that takes wide pictures like Euclid’s, and how many Hubble pictures fit in one of Roman’s.',
  },
  // Appended after Euclid so that the saved progress (kept by position) is not disturbed. Chapter summary and "What's next": Claude's DRAFT of 2026-12-23, for the owner's approval.
  {
    title: 'Roman: Hubble’s sharpness over a much wider view (how many Hubble pictures fit in one?)',
    group: 'Our Eyes in Space',
    Component: RomanChapterExperiment,
    learned: romanChapterSummary(),
    next: '“The Telescope Map”, below on this page, puts all eight telescopes side by side. The next chapter, “The Toolbox”, explains the techniques that they use.',
  },
  // Appended after Roman so that the saved progress (kept by position) is not disturbed. A reference chapter (Chapter 10 of this group): no prediction, no tutor, so no summary.
  // Built in eight steps (2026-12-24); see docs/experiments/our-eyes-in-space/chapter-10-toolbox.md.
  {
    title: 'The Toolbox: how the eight telescopes look (techniques, and who uses them)',
    group: 'Our Eyes in Space',
    Component: ToolboxChapter,
    learned: '',
    next: '',
  },
]

// The chapters in the order the sidebar shows them (by group, then by position in `chapters`). Previous and Next follow this order; the saved progress still uses positions in `chapters`.
const sidebarOrder = groupOrder.flatMap((groupName) => chapters.map((chapter, index) => ({ chapter, index })).filter(({ chapter }) => chapter.group === groupName).map(({ index }) => index))

const STORAGE_KEY = 'spacetime-explorer-progress'

interface Progress {
  currentChapter: number
  completed: number[]
  // Chapters whose tutor conversation was finished; their summary is shown.
  explained: number[]
}

// Two pages sit outside the numbered chapters: -1 is the Welcome screen, before chapter 0, and -2 is the Conclusion page, after the last chapter
// (docs/experiments/conclusion/00-conclusion-page.md). Neither is an experiment, and neither has a group or a summary.
const WELCOME = -1
const CONCLUSION = -2

function isChapterIndex(value: unknown): value is number {
  return Number.isInteger(value) && (value as number) >= CONCLUSION && (value as number) < chapters.length
}

function loadProgress(): Progress {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return {
        currentChapter: isChapterIndex(parsed.currentChapter) ? parsed.currentChapter : -1,
        completed: Array.isArray(parsed.completed) ? parsed.completed.filter(isChapterIndex) : [],
        explained: Array.isArray(parsed.explained) ? parsed.explained.filter(isChapterIndex) : [],
      }
    }
  } catch {
    // Storage unavailable or corrupt: start fresh.
  }
  // No saved progress means a first-ever visit: start on Welcome.
  return { currentChapter: -1, completed: [], explained: [] }
}

function saveProgress(progress: Progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Progress simply won't persist.
  }
}

export function App() {
  const [initialProgress] = useState(loadProgress)
  const [currentChapter, setCurrentChapter] = useState(initialProgress.currentChapter)
  const [completed, setCompleted] = useState<number[]>(initialProgress.completed)
  const [explained, setExplained] = useState<number[]>(initialProgress.explained)

  useEffect(() => {
    saveProgress({ currentChapter, completed, explained })
  }, [currentChapter, completed, explained])

  const markComplete = (index: number) => {
    setCompleted((previous) => (previous.includes(index) ? previous : [...previous, index]))
  }

  const markExplained = (index: number) => {
    setExplained((previous) => (previous.includes(index) ? previous : [...previous, index]))
  }

  const isWelcome = currentChapter === WELCOME
  const isConclusion = currentChapter === CONCLUSION
  const isStandalone = isWelcome || isConclusion
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(groupOrder.map((groupName) => [groupName, !isWelcome]))
  )

  useEffect(() => {
    if (isStandalone) return
    const activeGroup = chapters[currentChapter].group
    setOpenGroups((previous) => (previous[activeGroup] ? previous : { ...previous, [activeGroup]: true }))
  }, [currentChapter, isStandalone])

  const activeChapter = isStandalone ? null : chapters[currentChapter]
  const isCurrentExplained = !isStandalone && explained.includes(currentChapter)
  const isFirst = isWelcome
  const sidebarPosition = sidebarOrder.indexOf(currentChapter)
  const isLastChapter = sidebarPosition === sidebarOrder.length - 1

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#fafafa' }}>
      <div className="app-shell" style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
        {isWelcome && (
          <>
            <h1 className="app-title" style={{ textAlign: 'center', marginBottom: '1rem', fontSize: '3rem' }}>
              Frontier and Beyond
            </h1>
            <p className="app-subtitle" style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 2rem' }}>
              A short sequence of experiments on relativity — space, time, and motion. Each one builds on the one before it.
            </p>
          </>
        )}

        <div className="chapter-layout">
          <nav aria-label="Experiments" className="chapter-nav">
            <button
              type="button"
              onClick={() => setCurrentChapter(WELCOME)}
              aria-current={isWelcome ? 'step' : undefined}
              className={`nav-button${isWelcome ? ' is-active' : ''}`}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '0.75rem 1rem',
                marginBottom: '0.5rem',
                fontSize: '1rem',
                cursor: 'pointer',
                fontWeight: isWelcome ? 700 : 500,
              }}
            >
              Welcome
            </button>
            {groupOrder.map((groupName) => {
              const groupChapters = chapters
                .map((chapter, index) => ({ chapter, index }))
                .filter(({ chapter }) => chapter.group === groupName)

              if (groupChapters.length === 0) {
                return (
                  <div key={groupName}>
                    <div className="chapter-group-heading" style={{ cursor: 'default' }}>
                      {groupName}
                    </div>
                    <p
                      style={{
                        margin: '0 0 1rem',
                        padding: '0 0.25rem',
                        fontSize: '0.875rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      No experiments yet — coming after "Relativity of Time and Motion".
                    </p>
                  </div>
                )
              }

              const isGroupOpen = Boolean(openGroups[groupName])

              return (
                <div key={groupName}>
                  <button
                    type="button"
                    className="chapter-group-heading"
                    aria-expanded={isGroupOpen}
                    onClick={() => setOpenGroups((previous) => ({ ...previous, [groupName]: !previous[groupName] }))}
                  >
                    {groupName}
                    <span className={`chapter-group-chevron${isGroupOpen ? ' is-open' : ''}`} aria-hidden="true">
                      ▾
                    </span>
                  </button>
                  {isGroupOpen && (
                    <ol className="chapter-list">
                      {groupChapters.map(({ chapter, index }, position) => {
                        const isCurrent = index === currentChapter
                        const isCompleted = completed.includes(index)
                        return (
                          <li key={chapter.title}>
                            <button
                              type="button"
                              onClick={() => setCurrentChapter(index)}
                              aria-current={isCurrent ? 'step' : undefined}
                              className={`nav-button${isCurrent ? ' is-active' : ''}`}
                              style={{
                                width: '100%',
                                textAlign: 'left',
                                padding: '0.75rem 1rem',
                                fontSize: '1rem',
                                cursor: 'pointer',
                                fontWeight: isCurrent ? 700 : 500,
                              }}
                            >
                              {position + 1}. {chapter.title}
                              {isCompleted && (
                                <span aria-label="completed" className="check" style={{ float: 'right' }}>
                                  ✓
                                </span>
                              )}
                            </button>
                          </li>
                        )
                      })}
                    </ol>
                  )}
                </div>
              )
            })}
            <button
              type="button"
              onClick={() => setCurrentChapter(CONCLUSION)}
              aria-current={isConclusion ? 'step' : undefined}
              className={`nav-button${isConclusion ? ' is-active' : ''}`}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '0.75rem 1rem',
                marginTop: '0.5rem',
                fontSize: '1rem',
                cursor: 'pointer',
                fontWeight: isConclusion ? 700 : 500,
              }}
            >
              Conclusion
            </button>
          </nav>

          <main className="chapter-main">
            {activeChapter ? (
              <>
                <h2 className="experiment-group-title">{activeChapter.group}</h2>
                {groupOverviews[activeChapter.group] && <p className="experiment-group-overview">{groupOverviews[activeChapter.group]}</p>}
                <activeChapter.Component
                  key={currentChapter}
                  onComplete={() => markComplete(currentChapter)}
                  onTutorComplete={() => markExplained(currentChapter)}
                />
              </>
            ) : isConclusion ? (
              <ProjectConclusion />
            ) : (
              <Welcome chapters={chapters} groupOrder={groupOrder} onSelectChapter={setCurrentChapter} />
            )}

            {activeChapter !== null && !isCurrentExplained && activeChapter.learned !== '' && (
              <p
                className="summary-card"
                style={{
                  maxWidth: '700px',
                  margin: '1rem auto 0',
                  padding: '0.75rem 1.5rem',
                  fontSize: '0.875rem',
                  color: 'var(--text-muted)',
                }}
              >
                When you have run the experiment and answered the questions that follow it, a short
                summary of what you learned and what comes next will appear here.
              </p>
            )}

            {isCurrentExplained && activeChapter?.learned !== '' && (
              <section
                aria-label="Chapter summary"
                className="summary-card is-explained"
                style={{
                  maxWidth: '700px',
                  margin: '1rem auto 0',
                  padding: '1rem 1.5rem',
                }}
              >
                <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
                  <strong>What you learned.</strong> {activeChapter?.learned}
                </p>
                <p style={{ marginTop: 0, marginBottom: 0 }}>
                  <strong>What's next.</strong> {activeChapter?.next}
                </p>
              </section>
            )}

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '2rem',
              }}
            >
              <button
                type="button"
                disabled={isFirst}
                onClick={() => setCurrentChapter(isConclusion ? sidebarOrder[sidebarOrder.length - 1] : sidebarPosition <= 0 ? WELCOME : sidebarOrder[sidebarPosition - 1])}
                className="primary-button"
                style={{ padding: '0.6rem 1.4rem', fontSize: '1rem' }}
              >
                ← Previous
              </button>
              <button
                type="button"
                disabled={isConclusion}
                onClick={() => setCurrentChapter(isLastChapter ? CONCLUSION : sidebarOrder[sidebarPosition + 1])}
                className="primary-button"
                style={{ padding: '0.6rem 1.4rem', fontSize: '1rem' }}
              >
                Next →
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  )
}
