import type { ReactNode } from 'react'
import {
  BEND_AXIS,
  LIGHT_GUIDE_FACTS,
  PUBLISHED_SUN_BEND,
  bendDiagramBars,
  coinDistanceMetres,
  earthBendCheck,
  logAxisFraction,
  sunBendCheck,
} from '../physics/lightBendingExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { LookForList } from './WideBinariesExperiment'

// Gravity and Curved Spacetime, Experiment 8: "The light-bending field guide" (Step 10, 13 December 2026), shown after the tutor's explanation so that it gives away nothing
// before the learner has guessed (CLAUDE.md §12). Draft wording: docs/audit/gravity-and-curved-spacetime/08-fieldguide-draft-wording.md (owner's "all defaults", 13 December
// 2026). Every number comes from the physics module (CLAUDE.md §9). All sources were read through a summarising fetch tool, and each quoted fragment was then re-checked
// against the live page. No source states reuse terms for its images, so no image is copied.

const GUIDE = '#7c3aed'
const paragraph = { margin: '0 0 0.75rem', lineHeight: 1.6 } as const
const note = { fontSize: '0.8125rem', margin: '0.5rem 0 0', color: 'var(--text-muted)' } as const
const cell = { padding: '0.35rem 0.6rem', borderBottom: '1px solid var(--border-color, #ddd)', textAlign: 'left' as const, verticalAlign: 'top' as const }

function Section({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <section style={{ marginTop: '1.5rem', padding: '1rem 1.25rem', border: '1px solid var(--border-color, #ddd)', borderLeft: `6px solid ${GUIDE}`, borderRadius: '8px', fontSize: '0.9375rem' }}>
      <h4 style={{ margin: '0 0 0.75rem', color: GUIDE, fontSize: '1.125rem' }}>
        {n}. {title}
      </h4>
      {children}
    </section>
  )
}

function Label({ kind }: { kind: 'measured' | 'page-numbers' | 'summary' | 'debated' }) {
  const text =
    kind === 'measured'
      ? 'Real measurements and observations, as published'
      : kind === 'page-numbers'
        ? 'Figures calculated on this page'
        : kind === 'debated'
          ? 'Still debated, or still open'
          : 'What the sources say, in our words'
  const color = kind === 'measured' ? '#0f766e' : kind === 'page-numbers' ? '#7c3aed' : kind === 'debated' ? '#b45309' : '#0369a1'
  return <p style={{ margin: '0 0 0.75rem', fontSize: '0.75rem', fontWeight: 'bold', letterSpacing: '0.04em', textTransform: 'uppercase', color }}>{text}</p>
}

const arcsec = (x: number) => (x >= 0.01 ? x.toFixed(3) : x.toFixed(5))

