import { MORRIS_THORNE_ANCHOR_CIRCUMFERENCE_M, exampleSteps, resultsCheckUp } from '../physics/wormholes'

// Evidence and Imagination, Experiment 1, audit (Gravity 7 pass), Stage 2: the "Words and formulas" box
// (wording in docs/audit/evidence-and-imagination/01-draft-wording.md, Stage 2 section 1, approved by the owner on 2026-12-03, "all defaults").
// The words are always shown. The formulas wait until the first Run has finished, because the mass, the tension and the Casimir shortfall give away
// Prediction 2 (CLAUDE.md §12). Every number comes from the physics module (resultsCheckUp, exampleSteps), never typed in (CLAUDE.md §9).

const SUPERSCRIPT: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' }
function sci(x: number, digits: number = 1): string {
  const exponent = Math.floor(Math.log10(x))
  const mantissa = x / Math.pow(10, exponent)
  return `${mantissa.toFixed(digits)} × 10${String(exponent).split('').map((ch) => SUPERSCRIPT[ch]).join('')}`
}
const n2 = (x: number) => x.toFixed(2)

export function wormholeReferenceEntries(afterRun: boolean): { term: string; meaning: string }[] {
  const entries = [
    { term: 'Spacetime', meaning: 'space and time taken together as one stage. Mass bends it, and the bending is what we feel as gravity.' },
    { term: 'Wormhole', meaning: 'a possible tunnel through spacetime that joins two places, or two universes. No one has seen one.' },
    { term: 'Mouth, throat', meaning: 'the two openings of a wormhole, and its narrowest part between them.' },
    { term: 'Flare-out', meaning: 'the outward bend of the throat’s walls on both sides of the narrowest point, like the neck of a vase. A throat that stays open must flare out.' },
    { term: 'Einstein–Rosen bridge', meaning: 'the first tunnel-like shape, found in 1935 in a model of a particle. It belongs to the full mathematical solution for a black hole.' },
    { term: 'Negative energy, exotic matter', meaning: 'ordinary matter and light have energy above zero. Negative energy would be below the energy of empty space. Matter that had it would be called exotic. None is known in more than a trace.' },
    { term: 'Null energy condition', meaning: 'a rule that ordinary matter obeys: light rays passing it are bent together and never apart. A throat that stays open would have to break it. This page uses the name only.' },
    { term: 'Tension', meaning: 'a stretching pull, like the pull along a taut rope. Here it is measured as force per square metre.' },
    { term: 'Pascal (Pa) and dyn/cm²', meaning: 'a pascal is one newton of force on one square metre. The air around you presses with about 100,000 Pa. A dyn/cm² is an older unit: 1 dyn/cm² = 0.1 Pa.' },
    { term: 'Joule (J)', meaning: 'a unit of energy. Lifting an apple (about 100 grams) one metre takes about 1 joule.' },
    { term: 'Casimir effect', meaning: 'two uncharged metal plates held very close together in a vacuum are pushed together by a tiny force. The energy in the gap is slightly below that of empty space, which is a very small amount of negative energy. Its force has been measured.' },
    { term: 'Echo (gravitational-wave echo)', meaning: 'a faint repeat of a signal, a little later, in gravitational-wave data. Some ideas say a wormhole, unlike a black hole, would leave one. Gravitational waves are ripples in spacetime from violent events such as two black holes merging (see the LIGO link).' },
    { term: 'Bayes factor', meaning: 'a number that says how much better one explanation fits the data than another. A value near 1 means the data cannot tell them apart. Some papers give its natural logarithm, written ln B or the log Bayes factor: a log of 0 means the data cannot tell them apart. Table 3 uses the log.' },
    { term: 'Log scale (the rulers of masses)', meaning: 'each step along the ruler multiplies the number by the same amount, here a million, so a car and the Sun fit on one ruler.' },
    { term: 'Qubit', meaning: 'the basic memory unit of a quantum computer. The tutor uses the word when it describes the 2022 experiment.' },
    { term: 'Jupiter mass', meaning: 'the mass of Jupiter, about 1.9 × 10²⁷ kg, used here as a yardstick.' },
  ]
  if (!afterRun) {
    entries.push({ term: 'Formulas', meaning: 'the formulas, with worked examples, appear here after the run, because they would give away your predictions.' })
    return entries
  }
  const c = resultsCheckUp()
  const s = exampleSteps()
  entries.push(
    {
      term: 'Formula 1: the mass that holds a throat open',
      meaning: `M = π × b₀ × c² ÷ (2G), where b₀ is the throat’s radius. For ${s.radiusM} m: π × ${s.radiusM} × (3.00 × 10⁸)² ÷ (2 × 6.67 × 10⁻¹¹) = ${sci(s.closedFormKg)} kg, which is ${n2(s.jupiters)} Jupiters. This is derived on this page. A second formula from a summary, b₀c² ÷ G, gives ${n2(c.secondaryJupiters)} Jupiters; the two differ by π ÷ 2 = 1.57. Neither was checked against Morris and Thorne’s paper.`,
    },
    {
      term: 'Formula 2: the tension at the throat',
      meaning: `τ = c⁴ ÷ (8π G b₀²). For ${s.radiusM} m: ${sci(s.tensionPa)} Pa. For 3 km: ${sci(c.tension3kmPa)} Pa (${sci(c.tension3kmDynPerCm2)} dyn/cm²), the same size as the pressure at the centre of a massive neutron star. (Morris and Thorne’s own anchor is the pressure at the centre of the most massive neutron stars, for a throat ${MORRIS_THORNE_ANCHOR_CIRCUMFERENCE_M / 1000} kilometres round.)`,
    },
    {
      term: 'Formula 3: the Casimir energy',
      meaning: `E = π² ħ c ÷ (720 d³) per square metre of ideal plates a distance d apart, counted as negative. For d = ${c.casimirGapM * 1e6} µm: ${sci(c.casimirJPerM2)} J per m².`,
    },
    {
      term: 'Formula 4: the shortfall',
      meaning: `the energy the throat needs (M × c², here ${sci(c.neededJ)} J) ÷ the plates’ energy (${sci(c.casimirJPerM2)} J) = about ${sci(c.shortfall, 0)} times too small.`,
    },
    {
      term: 'Formula 5: how the simplest throat closes',
      meaning: 'on each Kruskal slice T the throat’s radius r solves (r ÷ r_s − 1) × e^(r ÷ r_s) = −T², where r_s = 2GM ÷ c². It falls from r_s at T = 0 to 0 at T = 1. The Fuller–Wheeler abstract says the throat pinches off in a finite time; the relation and the numbers are the standard Kruskal relation, worked on this page.',
    },
  )
  return entries
}
