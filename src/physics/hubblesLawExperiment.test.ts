import { describe, expect, it } from 'vitest'
import {
  HUBBLE_1929,
  hubble1929Facts,
  realClusterFacts,
  REAL_CLUSTER_VELOCITIES,
  actualRedshiftAnswer,
  actualSpeedAnswer,
  cosmologicalRedshift,
  guessedFarSpeedKmPerS,
  hubbleCheckUp,
  hubbleConstantReading,
  MAX_PAIR_NEAR_DISTANCE_MPC,
  PAIR_DISTANCE_RATIO,
  PART1_NEAR_DISTANCE_MPC,
  redshiftGuessMarkerRow,
  redshiftGuessMatches,
  runHubblePair,
  speedGuessMatches,
  speedGuessRatio,
  speedPanelMaxKmPerS,
  stretchedWavelengthNm,
  workedExample,
  GALAXY_PRESETS,
  HUBBLE_CONSTANT_KM_PER_S_PER_MPC,
  MAX_CUSTOM_DISTANCE_MPC,
  REAL_SPEED_OF_LIGHT_KM_PER_S,
  recessionSpeedKmPerS,
  runHubblesLawExperiment,
  wavelengthStretchFactor,
  IAU_VOTE_2018,
  LAW_AXES,
  LAW_LINES,
  LEMAITRE_1927,
  distanceTrial,
  earlyConstantRatios,
  hubbleDistanceBillionLightYears,
  hubbleDistanceMpc,
  iauTurnoutPercent,
  lawSpeedKmPerS,
  logFraction,
} from './hubblesLawExperiment'

describe('recessionSpeedKmPerS', () => {
  it('is exactly proportional to distance', () => {
    const near = recessionSpeedKmPerS(50)
    const far = recessionSpeedKmPerS(100)
    expect(far).toBeCloseTo(near * 2, 10)
  })
})

describe('cosmologicalRedshift', () => {
  it('is exactly proportional to distance', () => {
    const near = cosmologicalRedshift(50)
    const far = cosmologicalRedshift(100)
    expect(far).toBeCloseTo(near * 2, 10)
  })

  it('matches the direct formula for representative distances', () => {
    expect(cosmologicalRedshift(16.5)).toBeCloseTo(
      (HUBBLE_CONSTANT_KM_PER_S_PER_MPC * 16.5) / REAL_SPEED_OF_LIGHT_KM_PER_S,
      10
    )
    expect(cosmologicalRedshift(100)).toBeCloseTo(
      (HUBBLE_CONSTANT_KM_PER_S_PER_MPC * 100) / REAL_SPEED_OF_LIGHT_KM_PER_S,
      10
    )
  })

  it('does not reuse the velocity-based Doppler formula', async () => {
    // Regression check (CLAUDE.md §8): this experiment must not import
    // gravitationalWaveRedshiftExperiment.ts, since that module models a source moving through
    // space, the wrong mechanism for cosmological redshift. (Explanatory comments in the source
    // mention these names deliberately, so only the import statements themselves are checked.)
    const source = await import('node:fs/promises').then((fs) =>
      fs.readFile(new URL('./hubblesLawExperiment.ts', import.meta.url), 'utf-8')
    )
    const importLines = source.split('\n').filter((line) => line.trim().startsWith('import'))
    for (const line of importLines) {
      expect(line).not.toContain('gravitationalWaveRedshiftExperiment')
      expect(line).not.toContain('dopplerFactorFor')
    }
  })
})

describe('wavelengthStretchFactor', () => {
  it('equals exactly 1 + cosmologicalRedshift for representative distances', () => {
    for (const distanceMpc of [16.5, 100, 200]) {
      expect(wavelengthStretchFactor(distanceMpc)).toBeCloseTo(1 + cosmologicalRedshift(distanceMpc), 10)
    }
  })
})

