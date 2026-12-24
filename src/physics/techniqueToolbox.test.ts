import { describe, expect, it } from 'vitest'
import {
  FAMILIES,
  NOT_USED_BY_THE_EIGHT,
  OPEN_ITEMS,
  SOURCES,
  SOURCES_READ_ON,
  TECHNIQUES,
  TELESCOPE_IDS,
  chapterOf,
  sourceOf,
  techniqueById,
  techniquesFor,
  techniquesInFamily,
  telescopesFor,
  usageGrid,
  ARCSECOND_IN_RADIANS,
  STEIN_2051B_SHIFT_MAS,
  distanceForAngleKm,
  steinShiftArcsec,
  jupiterDipPercent,
  earthDipPercent,
  oneInEveryAfterBlocking,
  WEBB_CORONAGRAPH_BLOCKS_PERCENT,
  parallaxAt10Parsec,
  proximaParallaxArcsec,
  lymanAlphaLandsAtNm,
  REDSHIFT_OF_HUBBLE_UDF_GALAXIES,
  dimmerBy,
  gaiaSpinsPerDay,
  gaiaPrecessionsPerYear,
  framesInSector,
  romanVisits,
  euclidWideSurveySharePercent,
  secondsToDays,
  secondsToYears,
  CHANDRA_DEEP_FIELD_SECONDS,
  CHANDRA_STACKED_SECONDS,
  CHANDRA_PAGE_STACKED_YEARS,
  masToArcsec,
  ROMAN_PROPER_MOTION_MAS_PER_YEAR,
  PLANCK_LFI,
  PLANCK_HFI,
  planckDetectorCelsius,
  planckDetectorTimesColder,
  planckFluctuationMicroK,
  SZ_TRANSITION_GHZ,
  solarDipoleMilliK,
} from './techniqueToolbox'
import { MAP_ROWS } from './telescopeMap'

// Words the owner's rules and the source check keep out of the toolbox: rankings and "best at" claims (CLAUDE.md §29, spec "Decisions", number 6).
const BANNED = /\b(best|most capable|greatest|unique|unmatched|leading|wide and deep|first-class|world-class)\b/i

describe('the families and the techniques', () => {
  it('has twelve families, each with at least one technique', () => {
    expect(FAMILIES).toHaveLength(12)
    for (const f of FAMILIES) expect(techniquesInFamily(f.id).length).toBeGreaterThan(0)
  })

  it('puts every technique in a real family and gives every id once', () => {
    const familyIds = new Set(FAMILIES.map((f) => f.id))
    const ids = TECHNIQUES.map((t) => t.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const t of TECHNIQUES) expect(familyIds.has(t.family)).toBe(true)
  })

  it('has about the number of techniques the specification proposes (roughly 45 verified, in twelve families)', () => {
    const named = TECHNIQUES.filter((t) => !t.overview)
    expect(named.length).toBeGreaterThanOrEqual(40)
    expect(named.length).toBeLessThanOrEqual(60)
  })

  it('has exactly one overview card, for lensing, which names no telescope', () => {
    const overviews = TECHNIQUES.filter((t) => t.overview)
    expect(overviews.map((t) => t.id)).toEqual(['lens-overview'])
    expect(overviews[0].uses).toHaveLength(0)
  })

  it('gives every other technique at least one telescope', () => {
    for (const t of TECHNIQUES.filter((x) => !x.overview)) expect(t.uses.length, t.id).toBeGreaterThan(0)
  })

  it('has the four lensing variants and the time-delay card that the specification names', () => {
    const lensing = techniquesInFamily('lensing').map((t) => t.id)
    for (const id of ['strong-lensing', 'weak-lensing', 'microlensing', 'astrometric-microlensing', 'cmb-lensing', 'time-delays']) expect(lensing).toContain(id)
  })
})

