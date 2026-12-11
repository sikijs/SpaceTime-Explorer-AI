// Cosmic Horizons, Experiment 21 in the specification's numbering (the learner's 20): the data behind the field guide shown after the tutor.
// Wording: docs/audit/cosmic-horizons/21-reaudit-draft-wording.md (owner's "all defaults", 2026-12-11). Published numbers were read as full text on
// 2026-12-11 (M87* Papers I and VI, Sgr A* Papers I and VI, arXiv:2509.24593); the rest are marked in each row.

import { EHT_LONGEST_BASELINE_M87_KM, EARTH_DIAMETER_KM, EHT_WAVELENGTH_METRES, M87_RING_2017_TO_2021, M87_STAR, realShadowMicroarcsec, roughResolutionMicroarcsec, shadowOverHorizon } from './blackHoleShadow'

// M87* Paper I (arXiv:1906.11238), Table 1 and Sect. 5: the ring diameter divided by GM/(Dc^2) is the scaling factor alpha, 10.7 to 11.5 (11.0 given);
// emission from the thinnest ring of light alone would give 9.6 to 10.4. M87* Paper VI: the averaged GM/(Dc^2) = 3.77 (+0.45, -0.40) microarcseconds.
export const RING_SCALE_M87 = { low: 10.7, high: 11.5, typical: 11 }
export const PHOTON_RING_SCALE = { low: 9.6, high: 10.4 }
export const GRAVITATIONAL_ANGLE_PAPER_M87 = { value: 3.8, uncertainty: 0.4 }
// M87* Paper I: the Schwarzschild shadow it predicts from the stellar-dynamics mass.
export const PAPER_I_PREDICTED_SHADOW_M87 = { value: 37.6, plus: 3.5, minus: 6.2 }
// ESO release eso1907 (image caption eso1907a): "around 2.5 times smaller than the shadow"; its resolution figure is 20 microarcseconds.
export const ESO_HORIZON_FRACTION = 2.5
export const ESO_RESOLUTION_MICROARCSEC = 20

const SIX_ROOT_THREE = 6 * Math.sqrt(3)

// GM/(Dc^2) in microarcseconds: the shadow's width divided by 6 sqrt(3).
export function gravitationalAngleMicroarcsec(bh: typeof M87_STAR): number {
  return realShadowMicroarcsec(bh) / SIX_ROOT_THREE
}

export interface RingToShadowSum {
  ring: number // M87*'s later ring, microarcseconds
  scale: number // the paper's scaling factor
  fromRing: number // ring / scale
  fromMass: number // GM/(Dc^2) from mass and distance
  paper: { value: number; uncertainty: number }
}

export function ringToShadowSum(): RingToShadowSum {
  const ring = M87_RING_2017_TO_2021.ringMicroarcsec
  return { ring, scale: RING_SCALE_M87.typical, fromRing: ring / RING_SCALE_M87.typical, fromMass: gravitationalAngleMicroarcsec(M87_STAR), paper: GRAVITATIONAL_ANGLE_PAPER_M87 }
}

export interface DifferenceRow {
  id: 'horizon' | 'baseline' | 'resolution' | 'predicted'
  thing: string
  one: string
  other: string
  why: string
}

export function sourceDifferences(): DifferenceRow[] {
  const f = (x: number, d = 1) => x.toFixed(d)
  const rough = roughResolutionMicroarcsec(EHT_WAVELENGTH_METRES, EHT_LONGEST_BASELINE_M87_KM)
  return [
    {
      id: 'horizon',
      thing: 'The shadow compared with the horizon',
      one: `ESO: “around ${ESO_HORIZON_FRACTION} times smaller than the shadow”`,
      other: `This page: ${f(shadowOverHorizon(), 2)} times as wide (for no spin)`,
      why: 'ESO’s figure is a rounding. The exact number for a black hole that does not spin is 3√3 ÷ 2 horizon radii across, which is 2.598.',
    },
    {
      id: 'baseline',
      thing: 'How wide the “Earth-sized” telescope is',
      one: `The Earth: about ${EARTH_DIAMETER_KM.toLocaleString('en-US')} km across`,
      other: `M87* Paper I: the longest baseline was ${EHT_LONGEST_BASELINE_M87_KM.toLocaleString('en-US')} km`,
      why: 'The Earth’s width is the most that any two points on it can be apart. The paper gives the longest distance between two dishes that were actually used, which is a little less.',
    },
    {
      id: 'resolution',
      thing: 'How fine a detail the telescope can pick out',
      one: `ESO: ${ESO_RESOLUTION_MICROARCSEC} microarcseconds`,
      other: `M87* Paper I: about 25. The rough rule on this page gives ${f(rough, 0)}`,
      why: 'ESO gives a round figure for the whole Earth. The paper gives the limit for the baselines actually used.',
    },
    {
      id: 'predicted',
      thing: 'M87*’s calculated shadow',
      one: `M87* Paper I: ${PAPER_I_PREDICTED_SHADOW_M87.value} (+${PAPER_I_PREDICTED_SHADOW_M87.plus}, −${PAPER_I_PREDICTED_SHADOW_M87.minus}) microarcseconds`,
      other: `This page: ${f(realShadowMicroarcsec(M87_STAR))} microarcseconds`,
      why: 'The two use the same formula for a black hole that does not spin but different masses and distances. The paper used a mass from the motion of stars; this page uses the EHT’s own 6.5 billion Suns and 16.8 Mpc.',
    },
  ]
}

export interface TimelineRow {
  when: string
  what: string
  how: string // how it was read
}

export const GUIDE_TIMELINE: TimelineRow[] = [
  { when: '2017', what: 'The EHT observes M87* and Sagittarius A* at a wavelength of 1.3 mm.', how: 'M87* Paper I and Sgr A* Paper I, read as full text.' },
  { when: 'April 2019', what: 'The first picture of M87*’s ring is released (ring 42 ± 3 µas).', how: 'ESO eso1907 and M87* Paper I, read as full text.' },
  { when: 'May 2022', what: 'The first picture of Sagittarius A*’s ring is released (51.8 ± 2.3 µas).', how: 'ESO eso2208 and Sgr A* Paper I, read as full text.' },
  { when: 'January 2024', what: 'The 2018 picture of M87* shows a ring of the same size, with its brightest part moved by about 30 degrees.', how: 'Max Planck Institute for Radio Astronomy release, read as full text.' },
  { when: 'September 2025', what: 'The 2017 to 2021 study finds a persistent ring of 43.9 ± 0.6 µas while the brightness pattern changes.', how: 'arXiv:2509.24593, read as full text.' },
  { when: 'March to May 2026', what: 'The EHT observes M87* repeatedly, so a picture can follow within months.', how: 'Research Notes of the AAS and an IRAM news item, read through page summaries only.' },
  { when: 'November 2026', what: 'A first-look picture of M87* from 2026 shows the same lopsided ring. A different group finds a ring about 42 µas across by another method.', how: 'Page summaries only; the second result is not by the EHT team and its journal page was not read.' },
]
