// The Black Holes and Strong Gravity group's closing section ("Putting It All Together"). It adds no physics, no controls and no new term: it retells the group's eleven
// experiments as one story. Every figure comes from `blackHolesSynthesisFigures()`, which reads it from the earlier experiment's own export, so it cannot drift from what
// the learner saw. See docs/experiments/black-holes-and-strong-gravity/closing-synthesis.md (approved with all defaults on 2026-12-01; wording approved by the owner, CLAUDE.md §28.1).
import { blackHolesSynthesisFigures } from '../physics/blackHolesSynthesisFigures'

const textStyle = { fontSize: '0.9375rem', lineHeight: 1.6 } as const

const SUPERSCRIPT: Record<string, string> = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' }
// 2.1 × 10⁶⁷ written with the given number of significant figures.
function sci(value: number, digits: number): string {
  const [mantissa, exponent] = value.toExponential(digits - 1).split('e')
  return `${Number(mantissa)} × 10${String(Number(exponent)).split('').map((c) => SUPERSCRIPT[c]).join('')}`
}
const whole = (value: number) => Math.round(value).toLocaleString('en-US')
const nearest = (value: number, step: number) => (Math.round(value / step) * step).toLocaleString('en-US')
const one = (value: number) => value.toFixed(1)
const two = (value: number) => value.toFixed(2)
const percent = (fraction: number) => `${one(fraction * 100)}%`
// 0.71 percent: the share written to two decimals without floating-point noise.
const shareOf = (fraction: number) => Number((fraction * 100).toPrecision(3))