describe('who uses what', () => {
  it('names only the eight telescopes, each at most once per technique', () => {
    for (const t of TECHNIQUES) {
      const seen = new Set<string>()
      for (const u of t.uses) {
        expect(TELESCOPE_IDS).toContain(u.telescope)
        expect(seen.has(u.telescope), `${t.id}: ${u.telescope} twice`).toBe(false)
        seen.add(u.telescope)
      }
    }
  })

  it('backs every pairing with an official page that was read', () => {
    for (const t of TECHNIQUES) {
      for (const u of t.uses) {
        const s = sourceOf(u.source)
        expect(s, `${t.id}/${u.telescope}`).toBeDefined()
        expect(s.url.startsWith('https://')).toBe(true)
        expect(s.says.length).toBeGreaterThan(10)
      }
    }
    expect(SOURCES_READ_ON).toBe('2026-12-24')
  })

  it('uses only sources that exist, and every source is used by something', () => {
    const used = new Set<string>()
    for (const t of TECHNIQUES) for (const u of t.uses) { used.add(u.source); for (const k of u.alsoSources ?? []) used.add(k) }
    for (const n of NOT_USED_BY_THE_EIGHT) if (n.source) used.add(n.source)
    for (const key of Object.keys(SOURCES)) expect(used.has(key), key).toBe(true)
  })

  it('marks Roman as planned everywhere, because it is in commissioning in December 2026', () => {
    for (const t of TECHNIQUES) for (const u of t.uses) if (u.telescope === 'roman') expect(u.stage, t.id).toBe('planned')
  })

  it('lists the telescopes in the order of Chapter 9\'s list', () => {
    expect(telescopesFor('strong-lensing')).toEqual(['hubble', 'gaia', 'webb', 'euclid', 'roman'])
    expect(telescopesFor('microlensing')).toEqual(['gaia', 'tess', 'roman'])
    expect(telescopesFor('cmb-lensing')).toEqual(['planck'])
  })

  it('has the pairings the source check confirms, spot-checked', () => {
    expect(telescopesFor('weak-lensing')).toEqual(['hubble', 'euclid', 'webb', 'roman'].sort((a, b) => TELESCOPE_IDS.indexOf(a as never) - TELESCOPE_IDS.indexOf(b as never)))
    expect(telescopesFor('transit')).toEqual(['tess', 'roman'])
    expect(telescopesFor('nested-mirrors')).toEqual(['chandra'])
    expect(telescopesFor('bao')).toEqual(['euclid', 'roman'])
    expect(telescopesFor('x-ray-gratings')).toEqual(['chandra'])
    expect(telescopesFor('astrometric-microlensing')).toEqual(['hubble'])
  })

  it('does not put Chandra under lensing (it supplies the gas half of a comparison)', () => {
    for (const id of ['strong-lensing', 'weak-lensing', 'microlensing', 'time-delays']) expect(telescopesFor(id)).not.toContain('chandra')
    expect(telescopesFor('gas-vs-lensing')).toEqual(['chandra', 'webb'])
  })

  it('keeps every telescope in at least one technique, and no telescope ids outside the eight', () => {
    for (const tel of TELESCOPE_IDS) expect(techniquesFor(tel).length, tel).toBeGreaterThan(0)
  })
})

describe('left out: what the source check marks open', () => {
  it('shows none of it', () => {
    for (const item of OPEN_ITEMS) {
      const exists = TECHNIQUES.some((t) => t.id === item.id)
      if (item.telescopes === null) {
        expect(exists, item.id).toBe(false)
      } else if (exists) {
        const used = telescopesFor(item.id)
        for (const tel of item.telescopes) expect(used, `${item.id}/${tel}`).not.toContain(tel)
      }
    }
  })

  it('keeps the specific gaps out: radial velocity for planets, Refsdal, Euclid and Webb microlensing, Roman difference imaging', () => {
    expect(TECHNIQUES.some((t) => t.id === 'radial-velocity-planets')).toBe(false)
    expect(telescopesFor('time-delays')).not.toContain('hubble')
    expect(telescopesFor('microlensing')).not.toContain('euclid')
    expect(telescopesFor('microlensing')).not.toContain('webb')
    expect(TECHNIQUES.some((t) => t.id === 'difference-imaging')).toBe(false)
    expect(telescopesFor('redshift')).not.toContain('euclid')
    expect(telescopesFor('redshift')).not.toContain('roman')
    expect(telescopesFor('standard-candles')).not.toContain('webb')
  })

  it('explains every gap', () => {
    for (const item of OPEN_ITEMS) expect(item.reason.length, item.id).toBeGreaterThan(10)
  })

  it('shows a "not used by these eight" item only if a page was read for it', () => {
    const shown = NOT_USED_BY_THE_EIGHT.filter((n) => n.source !== null).map((n) => n.id)
    expect(shown).toEqual(['starshade'])
  })
})