describe('runHubblesLawExperiment', () => {
  it('produces a strictly larger redshift and stretch factor for a farther distance', () => {
    const near = runHubblesLawExperiment(16.5)
    const far = runHubblesLawExperiment(100)
    expect(far.redshift).toBeGreaterThan(near.redshift)
    expect(far.wavelengthStretchFactor).toBeGreaterThan(near.wavelengthStretchFactor)
  })

  it('throws for a non-positive distance', () => {
    expect(() => runHubblesLawExperiment(0)).toThrow(RangeError)
    expect(() => runHubblesLawExperiment(-5)).toThrow(RangeError)
  })

  it('keeps redshift small (low-redshift approximation stays honest) at every preset and the custom-slider ceiling', () => {
    const distances = [...GALAXY_PRESETS.map((preset) => preset.distanceMpc), MAX_CUSTOM_DISTANCE_MPC]
    for (const distanceMpc of distances) {
      expect(runHubblesLawExperiment(distanceMpc).redshift).toBeLessThan(0.05)
    }
  })
})

describe('the pair (audit update)', () => {
  it('puts Galaxy A at exactly twice Galaxy B\'s distance, with Part 1 using the Virgo Cluster for B', () => {
    const pair = runHubblePair(PART1_NEAR_DISTANCE_MPC)
    expect(PART1_NEAR_DISTANCE_MPC).toBe(16.5)
    expect(pair.near.distanceMpc).toBe(16.5)
    expect(pair.far.distanceMpc).toBe(33)
    expect(pair.far.distanceMpc / pair.near.distanceMpc).toBe(PAIR_DISTANCE_RATIO)
  })

  it('gives the figures printed on the page: 1,155 and 2,310 km/s, z of 0.00385 and 0.00771', () => {
    const pair = runHubblePair(16.5)
    expect(pair.near.recessionSpeedKmPerS).toBeCloseTo(1155, 6)
    expect(pair.far.recessionSpeedKmPerS).toBeCloseTo(2310, 6)
    expect(pair.near.redshift).toBeCloseTo(0.00385, 5)
    expect(pair.far.redshift).toBeCloseTo(0.00771, 5)
  })

  it('keeps A at or below the slider ceiling at the largest allowed B, and matches the single-galaxy module', () => {
    const pair = runHubblePair(MAX_PAIR_NEAR_DISTANCE_MPC)
    expect(MAX_PAIR_NEAR_DISTANCE_MPC).toBe(100)
    expect(pair.far.distanceMpc).toBeLessThanOrEqual(MAX_CUSTOM_DISTANCE_MPC)
    expect(pair.far.redshift).toBeCloseTo(runHubblesLawExperiment(200).redshift, 12)
    expect(pair.far.redshift).toBeLessThan(0.05)
  })

  it('keeps the ratio of A to B exactly 2 for any B (so no setting changes the answer to either guess)', () => {
    for (const distanceMpc of [1, 16.5, 37, 100]) {
      const pair = runHubblePair(distanceMpc)
      expect(pair.far.recessionSpeedKmPerS / pair.near.recessionSpeedKmPerS).toBeCloseTo(2, 10)
      expect(pair.far.redshift / pair.near.redshift).toBeCloseTo(2, 10)
    }
  })

  it('throws for a non-positive distance', () => {
    expect(() => runHubblePair(0)).toThrow(RangeError)
    expect(() => runHubblePair(-1)).toThrow(RangeError)
  })
})