export function BlackHolesSynthesis() {
  const f = blackHolesSynthesisFigures()
  const cell = { padding: '0.4rem 0.75rem 0.4rem 0', borderBottom: '1px solid var(--border-color, #ddd)' } as const
  const rows: Array<[string, string, string]> = [
    ['1. How small is a black hole?', `About ${whole(f.size.horizonKmPerSun)} km for each Sun; real objects far larger`, 'A black hole is a size that matter must be squeezed inside'],
    ['2. Time near a black hole', 'A clock slows by √(1 − r_s ÷ r)', 'Gravity slows time, by the same factor at the same horizon radii'],
    ['3. Orbits near a black hole', `A last safe orbit at ${f.rulers.lastSafeOrbitRadii} horizon radii`, 'Not every circular orbit is safe'],
    ['4. Light near a black hole', `Capture inside about ${one(f.rulers.criticalAimRadii)}; light circles at ${f.rulers.photonSphereRadii}`, 'Light can be trapped'],
    ['5. Falling in', 'Finite time for the traveler, unlimited for the far clock', 'Two clocks, neither the real time'],
    ['6. Seeing the fall', 'Flashes arrive ever further apart', 'The far observer never sees the crossing'],
    ['7. The color of the fall', 'A green lamp turns red, then infrared', 'The same stretch as in 6'],
    ['8. Spinning black holes', `Safe orbit moves to ${two(f.spin.withSpinRadii)} or ${two(f.spin.againstSpinRadii)} at spin ${f.spin.spin}`, 'Spin changes where orbits are safe and how much energy is released'],
    ['9. How a black hole forms', `Limits at ${f.formation.chandrasekhar} Suns and between about ${f.formation.neutronStarTop} and ${f.formation.neutronStarUnknownTop}`, 'Black holes form when nothing known holds the core up'],
    ['10. Hawking radiation', `${f.hawking.oneSunKelvin.toFixed(8)} K for 1 Sun; ${sci(f.hawking.oneSunLifetimeYears, 1)} years`, 'A black hole glows faintly, and today grows'],
    ['11. Why quasars outshine galaxies', `${one(f.quasar.shareNoSpin * 100)} to ${whole(f.quasar.shareCeiling * 100)} percent against ${shareOf(f.quasar.shareFusion)}; about 1 part in ${one(f.quasar.widthRatio / 1e6)} million`, 'Feeding turns a larger share of mass into light, from a small place'],
  ]

  return (
    <div className="exp-card" style={{ marginTop: '2rem', padding: '1.5rem', ...textStyle }} aria-label="Putting it all together">
      <h2 style={{ marginTop: 0 }}>Putting It All Together: What Do We Know About Black Holes, and How Sure Are We?</h2>
      <p>
        You have now run all eleven experiments in this group. They asked different questions, but they were never separate. Together they tell one story, and one idea runs
        through nearly all of it. This section puts the pieces in order, and says plainly which parts are established, which we gave you without deriving, and which are still
        open. It adds nothing new: every number below is one you have already seen.
      </p>

      <h3>The one idea that runs through the group: count distance in horizon radii</h3>
      <p>
        From Black Holes 2 onward you measured distance from a black hole in <strong>horizon radii</strong>, the black hole’s own ruler (Black Holes 1). Count that way and almost
        everything strong gravity did is the <strong>same for every black hole</strong>, a small one of 10 Suns or a giant of billions: the clock slows by the same factor at the
        same number of horizon radii, the last safe orbit is at the same {f.rulers.lastSafeOrbitRadii} horizon radii, the same aim is captured, a falling lamp turns the same
        colour. The mass sets only the scale, the size of the ruler. A few things do depend on the mass, and they are the ones the story picks out below.
      </p>

      <h3>The story in seven steps</h3>
      <p>
        <strong>1. A black hole is a size, not a thing</strong> (Black Holes 1). Any mass becomes a black hole if all of it is squeezed inside its horizon radius, 2GM/c². That is
        about {whole(f.size.horizonKmPerSun)} kilometers for each Sun. Real objects are far from that: the Sun would have to shrink about {nearest(f.size.sunTimesTooBig, 1000)} times,
        Earth about {nearest(f.size.earthTimesTooBig, 1e7).replace(/,000,000$/, '')} million times, and even a neutron star is about {whole(f.size.neutronStarTimesTooBig)} times too big.
      </p>
      <p>
        <strong>2. Near a black hole, clocks, orbits and light behave differently</strong> (Black Holes 2, 3 and 4). A clock held still near a black hole ticks slowly by the
        factor √(1 − r_s ÷ r), falling toward zero at the horizon. A circular orbit has a last safe radius at {f.rulers.lastSafeOrbitRadii} horizon radii, and inside it a small
        nudge sends a probe in. Light is bent far more than the simple formula says: light aimed closer than about {one(f.rulers.criticalAimRadii)} horizon radii is captured, and
        light can circle at {f.rulers.photonSphereRadii} horizon radii. All of these are the same numbers for every black hole.
      </p>
      <p>
        <strong>3. Falling in is two stories about one event</strong> (Black Holes 5, 6 and 7). A traveler who falls in reaches the horizon after a finite time on their own
        watch. A far-away observer receives the traveler’s flashes further and further apart, and the flash sent at the horizon never arrives, so they never see the traveler
        cross. The traveler’s lamp also turns redder as it falls, through infrared to microwaves. These are two descriptions of the same event, and neither is “the real time”.
        What does depend on the mass is what the traveler feels: the stretching at the horizon is far larger for a small black hole than for a giant one.
      </p>
      <p>
        <strong>4. Spin moves the safe orbit</strong> (Black Holes 8). The space around a spinning black hole is dragged round with it. At a spin of {f.spin.spin} the last safe orbit
        is at {two(f.spin.withSpinRadii)} reference radii for a probe circling with the spin and {two(f.spin.againstSpinRadii)} against it, where a black hole that does not spin has{' '}
        {f.spin.noSpinRadii}. The closer in the last safe orbit, the more of its rest-mass energy a probe gives up on the way down: {percent(f.spin.energyWithSpin)} with the spin,
        against {percent(f.spin.energyNoSpin)} with no spin and {percent(f.spin.energyAgainstSpin)} against.
      </p>
      <p>
        <strong>5. Black holes form when nothing can hold a core up</strong> (Black Holes 9). Electrons hold up a white dwarf up to {f.formation.chandrasekhar} Suns. Neutrons hold up a
        neutron star, about 12 to 13 km in radius, up to somewhere between about {f.formation.neutronStarTop} and {f.formation.neutronStarUnknownTop} Suns, which is not known
        exactly. Above that, nothing known holds the core up, and it collapses until it is inside its horizon.
      </p>
      <p>
        <strong>6. A black hole is not perfectly black, but today it grows</strong> (Black Holes 10). A black hole gives off a very faint heat, called Hawking radiation, and the
        smaller it is, the hotter. One of 1 Sun is about {f.hawking.oneSunKelvin.toFixed(8)} K. Space is warmer than that: the cosmic microwave background is{' '}
        {f.hawking.backgroundKelvin} K, so every black hole found in space takes in more than it gives out. Left alone in perfectly cold space, a black hole of 1 Sun would take about{' '}
        {sci(f.hawking.oneSunLifetimeYears, 1)} years to evaporate, against the universe’s {sci(f.hawking.universeAgeYears, 2)} years.
      </p>
      <p>
        <strong>7. A black hole that is fed can outshine a galaxy</strong> (Black Holes 11). Gas falling toward a black hole turns {one(f.quasar.shareNoSpin * 100)} percent of its mass
        into light with no spin, and up to about {whole(f.quasar.shareCeiling * 100)} percent in theory, against {shareOf(f.quasar.shareFusion)} percent for fusion in a star. That is why a
        quasar like 3C 273, about {f.quasar.luminositySolar / 1e12} trillion Suns of light, about {nearest(f.quasar.timesMilkyWay, 10)} times the Milky Way, needs only a few Suns of gas a
        year. And its flicker limits its size: a source that changes in a week is no wider than about 1 part in {one(f.quasar.widthRatio / 1e6)} million of its galaxy.
      </p>

      <h3>How it fits together</h3>
      <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
        <table style={{ borderCollapse: 'collapse', fontSize: '0.875rem', width: '100%' }}>
          <thead>
            <tr>
              {['Experiment', 'What we saw', 'What it tells us'].map((h) => (
                <th key={h} style={{ textAlign: 'left', padding: '0.4rem 0.75rem 0.4rem 0', borderBottom: '2px solid var(--border-color, #ccc)' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([experiment, saw, tells]) => (
              <tr key={experiment}>
                <td style={cell}>{experiment}</td>
                <td style={cell}>{saw}</td>
                <td style={{ ...cell, paddingRight: 0 }}>{tells}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>What is established, what we gave you, and what is still open</h3>
      <p>
        <strong>Seen in real black holes.</strong> Real black holes have been photographed, merged and weighed: the two Event Horizon Telescope pictures (Black Holes 10), the
        gravitational-wave merger GW231123 (Black Holes 8), Gaia BH3 at about 33 Suns (Black Holes 9), and quasars fed by gas falling toward supermassive black holes (Black Holes 11).
      </p>
      <p>
        <strong>Given and not derived.</strong> The formulas for the clock factor, the orbits, the bending of light, the spin and the Hawking temperature were stated, not derived.
        They are standard results, and several experiments say where each comes from.
      </p>
      <p style={{ marginBottom: '0.25rem' }}>
        <strong>Still open:</strong>
      </p>
      <ul>
        <li>
          <strong>Hawking radiation has never been seen from a real black hole</strong> (Black Holes 10). The times to evaporate are rough, and about ten times too long against Page’s
          careful calculation.
        </li>
        <li>
          <strong>How heavy a neutron star can be</strong> is known only to between about {f.formation.neutronStarTop} and {f.formation.neutronStarUnknownTop} Suns (Black Holes 9).
        </li>
        <li>
          <strong>The spin of a real quasar’s black hole</strong> is not well known, so the share of mass turned to light is a range (Black Holes 11).
        </li>
        <li>
          <strong>How a disk makes its light, and what drives the jets,</strong> were not modelled (Black Holes 11).
        </li>
        <li>
          <strong>What becomes of the information that fell in</strong> is the information paradox, and it is not solved (Black Holes 10).
        </li>
      </ul>

      <h3>How this fits with the earlier chapters</h3>
      <p>
        This group used ideas from the chapters before it. The slowing of a clock near a black hole is the same slowing you met in Gravity 2, and the bending of light is the same
        bending you met in Gravity 8, here taken to its extreme. Gravity 7 first asked what a black hole is. The merging black holes of Black Holes 8 are the kind of event the
        Gravitational Waves chapter is about. And the cosmic microwave background in Black Holes 10 is the one from Cosmology 3. Cosmic Horizons 22 takes up where this group stops,
        with the question of how fast a black hole can grow.
      </p>

      <h3>Why we waited until now to say this</h3>
      <p style={{ marginBottom: 0 }}>
        We could have started the group with the whole picture, but that would have asked you to accept a list of claims before you had any reason to believe them. Instead each
        experiment was one small piece, and only now, with all of it in hand, does the picture read as “that is just what I watched happen”.
      </p>
    </div>
  )
}