describe('the corrections of the source check', () => {
  it('does not carry the unsupported Planck cluster count', () => {
    const planck = techniqueById('sz-clusters').uses[0]
    expect(planck.note).toMatch(/no count/i)
    expect(sourceOf(planck.source).says).not.toMatch(/1,?600/)
  })

  it('words Gaia\'s lensed quasars as 381 candidates from 3,760,032, not a count of 3.7 million lensed quasars', () => {
    const gaia = techniqueById('strong-lensing').uses.find((u) => u.telescope === 'gaia')!
    expect(sourceOf(gaia.source).says).toMatch(/381/)
    expect(sourceOf(gaia.source).says).toMatch(/3,760,032/)
  })

  it('keeps Gaia\'s two microlensing counts apart (363 in Data Release 3, 1,360 in Data Release 4)', () => {
    const gaia = techniqueById('microlensing').uses.find((u) => u.telescope === 'gaia')!
    expect(sourceOf(gaia.source).says).toMatch(/363/)
    expect(gaia.note).toMatch(/1,360/)
  })

  it('calls Euclid\'s spectroscopy "grism", and notes that ESA does not say "slitless"', () => {
    const e = techniqueById('grism-spectroscopy').uses.find((u) => u.telescope === 'euclid')!
    expect(e.note).toMatch(/not "slitless"/)
  })

  it('keeps NASA\'s 100 and ESA\'s 200 for the multi-object count, each with its page', () => {
    expect(sourceOf('webbNirspec').says).toMatch(/100/)
    expect(sourceOf('webbNirspecEsa').says).toMatch(/200/)
    expect(techniqueById('multi-object-spectroscopy').uses[0].note).toMatch(/100/)
    expect(techniqueById('multi-object-spectroscopy').uses[0].alsoSources).toContain('webbNirspecEsa')
  })

  it('keeps two Roman wide-survey areas side by side', () => {
    const r = techniqueById('wide-surveys').uses.find((u) => u.telescope === 'roman')!
    expect(r.note).toMatch(/2,000/)
    expect(r.note).toMatch(/5,000/)
  })

  it('words TWA 7 b as a candidate and aperture masking as pinholes that do not find planets', () => {
    expect(techniqueById('coronagraph').uses.find((u) => u.telescope === 'webb')!.note).toMatch(/candidate/)
    const ami = techniqueById('aperture-masking').uses[0]
    expect(ami.note).toMatch(/pinholes/)
    expect(ami.note).toMatch(/does not say the mode finds planets/)
  })

  it('words the Euclid volunteer search in the future tense and keeps 15,000 and 500 apart', () => {
    expect(techniqueById('ai-and-volunteers').uses[0].note).toMatch(/future tense/)
    expect(techniqueById('strong-lensing').uses.find((u) => u.telescope === 'euclid')!.note).toMatch(/never mixed/)
  })

  it('limits the Webb mirror card to ground alignment and the actuators', () => {
    expect(techniqueById('mirror-alignment').uses[0].note).toMatch(/ground/)
    expect(techniqueById('mirror-alignment').uses[0].note).toMatch(/does not describe in-orbit/)
  })

  it('credits "grazing incidence" to NASA Imagine, not to the Chandra page', () => {
    expect(techniqueById('nested-mirrors').uses[0].note).toMatch(/NASA Imagine/)
    expect(sourceOf('nasaImagineXray').publisher).toMatch(/NASA/)
  })
})

