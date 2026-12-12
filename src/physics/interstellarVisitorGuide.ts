// Cosmic Horizons, Experiment 24 in the specification's numbering (the learner's 23): the data behind the field guide shown after the tutor's explanation.
// Wording: docs/audit/cosmic-horizons/24-reaudit-draft-wording.md (owner's "approved", 2026-12-12). Sources: docs/audit/cosmic-horizons/24-reaudit-source-recheck.md.
// Read as full text on 2026-12-12: Spada, Krolikowska and Dones (arXiv:2603.00782) and the orbit parts of Seligman and others (arXiv:2507.02757); JPL's Small-Body Database
// and close-approach data as raw JSON; NASA's and ESA's 3I/ATLAS pages and ESA's "Types of orbits" as raw page text. No physics is added here: every number is the existing
// module's, or a published figure held as data.
import { AU, ATLAS_3I, GM_SUN, OUMUAMUA_1I, BORISOV_2I, atlasBendDegrees, atlasSpeedAtClosestApproach, atlasSpeedFarAway, bendDegrees, escapeSpeed, speedAt, speedFarAway } from './interstellarVisitor'

// Spada, Krolikowska and Dones (read in full), Table A.1: three fits to observations up to 2026 Feb 19, before the passage near Jupiter on 2026 Mar 16.
export interface OrbitFit {
  label: string
  eccentricity: number
  eccentricityError: number
  closestApproachAu: number
}
export const SPADA_FITS: readonly OrbitFit[] = [
  { label: 'gravity only', eccentricity: 6.1415349, eccentricityError: 2.2e-6, closestApproachAu: 1.35655574 },
  { label: 'with the gas push (the fit this page uses)', eccentricity: 6.141359, eccentricityError: 1.1e-5, closestApproachAu: 1.3564917 },
  { label: 'with the gas push and a delay', eccentricity: 6.14133, eccentricityError: 1.5e-5, closestApproachAu: 1.3564801 },
]
// The discovery paper's first fit (Table 1, six weeks of observations to 2025 Jul 6).
export const SELIGMAN_EARLY_FIT = { eccentricity: 6.1329072, eccentricityError: 0.0162018, closestApproachAu: 1.3558541, closestApproachErrorAu: 0.0019855 } as const
// NASA JPL's Small-Body Database, solution of 2026-10-21 (raw JSON read 2026-12-12), a fit made after the passage near Jupiter.
export const JPL_LATER_FIT = { eccentricity: 6.123467394525528, closestApproachAu: 1.351998619400212, solutionDate: '2026-10-21' } as const
// JPL's close-approach table: the passage near Jupiter, 0.358322612 AU on 2026-Mar-16.
export const JUPITER_PASSAGE = { distanceAu: 0.358322612, date: '2026-03-16' } as const

export interface FitRow {
  label: string
  eccentricity: number
  closestApproachAu: number
  speedFarAwayKmS: number
  speedAtClosestKmS: number
  bendDegrees: number
}
function fitRow(label: string, eccentricity: number, closestApproachAu: number): FitRow {
  const q = closestApproachAu * AU
  const vFar = speedFarAway(eccentricity, q)
  return { label, eccentricity, closestApproachAu, speedFarAwayKmS: vFar / 1e3, speedAtClosestKmS: speedAt(vFar, q) / 1e3, bendDegrees: bendDegrees(eccentricity) }
}
// The page's orbit against JPL's later fit, each worked through the same formulas: the numbers shown on the page do not change at the precision shown.
export function orbitFitRows(): FitRow[] {
  return [
    fitRow('this page (Spada and others, with the gas push)', ATLAS_3I.eccentricity, ATLAS_3I.closestApproachAu),
    fitRow('NASA JPL’s later fit', JPL_LATER_FIT.eccentricity, JPL_LATER_FIT.closestApproachAu),
  ]
}