describe('guess marks (audit update)', () => {
  it('turns each speed guess into a different white-bar length, ratio times B\'s real speed', () => {
    expect(speedGuessRatio('twice')).toBe(2)
    expect(speedGuessRatio('same')).toBe(1)
    expect(speedGuessRatio('half')).toBe(0.5)
    expect(guessedFarSpeedKmPerS('twice', 16.5)).toBeCloseTo(2310, 6)
    expect(guessedFarSpeedKmPerS('same', 16.5)).toBeCloseTo(1155, 6)
    expect(guessedFarSpeedKmPerS('half', 16.5)).toBeCloseTo(577.5, 6)
  })

  it('follows B\'s distance, so a different setting moves the white bar', () => {
    expect(guessedFarSpeedKmPerS('twice', 100)).toBeCloseTo(14000, 6)
  })

  it('sizes the speed panel to hold the longest of B, A and the white bar', () => {
    const pair = runHubblePair(16.5)
    expect(speedPanelMaxKmPerS(pair, 'half')).toBeCloseTo(2310, 6)
    expect(speedPanelMaxKmPerS(pair, 'twice')).toBeCloseTo(2310, 6)
    expect(speedPanelMaxKmPerS(pair, 'same')).toBeCloseTo(2310, 6)
  })

  it('puts each redshift guess on a different row, as a marker only', () => {
    expect(redshiftGuessMarkerRow('nearer')).toBe('near')
    expect(redshiftGuessMarkerRow('farther')).toBe('far')
    expect(redshiftGuessMarkerRow('same')).toBe('between')
  })

  it('does not change any real number (the marks read the pair, the pair never reads a guess)', () => {
    const before = runHubblePair(16.5)
    guessedFarSpeedKmPerS('half', 16.5)
    speedPanelMaxKmPerS(before, 'twice')
    expect(runHubblePair(16.5)).toEqual(before)
  })
})

describe('marking the guesses (audit update)', () => {
  const pair = runHubblePair(16.5)

  it('reads the real answers from the pair, not from constants', () => {
    expect(actualSpeedAnswer(pair)).toBe('twice')
    expect(actualRedshiftAnswer(pair)).toBe('farther')
  })

  it('marks exactly one speed guess and one redshift guess as matching', () => {
    expect(speedGuessMatches('twice', pair)).toBe(true)
    expect(speedGuessMatches('same', pair)).toBe(false)
    expect(speedGuessMatches('half', pair)).toBe(false)
    expect(redshiftGuessMatches('farther', pair)).toBe(true)
    expect(redshiftGuessMatches('nearer', pair)).toBe(false)
    expect(redshiftGuessMatches('same', pair)).toBe(false)
  })

  it('answers the same at every distance B can take', () => {
    for (const distanceMpc of [1, 50, 100]) {
      const other = runHubblePair(distanceMpc)
      expect(actualSpeedAnswer(other)).toBe('twice')
      expect(actualRedshiftAnswer(other)).toBe('farther')
    }
  })

  it('gives no speed answer, and marks no speed guess, for a pair that is not exactly 2 to 1', () => {
    const odd = { near: runHubblesLawExperiment(10), far: runHubblesLawExperiment(30) }
    expect(actualSpeedAnswer(odd)).toBeNull()
    expect(speedGuessMatches('twice', odd)).toBe(false)
  })

  it('answers "same" for two equal redshifts and "nearer" if the nearer one were more redshifted', () => {
    const equal = { near: runHubblesLawExperiment(20), far: runHubblesLawExperiment(20) }
    expect(actualRedshiftAnswer(equal)).toBe('same')
    const swapped = { near: runHubblesLawExperiment(40), far: runHubblesLawExperiment(20) }
    expect(actualRedshiftAnswer(swapped)).toBe('nearer')
  })
})

