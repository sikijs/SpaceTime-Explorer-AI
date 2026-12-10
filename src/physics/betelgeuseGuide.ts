// Cosmic Horizons, Experiment 12, re-audit (2026-12-10): the data for the field guide shown after the tutor's explanation. Draft wording:
// docs/audit/cosmic-horizons/12-reaudit-draft-wording.md, section 6 (owner approved the outline). No new physics: this file only lists the six lines of evidence about
// Betelgeuse's companion, with the numbers each source gives, and a sourced timeline. Numbers that the page also uses come from betelgeuseCompanion.ts. Pages were read on
// 2026-12-10 (the arXiv abstracts and Howell's HTML full text as text; the ESO, CfA and ESA/Hubble pages through a summarising tool or in a browser).

import { COMPANION, COMPANION_MASS_CLAIMS } from './betelgeuseCompanion'

export type SignId = 'cycle' | 'picture2025' | 'wake' | 'radio' | 'eso2026' | 'limits'
export interface CompanionSign {
  id: SignId
  name: string
  year: string
  who: string
  whatItMeasures: string
  howStrong: string
  whatItCannotTell: string
  source: string
}

const PERIOD = COMPANION.observedPeriodRangeDays[1] // 2170 days (Goldberg and others 2024)
const SIGMA = COMPANION.reportedSigma

export function companionSigns(): CompanionSign[] {
  return [
    {
      id: 'cycle',
      name: 'The long cycle',
      year: '2024',
      who: 'Goldberg, Joyce and Molnár',
      whatItMeasures: `Betelgeuse’s brightness and speed rise and fall in a very long cycle of about ${PERIOD.toLocaleString('en-US')} days, about five times its main cycle of 416 days. A companion circling at about ${COMPANION.modelSeparationSolarRadii.toLocaleString('en-US')} solar radii (about 2.4 times the star’s own radius) would explain it, and would be at least ${COMPANION_MASS_CLAIMS.goldberg2024MSini} Suns heavy (a minimum mass).`,
      howStrong: 'The paper argues that a companion is the origin of the cycle and says what would be needed to confirm it. It is an explanation that fits, not a picture of a companion.',
      whatItCannotTell: 'Something else in the star could repeat on a similar schedule, and the paper’s mass is a minimum, with a large uncertainty.',
      source: 'arXiv:2408.09089 (abstract read, 2026-12-10)',
    },
    {
      id: 'picture2025',
      name: 'The 2025 picture',
      year: '2025',
      who: 'Howell and others',
      whatItMeasures: `A faint spot ${COMPANION.separationMas} milliarcseconds from the star, at ${COMPANION.positionAngleDegrees} degrees east of north, in speckle pictures taken on 9 December 2024, three days after the date the long cycle predicted the companion would look farthest from the star.`,
      howStrong: `“Only a ${SIGMA}σ detection”, in the paper’s own words, with a signal-to-noise of about 1.6. The paper says 5σ is usually the accepted level for a robust companion detection.`,
      whatItCannotTell: `Noise alone would make a spot this strong about 1 time in 15 (Prediction 2). The spot matched five predictions, which is why it is called probable, but it is a hint and not a discovery.`,
      source: 'arXiv:2507.15749 (abstract and HTML full text read, 2026-12-10)',
    },
    {
      id: 'wake',
      name: 'The wake',
      year: '2026',
      who: 'Dupree and others',
      whatItMeasures: 'Spectra of Betelgeuse’s outer atmosphere, from Hubble and ground telescopes over nearly eight years, show gas that varies with the long cycle and rises after the companion passes in front, “a trailing and expanding wake”.',
      howStrong: 'Accepted by The Astrophysical Journal. An independent kind of data that follows the same cycle.',
      whatItCannotTell: 'It shows that the star’s atmosphere is disturbed on the cycle, not the companion’s size or brightness.',
      source: 'arXiv:2601.00470 (abstract) and the CfA release of 5 January 2026',
    },
    {
      id: 'radio',
      name: 'The radio shape',
      year: '2026',
      who: 'Matthews and others',
      whatItMeasures: 'The star’s outline in radio waves (VLA and ALMA, 2021 to 2026) is not quite round, and how stretched it is follows the companion’s orbital phase.',
      howStrong: 'Accepted by The Astronomical Journal (posted 3 August 2026). The authors write “consistent with” periodic disturbances of the star’s atmosphere by a close companion.',
      whatItCannotTell: '“Consistent with” is weaker than “shows”. It does not see the companion either.',
      source: 'arXiv:2608.02847 (abstract read, 2026-12-10)',
    },
    {
      id: 'eso2026',
      name: 'ESO’s 2026 image',
      year: '2026',
      who: 'Montargès and others, with ESO',
      whatItMeasures: `A bright spot in a VLT/SPHERE image from December 2024, with Betelgeuse’s own light removed. ESO says the companion would be around ${COMPANION_MASS_CLAIMS.eso2026.range[0]} to ${COMPANION_MASS_CLAIMS.eso2026.range[1]} Suns heavy, more than earlier estimates, which is why it can be seen.`,
      howStrong: 'ESO calls it “the strongest evidence yet”. It refers to Howell’s result as a “possible direct detection”.',
      whatItCannotTell: `ESO says it still needs a second look, about a year later and on the other side of the star. The mass is above the limit of about ${COMPANION_MASS_CLAIMS.goldberg2025UpperLimit} that the ultraviolet search gives, and we did not find a paper that sets the two side by side. (We read ESO’s release, not the paper.)`,
      source: 'ESO press release eso2611, 28 July 2026 (read through a summarising tool)',
    },
    {
      id: 'limits',
      name: 'The searches that saw nothing',
      year: '2025',
      who: 'Goldberg and others; O’Grady and others',
      whatItMeasures: 'Hubble’s far-ultraviolet spectra and X-ray observations looked for light from the companion and saw none.',
      howStrong: `As the page’s earlier tables report them, these rule out an accreting compact object and masses above about ${COMPANION_MASS_CLAIMS.goldberg2025UpperLimit} Suns, and point to a young star.`,
      whatItCannotTell: 'They limit what the companion can be without showing whether it exists.',
      source: 'arXiv:2505.18375 and arXiv:2505.18376, as summarised in this page’s Table 3 (not re-read in this pass)',
    },
  ]
}