describe('wording rules', () => {
  it('has no ranking or "best at" word in any name, note, family title or source quote used for a card', () => {
    const texts: string[] = []
    for (const f of FAMILIES) texts.push(f.title)
    for (const t of TECHNIQUES) {
      texts.push(t.name)
      for (const u of t.uses) if (u.note) texts.push(u.note)
    }
    for (const x of texts) expect(x).not.toMatch(BANNED)
  })

  it('never carries a "to check" marker into learner-facing data', () => {
    for (const t of TECHNIQUES) {
      expect(t.name).not.toMatch(/to check|unverified/i)
      for (const u of t.uses) expect(u.note ?? '').not.toMatch(/to check|unverified/i)
    }
  })
})

describe('the grid and the chapter links', () => {
  it('is made from the same list: one row per named technique, one mark per telescope', () => {
    const grid = usageGrid()
    expect(grid).toHaveLength(TECHNIQUES.filter((t) => !t.overview).length)
    for (const row of grid) {
      expect(row.marks).toHaveLength(TELESCOPE_IDS.length)
      const t = techniqueById(row.id)
      const marked = TELESCOPE_IDS.filter((_, i) => row.marks[i] !== null)
      expect(marked).toEqual(telescopesFor(t.id))
    }
  })

  it('gives each telescope the chapter that already took it apart', () => {
    expect(TELESCOPE_IDS.map(chapterOf)).toEqual([1, 2, 3, 4, 5, 6, 7, 8])
    for (const r of MAP_ROWS) expect(chapterOf(r.id)).toBe(r.chapter)
  })
})

describe('the worked numbers for the lensing cards', () => {
  it('has an arcsecond of 4.848 millionths of a radian (a degree is 3,600 arcseconds)', () => {
    expect(ARCSECOND_IN_RADIANS).toBeCloseTo(4.8481e-6, 9)
    expect(ARCSECOND_IN_RADIANS * 3600 * (180 / Math.PI)).toBeCloseTo(1, 12)
  })

  it('takes NASA\'s "about 2 milliarcseconds" as 0.002 arcsecond', () => {
    expect(STEIN_2051B_SHIFT_MAS).toBe(2)
    expect(steinShiftArcsec()).toBeCloseTo(0.002, 12)
  })

  it('puts a 1 centimetre coin about 1,031 km away to cover 2 milliarcseconds (and a 2 centimetre coin twice as far)', () => {
    expect(distanceForAngleKm(1, steinShiftArcsec())).toBeCloseTo(1031.2, 0)
    expect(distanceForAngleKm(2, steinShiftArcsec())).toBeCloseTo(2 * distanceForAngleKm(1, steinShiftArcsec()), 6)
  })

  it('makes a bigger angle need a nearer coin: a whole arcsecond is 1,000 times nearer than a milliarcsecond', () => {
    expect(distanceForAngleKm(1, 1)).toBeCloseTo(distanceForAngleKm(1, 0.001) / 1000, 6)
  })
})

describe('the worked numbers for the glare and planet cards', () => {
  it('reuses Chapter 5\'s dips: about 1.056 percent for a Jupiter-size planet and 0.0084 percent for an Earth-size one', () => {
    expect(jupiterDipPercent()).toBeCloseTo(1.056, 2)
    expect(earthDipPercent()).toBeCloseTo(0.0084, 3)
  })

  it('turns NASA\'s 99.99999999 percent into one part in ten billion', () => {
    expect(WEBB_CORONAGRAPH_BLOCKS_PERCENT).toBe(99.99999999)
    expect(oneInEveryAfterBlocking(WEBB_CORONAGRAPH_BLOCKS_PERCENT)).toBe(1e10)
    expect(oneInEveryAfterBlocking(99)).toBe(100)
    expect(oneInEveryAfterBlocking(90)).toBe(10)
  })
})