describe('the check-up (audit update)', () => {
  const rows = Object.fromEntries(hubbleCheckUp().map((row) => [row.id, row]))

  it('has the four rows, in the order the page prints them', () => {
    expect(hubbleCheckUp().map((row) => row.id)).toEqual([
      'hubble-constant',
      'virgo-distance',
      'coma-redshift',
      'speed-of-b',
    ])
  })

  it('reads 70 as between the two published values, neither of them', () => {
    expect(rows['hubble-constant'].used).toBe(70)
    expect(rows['hubble-constant'].reading).toBe('between')
    expect(hubbleConstantReading(70)).toBe('between')
    expect(hubbleConstantReading(67.4)).toBe('same-as-one-value')
    expect(hubbleConstantReading(80)).toBe('outside')
    expect(hubbleConstantReading(60)).toBe('outside')
  })

  it('finds the Virgo distance the same as the published mean, 16.5 Mpc', () => {
    expect(rows['virgo-distance'].used).toBe(16.5)
    expect(rows['virgo-distance'].published).toBe(16.5)
    expect(rows['virgo-distance'].reading).toBe('same')
  })

  it('finds the Coma redshift at 100 Mpc the same as NASA\'s printed 0.023, to the digits printed', () => {
    expect(rows['coma-redshift'].used).toBeCloseTo(0.02335, 5)
    expect(rows['coma-redshift'].published).toBe(0.023)
    expect(rows['coma-redshift'].reading).toBe('same-to-printed-digits')
  })

  it('gives B\'s speed no published reference', () => {
    expect(rows['speed-of-b'].used).toBeCloseTo(1155, 6)
    expect(rows['speed-of-b'].published).toBeNull()
    expect(rows['speed-of-b'].reading).toBe('calculated-only')
  })
})

describe('the worked example (audit update)', () => {
  it('gives 1,155 km/s, z of 0.00385, a stretch of 1.00385 and 500 nm arriving as about 501.9 nm at 16.5 Mpc', () => {
    const example = workedExample()
    expect(example.distanceMpc).toBe(16.5)
    expect(example.speedKmPerS).toBeCloseTo(1155, 6)
    expect(example.redshift).toBeCloseTo(1155 / 299792.458, 12)
    expect(example.stretchFactor).toBeCloseTo(1.00385, 5)
    expect(example.startWavelengthNm).toBe(500)
    expect(example.arrivalWavelengthNm).toBeCloseTo(501.9, 1)
  })

  it('stretches a wavelength by exactly 1 + z', () => {
    expect(stretchedWavelengthNm(500, 100)).toBeCloseTo(500 * (1 + cosmologicalRedshift(100)), 10)
  })

  it('Hubble 1929 numbers sit beside the page: 500 / 70 and 16.5 / 2', () => {
    const facts = hubble1929Facts()
    expect(facts.kRatio).toBeCloseTo(7.143, 3)
    expect(facts.virgoRatio).toBeCloseTo(8.25, 10)
    expect(facts.virgoSpeedAtHubblesDistanceKmPerS).toBe(140)
    expect(HUBBLE_1929.velocityObjects).toBe(46)
    expect(HUBBLE_1929.distanceObjects).toBe(24)
    expect(HUBBLE_1929.minDistanceMpc).toBe(0.032)
    expect(HUBBLE_1929.maxDistanceMpc).toBe(2.0)
    expect(HUBBLE_1929.minVelocityKmPerS).toBe(-220)
    expect(HUBBLE_1929.maxVelocityKmPerS).toBe(1090)
    expect(Math.abs(HUBBLE_1929.kRecommended - HUBBLE_1929.kObjects.value)).toBeLessThanOrEqual(HUBBLE_1929.kObjects.uncertainty)
    expect(Math.abs(HUBBLE_1929.kRecommended - HUBBLE_1929.kGroups.value)).toBeLessThanOrEqual(HUBBLE_1929.kGroups.uncertainty)
  })

  it('real clusters: the calculated speeds come from the page rule', () => {
    const facts = realClusterFacts()
    expect(facts.comaCalculatedKmPerS).toBe(recessionSpeedKmPerS(100))
    expect(facts.comaCalculatedKmPerS).toBe(7000)
    expect(facts.comaDifferenceShare).toBeCloseTo(194 / 7000, 10)
    expect(facts.virgoCalculatedKmPerS).toBeCloseTo(1155, 10)
    expect(facts.virgoCalculatedAtEssayDistanceKmPerS).toBe(1400)
    expect(REAL_CLUSTER_VELOCITIES.virgo.essayDistanceRangeMpc).toEqual([15, 22])
  })
})

