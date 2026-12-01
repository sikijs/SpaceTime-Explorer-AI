// The figures for the Black Holes and Strong Gravity group's closing section ("Putting It All Together"), docs/experiments/black-holes-and-strong-gravity/closing-synthesis.md.
// Every figure is read from the earlier experiment's own export, never typed in here, so the closing section cannot drift from what the learner saw. This module
// defines no number of its own (a test checks that). Nothing here is new physics.

import { OBJECT_PRESETS, horizonRadiusKm } from './blackHoleSizeExperiment'
import { LAST_SAFE_ORBIT_IN_HORIZON_RADII } from './orbitsNearBlackHoleExperiment'
import { CRITICAL_AIM_IN_HORIZON_RADII, PHOTON_SPHERE_IN_HORIZON_RADII } from './lightNearBlackHoleExperiment'
import { PART_ONE_SPIN, energyReleasedFraction, lastSafeOrbitRadius } from './spinningBlackHoleExperiment'
import {
  CHANDRASEKHAR_LIMIT_SOLAR_MASSES,
  SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES,
  SURE_NEUTRON_STAR_TOP_SOLAR_MASSES,
} from './blackHoleFormationExperiment'
import {
  BACKGROUND_KELVIN,
  HAWKING_TEMPERATURE_OF_ONE_SUN_KELVIN,
  LIFETIME_OF_ONE_SUN_YEARS,
  UNIVERSE_AGE_YEARS,
} from './hawkingRadiationExperiment'
import {
  CEILING_EFFICIENCY,
  FLICKER_ILLUSTRATION_DAYS,
  FUSION_EFFICIENCY,
  THREE_C_273_LUMINOSITY_SOLAR,
  brightnessRatio,
  galaxyToSourceWidthRatio,
  infallEfficiency,
} from './quasarBrightness'

// How many times the object's real radius is bigger than its horizon radius (Black Holes 1's "times too big").
function timesTooBig(id: 'earth' | 'sun' | 'neutron-star'): number {
  const p = OBJECT_PRESETS.find((o) => o.id === id)!
  return p.realRadiusKm! / horizonRadiusKm(p.massSolarMasses)
}

export interface BlackHolesSynthesisFigures {
  size: { horizonKmPerSun: number; sunTimesTooBig: number; earthTimesTooBig: number; neutronStarTimesTooBig: number }
  rulers: { lastSafeOrbitRadii: number; photonSphereRadii: number; criticalAimRadii: number }
  spin: {
    spin: number
    withSpinRadii: number
    againstSpinRadii: number
    noSpinRadii: number
    energyWithSpin: number
    energyNoSpin: number
    energyAgainstSpin: number
  }
  formation: { chandrasekhar: number; neutronStarTop: number; neutronStarUnknownTop: number }
  hawking: { oneSunKelvin: number; backgroundKelvin: number; oneSunLifetimeYears: number; universeAgeYears: number }
  quasar: {
    luminositySolar: number
    timesMilkyWay: number
    shareNoSpin: number
    shareCeiling: number
    shareFusion: number
    widthRatio: number
  }
}

export function blackHolesSynthesisFigures(): BlackHolesSynthesisFigures {
  return {
    size: {
      horizonKmPerSun: horizonRadiusKm(1),
      sunTimesTooBig: timesTooBig('sun'),
      earthTimesTooBig: timesTooBig('earth'),
      neutronStarTimesTooBig: timesTooBig('neutron-star'),
    },
    rulers: {
      lastSafeOrbitRadii: LAST_SAFE_ORBIT_IN_HORIZON_RADII,
      photonSphereRadii: PHOTON_SPHERE_IN_HORIZON_RADII,
      criticalAimRadii: CRITICAL_AIM_IN_HORIZON_RADII,
    },
    spin: {
      spin: PART_ONE_SPIN,
      withSpinRadii: lastSafeOrbitRadius(PART_ONE_SPIN, 'with'),
      againstSpinRadii: lastSafeOrbitRadius(PART_ONE_SPIN, 'against'),
      noSpinRadii: lastSafeOrbitRadius(0, 'with'),
      energyWithSpin: energyReleasedFraction(PART_ONE_SPIN, 'with'),
      energyNoSpin: energyReleasedFraction(0, 'with'),
      energyAgainstSpin: energyReleasedFraction(PART_ONE_SPIN, 'against'),
    },
    formation: {
      chandrasekhar: CHANDRASEKHAR_LIMIT_SOLAR_MASSES,
      neutronStarTop: SURE_NEUTRON_STAR_TOP_SOLAR_MASSES,
      neutronStarUnknownTop: SURE_BLACK_HOLE_BOTTOM_SOLAR_MASSES,
    },
    hawking: {
      oneSunKelvin: HAWKING_TEMPERATURE_OF_ONE_SUN_KELVIN,
      backgroundKelvin: BACKGROUND_KELVIN,
      oneSunLifetimeYears: LIFETIME_OF_ONE_SUN_YEARS,
      universeAgeYears: UNIVERSE_AGE_YEARS,
    },
    quasar: {
      luminositySolar: THREE_C_273_LUMINOSITY_SOLAR,
      timesMilkyWay: brightnessRatio(THREE_C_273_LUMINOSITY_SOLAR),
      shareNoSpin: infallEfficiency(0),
      shareCeiling: CEILING_EFFICIENCY,
      shareFusion: FUSION_EFFICIENCY,
      widthRatio: galaxyToSourceWidthRatio(FLICKER_ILLUSTRATION_DAYS),
    },
  }
}