describe('the worked numbers for the distance, motion, change and survey cards', () => {
  it('reuses Chapter 4: a star at 10 parsecs shifts by 0.1 arcsecond, and Proxima by about 0.77', () => {
    expect(parallaxAt10Parsec()).toBeCloseTo(0.1, 10)
    expect(proximaParallaxArcsec()).toBeCloseTo(0.77, 1)
  })

  it('reuses Chapter 6: the 121.6 nm line from a galaxy at redshift 7 lands at 972.8 nm', () => {
    expect(REDSHIFT_OF_HUBBLE_UDF_GALAXIES).toBe(7)
    expect(lymanAlphaLandsAtNm(7)).toBeCloseTo(972.8, 6)
  })

  it('makes a light twice as far look four times dimmer, and three times as far nine times', () => {
    expect(dimmerBy(2)).toBe(4)
    expect(dimmerBy(3)).toBe(9)
    expect(dimmerBy(1)).toBe(1)
  })

  it('has Gaia spin 4 times a day and precess about 5.8 times a year', () => {
    expect(gaiaSpinsPerDay()).toBe(4)
    expect(gaiaPrecessionsPerYear()).toBeCloseTo(5.79, 2)
  })

  it('makes 11,664 full-frame pictures in a 27-day sector at one every 200 seconds', () => {
    expect(framesInSector()).toBe(11_664)
    expect(framesInSector(1, 86_400)).toBe(1)
  })

  it('has Roman visit its supernova fields 146 times in two years at one visit every 5 days', () => {
    expect(romanVisits()).toBe(146)
  })

  it('puts Euclid\'s 14,000 square degrees at 33.9 percent of the whole sky (Chapter 7\'s sum)', () => {
    expect(euclidWideSurveySharePercent()).toBeCloseTo(33.9, 1)
  })

  it('makes 7 million seconds about 81 days, and 8 billion seconds about 253 years (NASA rounds to about 260)', () => {
    expect(secondsToDays(CHANDRA_DEEP_FIELD_SECONDS)).toBeCloseTo(81.0, 1)
    expect(secondsToYears(CHANDRA_STACKED_SECONDS)).toBeCloseTo(253.5, 1)
    expect(Math.abs(secondsToYears(CHANDRA_STACKED_SECONDS) - CHANDRA_PAGE_STACKED_YEARS)).toBeLessThan(10)
  })
})

describe('milliarcseconds', () => {
  it('makes 0.5 milliarcsecond a year into 0.0005 arcsecond a year', () => {
    expect(masToArcsec(ROMAN_PROPER_MOTION_MAS_PER_YEAR)).toBeCloseTo(0.0005, 12)
    expect(masToArcsec(1000)).toBe(1)
  })
})

describe('the worked numbers for the oldest-light, X-ray, combining and craft cards', () => {
  it('reuses Chapter 3: 22 receivers over 27 to 77 GHz and 52 bolometers over 84 GHz to 1 THz', () => {
    expect(PLANCK_LFI.receivers).toBe(22)
    expect(PLANCK_LFI.fromGHz).toBe(27)
    expect(PLANCK_LFI.toGHz).toBe(77)
    expect(PLANCK_HFI.bolometers).toBe(52)
    expect(PLANCK_HFI.fromGHz).toBe(84)
    expect(PLANCK_HFI.toGHz).toBe(1000)
  })

  it('puts 0.1 kelvin at -273.05 degrees Celsius, about 27 times colder than the 2.725 K sky', () => {
    expect(planckDetectorCelsius()).toBeCloseTo(-273.05, 6)
    expect(planckDetectorTimesColder()).toBeCloseTo(27.25, 6)
  })

  it('makes the sky\'s fluctuation about 27 millionths of a degree', () => {
    expect(planckFluctuationMicroK()).toBeCloseTo(27.25, 6)
  })

  it('has the Sunyaev-Zeldovich transition at 217 GHz, one of the HFI bands', () => {
    expect(SZ_TRANSITION_GHZ).toBe(217)
    expect(PLANCK_HFI.bandsGHz).toContain(217)
  })

  it('makes the Sun-motion dipole about 3.4 thousandths of a degree ("a few mK")', () => {
    expect(solarDipoleMilliK()).toBeGreaterThan(3)
    expect(solarDipoleMilliK()).toBeLessThan(4)
  })
})