const LINKS = [
  { href: 'https://esahubble.org/news/heic1505/', label: 'ESA/Hubble, “An explosive quartet”', what: 'the first sighting of one exploding star in four places at once, around a galaxy cluster (5 March 2015).' },
  { href: 'https://esahubble.org/news/heic1525/', label: 'ESA/Hubble, “Caught in the act”', what: 'the same star reappearing on the date the models predicted, and why each picture shows a different moment (16 December 2015).' },
  { href: 'https://science.nasa.gov/missions/webb/nasas-webb-delivers-deepest-infrared-image-of-universe-yet/', label: 'NASA, “NASA’s Webb Delivers Deepest Infrared Image of Universe Yet”', what: 'Webb’s first deep field, with the lensing cluster and its arcs (12 July 2022).' },
  { href: 'https://science.nasa.gov/mission/roman-space-telescope/exoplanets/', label: 'NASA, Roman Space Telescope, “Exoplanets”', what: 'how a star or planet passing in front of a distant star brightens it, and how Roman will use that.' },
  { href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/sunfact.html', label: 'NASA, Sun Fact Sheet', what: 'the Sun’s mass, size and gravity, side by side with the Earth’s: the numbers used in section 2.' },
  { href: 'https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html', label: 'NASA, Earth Fact Sheet', what: 'the Earth’s mass, radius and gravity: the numbers used in section 2.' },
]

// ---- Section 2: our own bar diagram on a logarithmic axis (calculated here) ----
const X0 = 270
const W = 460
const TICKS = [1e-4, 1e-3, 1e-2, 1e-1, 1, 10]

function BendDiagram() {
  const bars = bendDiagramBars()
  const text = '#e5e7eb'
  const muted = '#9ca3af'
  const colours = { earth: '#2dd4bf', sunTen: '#fbbf24', sunTwo: '#fb923c', sunEdge: '#f472b6' }
  const labels = {
    earth: 'Grazing the Earth’s surface',
    sunTen: 'Passing the Sun at 10 Sun-radii',
    sunTwo: 'Passing the Sun at 2 Sun-radii',
    sunEdge: 'Grazing the Sun’s edge',
  }
  const published = logAxisFraction(PUBLISHED_SUN_BEND.kennefickArcseconds, BEND_AXIS.min, BEND_AXIS.max)
  return (
    <svg viewBox="0 0 760 330" style={{ width: '100%', maxWidth: '760px', display: 'block', background: '#0f172a', borderRadius: '8px' }} role="img"
      aria-label={`Four bars on a logarithmic axis showing how far a ray of light is turned, in arcseconds: ${bars.map((b) => `${labels[b.key]} ${arcsec(b.arcseconds)}`).join('; ')}. Calculated here.`}>
      <text x={16} y={22} fill={text} fontSize={15} fontWeight="bold">How far light is turned, in arcseconds (calculated here)</text>
      {TICKS.map((t) => {
        const x = X0 + logAxisFraction(t, BEND_AXIS.min, BEND_AXIS.max) * W
        return (
          <g key={t}>
            <line x1={x} y1={40} x2={x} y2={236} stroke={muted} strokeDasharray="3 4" />
            <text x={x} y={254} fill={muted} fontSize={11} textAnchor="middle">{t}</text>
          </g>
        )
      })}
      {bars.map((b, i) => {
        const y = 52 + i * 46
        const w = logAxisFraction(b.arcseconds, BEND_AXIS.min, BEND_AXIS.max) * W
        return (
          <g key={b.key}>
            <text x={16} y={y + 17} fill={text} fontSize={12}>{labels[b.key]}</text>
            <rect x={X0} y={y} width={w} height={26} fill={colours[b.key]} rx={2} />
            <text x={X0 + w + 8} y={y + 18} fill={text} fontSize={12}>{arcsec(b.arcseconds)}</text>
          </g>
        )
      })}
      <line x1={X0 + published * W} y1={52 + 3 * 46 - 6} x2={X0 + published * W} y2={52 + 3 * 46 + 34} stroke="#38bdf8" strokeWidth={3} />
      <text x={X0 + published * W - 8} y={52 + 3 * 46 + 48} fill="#38bdf8" fontSize={11} textAnchor="end">published: {PUBLISHED_SUN_BEND.kennefickArcseconds} (Physics Today), {PUBLISHED_SUN_BEND.willArcseconds} (Will)</text>
      <text x={X0 + W / 2} y={274} fill={muted} fontSize={11} textAnchor="middle">arcseconds, on a logarithmic axis: each step to the right is ten times more</text>
      <text x={16} y={300} fill={muted} fontSize={11}>The Earth’s bar is short because its bend is about 3,000 times smaller than the Sun’s, not because the axis is cut off.</text>
      <text x={16} y={318} fill={muted} fontSize={11}>The blue mark is a published value. Every bar is calculated here from NASA’s mass and size figures.</text>
    </svg>
  )
}

function Timeline() {
  const f = LIGHT_GUIDE_FACTS
  const items: { when: string; what: string; src: string }[] = [
    { when: String(f.einstein.generalRelativity), what: 'Einstein publishes his theory of general relativity.', src: 'Royal Museums Greenwich' },
    { when: String(f.dyson), what: 'Sir Frank Dyson plans an experiment to test the bending of light.', src: 'Royal Museums Greenwich' },
    { when: '1919', what: 'The eclipse test measures a bend of “a little under 2 arcseconds” (the tutor’s point 5).', src: 'Royal Museums Greenwich' },
    { when: String(f.refsdal.proposedYear), what: 'Sjur Refsdal proposes using time-delayed images of a lensed supernova to study the expansion of the universe.', src: 'ESA/Hubble' },
    { when: 'Nov 2014', what: 'Hubble spots four separate images of one exploding star.', src: 'ESA/Hubble' },
    { when: f.refsdal.reappeared, what: 'The supernova, nicknamed Refsdal, reappears as predicted.', src: 'ESA/Hubble' },
    { when: f.webbDeepField.released, what: `Webb’s first deep field, with the galaxy cluster ${f.webbDeepField.cluster} as the lens.`, src: 'NASA' },
  ]
  return (
    <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
      <tbody>
        {items.map((t) => (
          <tr key={t.when + t.what}>
            <td style={{ ...cell, fontWeight: 'bold', whiteSpace: 'nowrap' }}>{t.when}</td>
            <td style={cell}>{t.what}</td>
            <td style={{ ...cell, color: 'var(--text-muted)' }}>{t.src}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function LightBendingFieldGuide() {
  const f = LIGHT_GUIDE_FACTS
  const sun = sunBendCheck()
  const earth = earthBendCheck()
  const coin = coinDistanceMetres(sun.edgeArcseconds)
  return (
    <div style={{ marginTop: '2rem', padding: '1.25rem', border: `2px solid ${GUIDE}`, borderRadius: '10px', backgroundColor: 'rgba(124, 58, 237, 0.04)' }}>
      <h3 style={{ marginTop: 0, color: GUIDE }}>The light-bending field guide</h3>
      <p style={{ ...paragraph, fontSize: '0.9375rem' }}>
        On the page you aimed light past a mass and measured how much it turned. This guide shows how big that turn really is for the Sun and for the Earth, how the same bending lets us see one exploding star four times, how a cluster of
        galaxies acted as a telescope in Webb’s first deep field, and how a single star passing in front of another can brighten it. Eight short sections, with the sources beside them. Every item is marked as a measurement, a calculation made
        on this page, or something still open.
      </p>

      <Section n={1} title="Myth, fact or still a mystery?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Claim</th>
              <th style={cell}>Verdict</th>
              <th style={cell}>In plain words</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>“Light has no mass, so gravity cannot bend it.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Royal Museums Greenwich: “In both Newton’s and Einstein’s views, the path of light can be bent by gravity.” Einstein predicted twice Newton’s amount.</td>
            </tr>
            <tr>
              <td style={cell}>“You could see the bend with your eyes.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>At the Sun’s edge it is about {PUBLISHED_SUN_BEND.kennefickArcseconds} arcseconds, which is {PUBLISHED_SUN_BEND.kennefickArcseconds} ÷ 3,600 of a degree. The 1919 team measured “a little under 2 arcseconds”.</td>
            </tr>
            <tr>
              <td style={cell}>“The Earth bends light too, only less.”</td>
              <td style={cell}><strong>Fact (calculated here)</strong></td>
              <td style={cell}>About {arcsec(earth.surfaceArcseconds)} arcseconds at the Earth’s surface (section 2).</td>
            </tr>
            <tr>
              <td style={cell}>“Only huge clusters of galaxies act as lenses.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>NASA says a star or planet passing in front of a more distant star also acts as “a natural magnifying glass” (section 5).</td>
            </tr>
            <tr>
              <td style={cell}>“A lensed exploding star shows up once.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Hubble saw one in {f.refsdal.images} places at once, and then saw it again (section 3).</td>
            </tr>
            <tr>
              <td style={cell}>“Gravitational lenses are only for pretty pictures.”</td>
              <td style={cell}><strong>Myth</strong></td>
              <td style={cell}>Webb’s first deep field uses one to magnify galaxies seen when the universe was less than a billion years old (section 4).</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={2} title="How big is the bend?">
        <Label kind="page-numbers" />
        <p style={paragraph}>
          Einstein’s theory gives a simple result for light passing a mass at some distance from its centre. The turn, in radians, is 4 × GM ÷ (c² × distance), where GM records the mass (NASA’s fact sheets give it directly) and c is the speed
          of light. This is the standard result of the theory. We found no plain official page that states it, so this guide calls it a calculation made on this page, and checks it.
        </p>
        <p style={paragraph}>
          For the Sun, NASA’s sheet gives GM = 132,712 × 10⁶ km³/s² and a radius of 695,700 km. For light grazing the Sun’s edge the result is {arcsec(sun.edgeArcseconds)} arcseconds. Physics Today gives {PUBLISHED_SUN_BEND.kennefickArcseconds} (the tutor’s
          point 4) and Will’s review {PUBLISHED_SUN_BEND.willArcseconds}: the calculation is within {Math.abs(sun.kennefickDifferencePercent) < 0.1 ? '0.1' : Math.abs(sun.kennefickDifferencePercent).toFixed(2)} percent of the first and within 0.05 percent of the second. The rule also says the bend is <em>inversely proportional to the distance</em>,
          as the page’s slider showed: twice as far from the Sun’s centre leaves half the bend ({arcsec(sun.atTwoRadiiArcseconds)} arcseconds), and ten Sun-radii leaves a tenth ({arcsec(sun.atTenRadiiArcseconds)}).
        </p>
        <p style={paragraph}>
          For the Earth (GM 0.39860 × 10⁶ km³/s², mean radius 6,371 km), light grazing its surface turns by about {arcsec(earth.surfaceArcseconds)} arcseconds, about {(Math.round(earth.sunEdgeOverEarthSurface / 10) * 10).toLocaleString('en-US')} times less than at the Sun’s edge. The reason: the Sun’s GM
          is {f.sunMassInEarths.toLocaleString('en-US')} times the Earth’s, and its radius is only {f.sunRadiusInEarthRadii} times bigger. {f.sunMassInEarths.toLocaleString('en-US')} ÷ {f.sunRadiusInEarthRadii} is about {(Math.round(earth.gmRatio / earth.radiusRatio / 10) * 10).toLocaleString('en-US')}.
        </p>
        <p style={paragraph}>
          <strong>An everyday comparison.</strong> {PUBLISHED_SUN_BEND.kennefickArcseconds} arcseconds is about the width of a 1-centimetre coin seen from {(Math.round(coin / 100) / 10).toFixed(1)} kilometres away (0.01 metres ÷ {Math.round(coin).toLocaleString('en-US')} metres is about 0.0000085, a very small angle measured in radians). This is our comparison, not a source’s.
        </p>
        <BendDiagram />
        <div style={{ ...note, color: 'inherit', fontSize: '0.875rem' }}>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>How to read this diagram.</strong></p>
          <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
            <li><strong>Each bar</strong> shows how far a ray of light is turned, in <em>arcseconds</em>. An arcsecond is 1/3,600 of a degree. A longer bar means a bigger turn.</li>
            <li><strong>The axis is logarithmic.</strong> Each dashed line is ten times the one before: 0.0001, 0.001, 0.01, 0.1, 1 and 10. That lets one picture hold a tiny bend and a large one. It also means that a bar twice as long is not twice the bend: it is many times more.</li>
            <li><strong>Teal</strong> is light grazing the Earth’s surface. <strong>Yellow</strong> and <strong>orange</strong> are light passing the Sun at 10 and at 2 Sun-radii from its centre. <strong>Pink</strong> is light grazing the Sun’s edge, 1 Sun-radius from its centre.</li>
            <li><strong>The blue mark</strong> on the pink bar is a published value: {PUBLISHED_SUN_BEND.kennefickArcseconds} (Physics Today) and {PUBLISHED_SUN_BEND.willArcseconds} (Will), too close to tell apart on this scale.</li>
          </ul>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>A worked moment.</strong> At the Sun’s edge the bend is {arcsec(sun.edgeArcseconds)} arcseconds. Twice as far from the centre: {arcsec(sun.edgeArcseconds)} ÷ 2 = {arcsec(sun.atTwoRadiiArcseconds)}. Ten times as far: {arcsec(sun.edgeArcseconds)} ÷ 10 = {arcsec(sun.atTenRadiiArcseconds)}.</p>
          <p style={{ margin: '0.75rem 0 0.25rem' }}><strong>What to look for.</strong></p>
          <LookForList
            items={[
              { look: 'The teal bar for the Earth, far to the left of the others.', means: `The Earth’s bend is ${arcsec(earth.surfaceArcseconds)} arcseconds, about ${(Math.round(earth.sunEdgeOverEarthSurface / 10) * 10).toLocaleString('en-US')} times smaller than the Sun’s.`, matters: 'a small mass (or a mass that is spread out) bends light by almost nothing, so lensing needs something as heavy as a star or a cluster.' },
              { look: 'The steps from the yellow bar to the orange bar to the pink bar.', means: `Each step moves the light closer to the Sun and doubles or quintuples the bend: ${arcsec(sun.atTenRadiiArcseconds)}, ${arcsec(sun.atTwoRadiiArcseconds)}, ${arcsec(sun.edgeArcseconds)}.`, matters: 'this is the rule your slider showed on the page: the closer the pass, the bigger the bend.' },
              { look: 'The blue mark on the pink bar.', means: 'The published values sit on the end of the calculated bar.', matters: 'the calculation agrees with the measured and published numbers, so we can trust it for the Earth, where nobody has measured it.' },
            ]}
          />
        </div>
        <p style={note}>
          <strong>Where the real picture comes from.</strong> <em>Measured:</em> the Sun’s and the Earth’s GM and radius, by NASA (Sun Fact Sheet, updated 9 May 2024; Earth Fact Sheet, updated 15 November 2024); the {PUBLISHED_SUN_BEND.kennefickArcseconds} and the {PUBLISHED_SUN_BEND.willArcseconds}, by their authors.{' '}
          <em>Calculated here:</em> every bar, from the rule. <em>Imagined:</em> nothing. We copy no picture from NASA.
        </p>
      </Section>

      <Section n={3} title="One exploding star, four pictures">
        <Label kind="measured" />
        <p style={paragraph}>
          In November 2014, scientists using Hubble spotted four separate images of one exploding star, a supernova, arranged around a galaxy cluster. ESA/Hubble says astronomers had, for the first time, spotted four images of a distant exploding
          star, in a formation known as an Einstein cross. The cluster’s gravity bent the star’s light along several different routes, and each route is a different length, so each picture shows the star at a different moment: ESA/Hubble says the
          light creating each image “takes a different path with a different length”.
        </p>
        <p style={paragraph}>
          The supernova was nicknamed Refsdal, after the Norwegian astronomer Sjur Refsdal, who in {f.refsdal.proposedYear} first proposed using time-delayed images of a lensed supernova to study how the universe expands. Astronomers used seven models of the
          cluster to calculate when and where the supernova would appear again, and on {f.refsdal.reappeared} Refsdal made its predicted reappearance.
        </p>
        <p style={paragraph}>
          <strong>An everyday comparison.</strong> It is like watching a firework through a bumpy window, where light from one burst reaches you by several routes of different lengths, so you see the same burst at slightly different times. (This is our
          comparison, not ESA/Hubble’s.)
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> Hubble (ESA/Hubble, 5 March and 16 December 2015). We give no figure for the time delays, because the pages we read give none. NASA’s own copy of this story did not open for us, so we cite ESA’s.
        </p>
      </Section>

      <Section n={4} title="A cluster as a telescope: Webb’s first deep field">
        <Label kind="measured" />
        <p style={paragraph}>
          Webb’s first deep field, released on {f.webbDeepField.released}, is a patch of sky about the size of a grain of sand held at arm’s length, with the galaxy cluster {f.webbDeepField.cluster} in the middle. NASA says the cluster’s combined mass “acts as a
          gravitational lens, magnifying more distant galaxies”, including some seen when the universe was less than a billion years old, and that the prominent arcs in the image are among its features. The cluster itself is shown as it appeared{' '}
          {f.webbDeepField.clusterLightYearsAgoBillions} billion years ago; the light of one lensed galaxy travelled for {f.webbDeepField.galaxyLightYearsBillions} billion years before Webb’s mirrors captured it.
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Measured:</em> NASA, from Webb’s data. We copy no image.
        </p>
      </Section>

      <Section n={5} title="Lensing by a single star or planet (microlensing)">
        <Label kind="measured" />
        <p style={paragraph}>
          A lens does not have to be a cluster. NASA’s Roman Space Telescope page says that when a star or planet lines up almost perfectly with a more distant star, its gravity bends the distant star’s light, so that the nearer object acts as “a natural
          magnifying glass”, creating a temporary spike in the brightness of the distant star’s light. The signal is short: lasting {f.microlensing.signalLasts}. NASA says microlensing has so far revealed only about {f.microlensing.shareOfKnownExoplanetsPercent} percent of known
          exoplanets, because the signals are so difficult to detect, and that Roman will monitor {f.microlensing.starsRomanWillMonitorMillions} million stars toward the centre of our galaxy.
        </p>
        <p style={paragraph}>
          <strong>An everyday comparison.</strong> It is like a lamp-post passing in front of a distant car’s headlight: for a moment the light seems to brighten, then it fades as they move out of line. (This is our comparison, not NASA’s.)
        </p>
        <p style={note}>
          <strong>Where this comes from.</strong> <em>Stated:</em> NASA (Roman, “Exoplanets”, updated 23 August 2026). The “about 2 percent” has no date on NASA’s page, so we print none. We found no NASA page for how a planet around the nearer star shows up in the signal, so we do not say.
        </p>
      </Section>

      <Section n={6} title="A timeline">
        <Label kind="measured" />
        <Timeline />
        <p style={note}>Only dates that appear on a page that was read are used.</p>
      </Section>

      <Section n={7} title="How sure are we?">
        <Label kind="summary" />
        <table style={{ borderCollapse: 'collapse', fontSize: '0.8125rem', width: '100%' }}>
          <thead>
            <tr>
              <th style={cell}>Finding</th>
              <th style={cell}>How it is known</th>
              <th style={cell}>How sure</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={cell}>Gravity bends light by twice the ordinary amount at the Sun</td>
              <td style={cell}>The 1919 eclipse; radio telescopes (the tutor’s numbers)</td>
              <td style={cell}><strong>Measured</strong>, to a few parts in ten thousand for radio waves (the tutor says so)</td>
            </tr>
            <tr>
              <td style={cell}>The bend falls in proportion to the distance</td>
              <td style={cell}>The page’s slider; the theory; the calculation here</td>
              <td style={cell}><strong>Settled in the theory</strong>; the calculation agrees with published values</td>
            </tr>
            <tr>
              <td style={cell}>The Earth’s bend is about {arcsec(earth.surfaceArcseconds)} arcseconds</td>
              <td style={cell}>Calculated here from NASA’s GM and radius</td>
              <td style={cell}><strong>A calculation, not a measurement</strong></td>
            </tr>
            <tr>
              <td style={cell}>Four images of one supernova, then its return</td>
              <td style={cell}>Hubble, 2014 and 2015</td>
              <td style={cell}><strong>Observed</strong>; the return was predicted from seven models of the cluster</td>
            </tr>
            <tr>
              <td style={cell}>SMACS 0723 magnifies galaxies behind it</td>
              <td style={cell}>Webb, 2022</td>
              <td style={cell}><strong>Observed</strong></td>
            </tr>
            <tr>
              <td style={cell}>Microlensing finds planets</td>
              <td style={cell}>NASA’s Roman page</td>
              <td style={cell}><strong>Observed</strong>; about {f.microlensing.shareOfKnownExoplanetsPercent} percent of known planets so far</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section n={8} title="Where the sources differ, and what this guide does not tell you">
        <Label kind="debated" />
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The Sun’s bend.</strong> {PUBLISHED_SUN_BEND.kennefickArcseconds} arcseconds (Physics Today), {PUBLISHED_SUN_BEND.willArcseconds} (Will) and {arcsec(sun.edgeArcseconds)} (calculated here from NASA’s sheet). They agree to well under a tenth of a percent. The ordinary-gravity value is half of each.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The Sun’s radius.</strong> NASA’s sheet gives 695,700 km; NASA’s “Sun: Facts” page rounds it to “700,000 kilometers”. We use the sheet’s figure.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>The Earth’s radius.</strong> 6,371 km (mean) and 6,378.137 km (equatorial) are both on NASA’s sheet. We use 6,371 and say so.
          </li>
          <li style={{ marginBottom: '0.5rem' }}>
            <strong>Refsdal’s return.</strong> ESA/Hubble’s March 2015 release says the supernova was expected to reappear “in the next one to five years”; its December 2015 release gives the actual date, 11 December.
          </li>
          <li>
            <strong>Not covered:</strong> the strongest bending, near black holes (Cosmic Horizons covers the shadow of a black hole); using lensing to map dark matter (the ESA/Hubble page linked above says so); time-delay measurements of how fast the universe expands;
            the full theory behind the rule in section 2; the first gravitational lens ever found (no page we read states it).
          </li>
        </ul>
      </Section>

      <div style={{ ...note, marginTop: '1.5rem', fontSize: '0.875rem', color: 'inherit' }}>
        <p style={{ margin: '0 0 0.25rem' }}>
          <strong>Going further.</strong> Six pages, all opening in a new tab. (The pages listed above, after the tutor, are not repeated.)
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
          {LINKS.map((link) => (
            <li key={link.href}>
              <ExternalLink href={link.href}>{link.label}</ExternalLink>: {link.what}
            </li>
          ))}
        </ul>
      </div>

      <p style={{ ...note, marginTop: '1.5rem' }}>
        <strong>Source note.</strong> Read on 13 December 2026, each through a summarising fetch tool and then re-checked against the live page: NASA’s Sun Fact Sheet (updated 9 May 2024) and Earth Fact Sheet (15 November 2024), NASA’s “Sun: Facts”, Royal Museums
        Greenwich’s “The 1919 solar eclipse”, ESA/Hubble’s “An explosive quartet” (5 March 2015) and “Caught in the act” (16 December 2015), NASA’s Webb deep-field release (12 July 2022) and NASA’s Roman “Exoplanets” page. No page states how its images may be reused,
        so we show none. Where we could find no page we could read: the rule 4GM ÷ (c² × distance) (calculated here and checked); the first gravitational lens ever found (left out); NASA’s own copy of the Refsdal story (we cite ESA’s); a dated count of
        microlensing planets (we give NASA’s undated “about 2 percent”). As of December 2026.
      </p>
    </div>
  )
}