describe('field guide numbers (Step 10)', () => {
  it('has the early constants as 625 and 575 (Lemaître 1927) and 500 (Hubble 1929), 8.9 and 7.1 times this page’s 70', () => {
    expect([LEMAITRE_1927.kmPerSPerMpc, LEMAITRE_1927.unweightedKmPerSPerMpc, HUBBLE_1929.kRecommended]).toEqual([625, 575, 500])
    const r = earlyConstantRatios()
    expect(r.lemaitre).toBeCloseTo(8.93, 2)
    expect(r.hubble).toBeCloseTo(7.14, 2)
    expect(r.lemaitreOverHubble).toBeCloseTo(1.25, 10)
    expect(LAW_LINES.map((l) => l.id)).toEqual(['lemaitre1927', 'hubble1929', 'today'])
  })

  it('gives each law’s speed as its constant times the distance, and refuses a distance of 0', () => {
    expect(lawSpeedKmPerS(70, 16.5)).toBeCloseTo(1155, 10)
    expect(lawSpeedKmPerS(500, 2)).toBe(1000)
    expect(lawSpeedKmPerS(625, 1)).toBe(625)
    expect(() => lawSpeedKmPerS(70, 0)).toThrow(RangeError)
  })

  it('puts the picture’s axes at their ends, and every plotted line and point inside them where the picture draws it', () => {
    const { distanceMin, distanceMax, speedMin, speedMax } = LAW_AXES
    expect(logFraction(distanceMin, distanceMin, distanceMax)).toBe(0)
    expect(logFraction(distanceMax, distanceMin, distanceMax)).toBeCloseTo(1, 10)
    // the lines are clipped by the picture; at these distances every line is inside the box
    for (const line of LAW_LINES) {
      for (const d of [1, 16.5, 100]) {
        const f = logFraction(lawSpeedKmPerS(line.kmPerSPerMpc, d), speedMin, speedMax)
        expect(f).toBeGreaterThanOrEqual(0)
        expect(f).toBeLessThanOrEqual(1)
      }
    }
    // the speed of light is inside the picture's speed axis
    expect(logFraction(299_792.458, speedMin, speedMax)).toBeGreaterThan(0)
    expect(logFraction(299_792.458, speedMin, speedMax)).toBeLessThan(1)
    expect(() => logFraction(0, 1, 10)).toThrow(RangeError)
  })

  it('finds the distance where the simple rule reaches the speed of light: about 4,283 Mpc, 14 billion light-years', () => {
    expect(hubbleDistanceMpc()).toBeCloseTo(4282.75, 2)
    expect(hubbleDistanceBillionLightYears()).toBeCloseTo(13.96, 2)
    expect(distanceTrial(hubbleDistanceMpc()).atOrBeyondLightSpeed).toBe(true)
    expect(distanceTrial(hubbleDistanceMpc() * 0.99).atOrBeyondLightSpeed).toBe(false)
  })

  it('gives the rule’s speed, redshift and share of light speed at a trial distance', () => {
    const t = distanceTrial(100)
    expect(t.speedKmPerS).toBe(7000)
    expect(t.redshift).toBeCloseTo(0.02335, 5)
    expect(t.shareOfLightSpeed).toBeCloseTo(0.02335, 5)
    expect(t.atOrBeyondLightSpeed).toBe(false)
    expect(distanceTrial(1000).shareOfLightSpeed).toBeCloseTo(0.2335, 4)
  })

  it('keeps the IAU vote as the press release prints it: 4,060 of 11,072, 78 / 20 / 2 percent, turnout 37%', () => {
    expect(IAU_VOTE_2018).toEqual({ invited: 11072, voted: 4060, forPercent: 78, againstPercent: 20, abstainPercent: 2 })
    expect(Math.round(iauTurnoutPercent())).toBe(37)
    expect(IAU_VOTE_2018.forPercent + IAU_VOTE_2018.againstPercent + IAU_VOTE_2018.abstainPercent).toBe(100)
  })
})