export type TimelineStatus = 'happened' | 'not yet'
export interface BetelgeuseTimelineEntry {
  date: string
  what: string
  source: string
  status: TimelineStatus
}

// The field guide's timeline, oldest first. Every entry names its source.
export const BETELGEUSE_TIMELINE: BetelgeuseTimelineEntry[] = [
  { date: '17 August 2024', what: 'Goldberg, Joyce and Molnár post “A Buddy for Betelgeuse”: a companion as the origin of the long cycle, with predicted dates when it would look farthest from the star.', source: 'arXiv:2408.09089', status: 'happened' },
  { date: '9 December 2024', what: 'Howell’s team takes speckle pictures three days after the first predicted date (6 December). ESO’s SPHERE image is also from December 2024.', source: 'arXiv:2507.15749; ESO eso2611', status: 'happened' },
  { date: '21 to 23 July 2025', what: `Howell and others post their paper (21 July) and NASA announces the probable detection (23 July): a ${SIGMA}σ spot.`, source: 'arXiv:2507.15749; NASA JPL release', status: 'happened' },
  { date: '5 January 2026', what: 'Dupree and others report the wake in Betelgeuse’s atmosphere at a meeting of the American Astronomical Society.', source: 'CfA release; arXiv:2601.00470', status: 'happened' },
  { date: '28 July 2026', what: 'ESO announces a VLT/SPHERE image of the candidate, “the strongest evidence yet”, with a mass of around two to three Suns.', source: 'ESO eso2611', status: 'happened' },
  { date: '3 August 2026', what: 'Matthews and others post radio observations whose shape follows the companion’s orbit.', source: 'arXiv:2608.02847', status: 'happened' },
  { date: '26 November 2027', what: 'The next date, from the 2024 orbit, when the companion should look farthest from Betelgeuse, so be easiest to see.', source: 'Howell and others 2025, quoting Goldberg and others', status: 'not yet' },
  { date: 'Not yet', what: 'A second look that confirms or rules out the candidate. ESO says it needs one, about a year after December 2024, on the other side of the star.', source: 'ESO eso2611', status: 'not yet' },
]