// NASA's FAQ (read): 137,000 mph (221,000 km/h) at discovery, when the comet was 670 million km from the Sun; 153,000 mph (246,000 km/h) at closest approach.
export const NASA_AT_DISCOVERY = { mph: 137000, kmPerHour: 221000, distanceFromSunKm: 670e6 } as const
export interface DiscoverySpeed {
  distanceAu: number
  nasaKmS: number
  modelKmS: number
  speedFarAwayKmS: number
}
// The model's speed at the distance where NASA gives its discovery speed, against NASA's: an independent check, and the reason 61 km/s is not the speed far away (58 km/s).
export function discoverySpeedCheck(): DiscoverySpeed {
  const d = NASA_AT_DISCOVERY.distanceFromSunKm * 1e3
  return { distanceAu: d / AU, nasaKmS: NASA_AT_DISCOVERY.kmPerHour / 3600, modelKmS: speedAt(atlasSpeedFarAway(), d) / 1e3, speedFarAwayKmS: atlasSpeedFarAway() / 1e3 }
}

// Spada's A1 for the gas push (fit "ng1"), in AU/day^2 at 1 AU: about 4.9e-8. The Sun's pull at 1 AU is GM / (1 AU)^2. This is our own comparison at 1 AU, not at the closest approach.
export const SPADA_A1_AU_PER_DAY2 = 4.941e-8
export function gasPushShareAt1Au(): { sunPullAuPerDay2: number; pushAuPerDay2: number; share: number } {
  const sunPull = (GM_SUN * 86400 * 86400) / AU ** 3
  return { sunPullAuPerDay2: sunPull, pushAuPerDay2: SPADA_A1_AU_PER_DAY2, share: SPADA_A1_AU_PER_DAY2 / sunPull }
}

export interface GuideSum {
  eccentricity: number
  closestApproachAu: number
  speedFarAwayKmS: number
  speedAtClosestKmS: number
  escapeSpeedAtClosestKmS: number
  bendDegrees: number
  asymptoteAngleDegrees: number
  oumuamuaBendDegrees: number
  borisovBendDegrees: number
}
export function guideWorkedSum(): GuideSum {
  const bend = atlasBendDegrees()
  return {
    eccentricity: ATLAS_3I.eccentricity,
    closestApproachAu: ATLAS_3I.closestApproachAu,
    speedFarAwayKmS: atlasSpeedFarAway() / 1e3,
    speedAtClosestKmS: atlasSpeedAtClosestApproach() / 1e3,
    escapeSpeedAtClosestKmS: escapeSpeed(ATLAS_3I.closestApproachAu * AU) / 1e3,
    bendDegrees: bend,
    asymptoteAngleDegrees: 180 + bend,
    oumuamuaBendDegrees: bendDegrees(OUMUAMUA_1I.eccentricity),
    borisovBendDegrees: bendDegrees(BORISOV_2I.eccentricity),
  }
}

export interface TimelineRow {
  when: string
  what: string
  how: string
}
// Each date is from a page or paper that was read (see the source re-check).
export const GUIDE_TIMELINE: readonly TimelineRow[] = [
  { when: '1 July 2025', what: 'The comet is found by the ATLAS survey telescope in Chile.', how: 'discovery paper, read' },
  { when: '3 October 2025', what: 'Closest to Mars.', how: 'ESA’s page, read' },
  { when: '29 October 2025', what: 'Closest to the Sun, at 1.36 times the Earth’s distance (NASA’s page gives 30 October).', how: 'ESA, JPL and the papers, read' },
  { when: '19 December 2025', what: 'Closest to Earth, about 270 million km.', how: 'NASA’s and ESA’s pages, read' },
  { when: '16 March 2026', what: 'Passes Jupiter at about 0.36 times the Earth’s distance.', how: 'JPL’s close-approach table, read' },
  { when: '28 February and 4 August 2026', what: 'Spada and others’ paper, first and second versions: the orbit this page uses.', how: 'paper, read in full' },
  { when: '21 October 2026', what: 'NASA JPL’s later orbit fit, made after the passage near Jupiter.', how: 'JPL’s database, read' },
]
