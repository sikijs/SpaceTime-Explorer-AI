import type { ReactNode } from 'react'
import { planckDetectorCelsius, planckDetectorTimesColder, planckFluctuationMicroK, PLANCK_HFI, PLANCK_LFI, SZ_TRANSITION_GHZ } from '../physics/techniqueToolbox'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { MUTED_COLOR, SvgLines, svgStyle, TEXT_COLOR } from './ChandraChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 10 ("The Toolbox"), build step 6: Drawings 19 to 24, for the oldest-light, X-ray, combining-evidence and craft families, with their captions.
// All wording is Claude's DRAFT of 2026-12-24, for the owner's approval (CLAUDE.md §28.1). Our own drawings, not to scale and not measurements; each caption says so.
// Every number comes from `techniqueToolbox.ts` (Chapter 3's figures for Planck, and the pages' own). White is kept for a learner's guess in other chapters, so none is used here.

const W = 920
const STAR = '#fbbf24'
const SOURCE = '#22d3ee'
const LIGHT = '#fde68a'
const IMAGE = '#f472b6'
const OBSERVER = '#a3e635'
const PLANET = '#fb923c'
const DARK = '#60a5fa'
const BG = '#0b1020'

function Frame({ height, label, children }: { height: number; label: string; children: ReactNode }) {
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" style={svgStyle} role="img" aria-label={label}>
      <rect x={0} y={0} width={W} height={height} fill={BG} />
      {children}
    </svg>
  )
}

// ---- Drawing 19: Planck's two detectors ----

export function DrawingPlanckDetectors() {
  const x0 = 80
  const x1 = 860
  const lo = Math.log10(20)
  const hi = Math.log10(1100)
  const xOf = (ghz: number) => x0 + ((Math.log10(ghz) - lo) / (hi - lo)) * (x1 - x0)
  return (
    <Frame height={420} label="Drawing 19: two panels about Planck's detectors, one for tuned radio receivers and one for cooled bolometers, and below them a log axis of frequency in gigahertz showing the range of each, with the 217 gigahertz band marked.">
      <SvgLines x={20} y={26} lines={['Drawing 19. Planck’s two kinds of detector (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['The oldest light is microwaves. Planck used two kinds of detector, one for each stretch of frequency.']} fill={MUTED_COLOR} size={10} />

      {/* LFI: a horn and a receiver */}
      <SvgLines x={230} y={84} lines={[`LOW FREQUENCIES: ${PLANCK_LFI.receivers} tuned radio receivers`]} fill={SOURCE} size={11} bold anchor="middle" />
      <polygon points="120,150 190,120 190,200 120,170" fill={SOURCE} fillOpacity={0.15} stroke={SOURCE} strokeWidth={2} />
      <rect x={190} y={134} width={90} height={52} fill={SOURCE} fillOpacity={0.25} stroke={SOURCE} strokeWidth={2} />
      <polyline points="60,126 90,160 60,194" fill="none" stroke={LIGHT} strokeWidth={1.5} />
      <polyline points="40,130 70,160 40,190" fill="none" stroke={LIGHT} strokeWidth={1.5} />
      <SvgLines x={155} y={110} lines={['a horn gathers the wave']} fill={MUTED_COLOR} size={9.5} anchor="middle" />
      <SvgLines x={235} y={214} lines={['a receiver tuned to', 'the wave’s frequency']} fill={MUTED_COLOR} size={9.5} anchor="middle" />
      <SvgLines x={230} y={256} lines={[`${PLANCK_LFI.fromGHz} to ${PLANCK_LFI.toGHz} GHz`]} fill={SOURCE} size={11} bold anchor="middle" />

      {/* HFI: a bolometer */}
      <SvgLines x={690} y={84} lines={[`HIGH FREQUENCIES: ${PLANCK_HFI.bolometers} bolometers`]} fill={IMAGE} size={11} bold anchor="middle" />
      <rect x={640} y={130} width={100} height={60} fill={IMAGE} fillOpacity={0.18} stroke={IMAGE} strokeWidth={2} />
      <SvgLines x={690} y={164} lines={['a tiny absorber']} fill={IMAGE} size={10} bold anchor="middle" />
      <line x1={690} y1={190} x2={690} y2={214} stroke={MUTED_COLOR} strokeWidth={2} />
      <rect x={672} y={214} width={36} height={14} fill="none" stroke={MUTED_COLOR} strokeWidth={2} />
      <SvgLines x={718} y={226} lines={['a thermometer']} fill={MUTED_COLOR} size={9.5} />
      <polyline points="600,126 630,160 600,194" fill="none" stroke={LIGHT} strokeWidth={1.5} />
      <polyline points="580,130 610,160 580,190" fill="none" stroke={LIGHT} strokeWidth={1.5} />
      <SvgLines x={690} y={112} lines={['the wave warms it a tiny amount']} fill={MUTED_COLOR} size={9.5} anchor="middle" />
      <SvgLines x={690} y={256} lines={[`${PLANCK_HFI.fromGHz} GHz to 1 THz, cooled to about ${planckDetectorCelsius().toFixed(2)} °C`]} fill={IMAGE} size={11} bold anchor="middle" />

      {/* frequency axis */}
      <line x1={x0} y1={350} x2={x1} y2={350} stroke={MUTED_COLOR} />
      {[30, 100, 300, 1000].map((g) => (
        <g key={g}>
          <line x1={xOf(g)} y1={346} x2={xOf(g)} y2={354} stroke={MUTED_COLOR} />
          <SvgLines x={xOf(g)} y={370} lines={[g === 1000 ? '1,000' : String(g)]} fill={MUTED_COLOR} size={9.5} anchor="middle" />
        </g>
      ))}
      <rect x={xOf(PLANCK_LFI.fromGHz)} y={316} width={xOf(PLANCK_LFI.toGHz) - xOf(PLANCK_LFI.fromGHz)} height={22} fill={SOURCE} fillOpacity={0.4} stroke={SOURCE} />
      <rect x={xOf(PLANCK_HFI.fromGHz)} y={316} width={xOf(PLANCK_HFI.toGHz) - xOf(PLANCK_HFI.fromGHz)} height={22} fill={IMAGE} fillOpacity={0.4} stroke={IMAGE} />
      <line x1={xOf(SZ_TRANSITION_GHZ)} y1={302} x2={xOf(SZ_TRANSITION_GHZ)} y2={340} stroke={STAR} strokeWidth={2} />
      <SvgLines x={xOf(SZ_TRANSITION_GHZ)} y={296} lines={[`${SZ_TRANSITION_GHZ} GHz`]} fill={STAR} size={10} bold anchor="middle" />
      <SvgLines x={(x0 + x1) / 2} y={396} lines={['frequency in gigahertz (GHz: billions of waves a second), on a scale where equal distances mean equal multiples  →']} fill={MUTED_COLOR} size={10} anchor="middle" />
    </Frame>
  )
}

export function drawingPlanckDetectorsCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the blue horn and receiver, and the pink absorber and thermometer.',
      means: 'the low-frequency instrument works like a radio: a receiver tuned to a frequency picks up the wave. The high-frequency one measures how much a wave warms a tiny absorber, as a thermometer would. ESA calls the first “an array of 22 tuned radio receivers” and the second “an array of 52 bolometric detectors”.',
      matters: 'the two kinds of detector are each good at a different range of frequencies, so together they cover a wide range of the microwave sky.',
    },
    {
      look: 'the two coloured bars on the axis at the bottom.',
      means: `the blue bar is the low instrument (${PLANCK_LFI.fromGHz} to ${PLANCK_LFI.toGHz} GHz), and the pink bar is the high one (${PLANCK_HFI.fromGHz} GHz to 1 THz, a THz being a thousand GHz). The yellow mark is ${SZ_TRANSITION_GHZ} GHz, which the card on clusters uses.`,
      matters: 'a sky seen at many frequencies can be told apart, which is what lets the foreground glows be taken away from the oldest light.',
    },
    {
      look: 'the temperature printed under the pink panel.',
      means: `ESA says that the detectors were cooled to about one-tenth of a degree above absolute zero. That is 0.1 − 273.15 = ${planckDetectorCelsius().toFixed(2)} °C, about ${Math.round(planckDetectorTimesColder())} times colder than the 2.725 K sky itself (Chapter 3’s sum).`,
      matters: `the signal is tiny: ESA says the sky varies by millionths of a degree, and one part in 100,000 of 2.725 K is about ${planckFluctuationMicroK().toFixed(0)} millionths of a degree. A detector that is warm would swamp it.`,
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 19"
      intro="The two kinds of detector that Planck carried, and the range of frequency of each. A frequency is how many waves pass each second, and a gigahertz (GHz) is a billion a second. It is a sketch of the idea, not a design drawing, and it carries no guess."
      bullets={[
        <>
          <strong>The blue shapes</strong> are the low-frequency instrument, with a horn and a receiver. <strong>The pink shapes</strong> are the high-frequency one, with an absorber and a thermometer. <strong>The yellow wavy lines</strong> are microwaves arriving. <strong>The axis</strong> shows frequency, on a scale where equal distances mean equal multiples.
        </>,
      ]}
      worked={
        <>
          A car radio picks one station by tuning to its frequency, which is how the first kind works. A thermometer left in the sun warms up, which is the idea behind the second kind: the warming is tiny, so the thermometer has to be very cold and very sensitive.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the shapes, which are not a design of the real detectors. <em>Stated by the agencies:</em> the numbers of detectors, their frequencies and the cooling (ESA, “Planck: instruments”). <em>Calculated here:</em> the temperature in degrees Celsius, the factor of 27 and the 27 millionths, from Chapter 3’s sums. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 20: component separation ----

export function DrawingComponents() {
  const box = (x: number, y: number, w: number, h: number, title: string, colour: string, children: ReactNode) => (
    <g>
      <SvgLines x={x + w / 2} y={y - 8} lines={[title]} fill={colour} size={10.5} bold anchor="middle" />
      <rect x={x} y={y} width={w} height={h} rx={14} fill={colour} fillOpacity={0.08} stroke={colour} strokeWidth={2} />
      {children}
    </g>
  )
  const specks = [[30, 20], [70, 45], [110, 25], [150, 50], [190, 28], [50, 70], [100, 80], [160, 85], [200, 70], [20, 52]]
  return (
    <Frame height={400} label="Drawing 20: three small maps of the sky joined by a plus sign and an arrow. The first shows a bright band of dust, the second a scatter of radio sources, and the third faint speckles of the oldest light. Together they make the map the telescope sees. An arrow leads to a last map with only the speckles.">
      <SvgLines x={20} y={26} lines={['Drawing 20. Component separation (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['The sky’s microwaves are a mixture. Software takes the mixture apart to leave the oldest light.']} fill={MUTED_COLOR} size={10} />
      {box(30, 100, 220, 100, 'GLOW OF DUST', IMAGE, <rect x={30} y={134} width={220} height={32} fill={IMAGE} fillOpacity={0.45} />)}
      <SvgLines x={268} y={156} lines={['+']} fill={TEXT_COLOR} size={22} bold anchor="middle" />
      {box(290, 100, 220, 100, 'RADIO SOURCES AND GAS', PLANET, <>{[[40, 30], [140, 70], [180, 40], [90, 80], [60, 60]].map((d, i) => <circle key={i} cx={290 + d[0]} cy={100 + d[1]} r={5} fill={PLANET} fillOpacity={0.8} />)}</>)}
      <SvgLines x={528} y={156} lines={['+']} fill={TEXT_COLOR} size={22} bold anchor="middle" />
      {box(550, 100, 220, 100, 'THE OLDEST LIGHT', SOURCE, <>{specks.map((d, i) => <circle key={i} cx={550 + d[0]} cy={100 + d[1]} r={3} fill={SOURCE} fillOpacity={0.55} />)}</>)}
      <line x1={400} y1={216} x2={400} y2={262} stroke={LIGHT} strokeWidth={2} />
      <polygon points="400,274 392,258 408,258" fill={LIGHT} />
      <SvgLines x={420} y={248} lines={['what Planck measures is all three added together, at nine frequencies']} fill={LIGHT} size={10} />
      {box(290, 296, 220, 70, 'AFTER SEPARATING', SOURCE, <>{specks.map((d, i) => <circle key={i} cx={290 + d[0]} cy={296 + d[1] * 0.7} r={3} fill={SOURCE} fillOpacity={0.55} />)}</>)}
      <SvgLines x={530} y={334} lines={['each glow has its own mix of frequencies,', 'so with many frequencies the glows can be told apart']} fill={MUTED_COLOR} size={10} />
    </Frame>
  )
}

export function drawingComponentsCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the three small maps on top, and the plus signs.',
      means: 'the microwave sky is not only the oldest light. The glow of dust in our own galaxy, and radio sources and gas, add their own microwaves. What a telescope receives is the sum of them.',
      matters: 'the oldest light is the faintest of the three, so unless the others are removed, they hide it.',
    },
    {
      look: 'the arrow, and the small map beneath it.',
      means: 'software compares the sky at many frequencies. ESA’s archive names four methods that do it, called Commander, NILC, SEVEM and SMICA, which work in different ways: for example, SMICA “produces CMB maps by linearly combining Planck input channels with multipole-dependent weights”.',
      matters: 'the cleaned map is what the cosmology of the oldest light is read from.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 20"
      intro="How the microwave sky is separated into its parts. It is a sketch of the idea: the maps are not real, and it carries no guess. “CMB” is the cosmic microwave background, the oldest light (Chapter 3)."
      bullets={[
        <>
          <strong>The pink band</strong> is the glow of dust. <strong>The orange dots</strong> are radio sources and gas. <strong>The blue specks</strong> are the faint pattern of the oldest light. <strong>The last map</strong> is what is left when the first two are taken out.
        </>,
      ]}
      worked={
        <>
          Think of a recording of a concert with a steady hum in it. If you know exactly what the hum sounds like, you can take it out and keep the music. Planck knows how the dust and the other glows change from one frequency to the next, and the oldest light changes differently, so measuring at nine frequencies is what makes it possible to take the others out. This is this page’s plain explanation of the idea, which the pages name but do not put in these words.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch, including the maps. <em>Stated by the agencies:</em> the names of the four methods and what two of them do (ESA, Planck Legacy Archive, “CMB maps”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 21: the Sunyaev-Zeldovich effect ----

export function DrawingSz() {
  const gx0 = 450
  const gx1 = 880
  const lo = Math.log10(30)
  const hi = Math.log10(900)
  const xOf = (ghz: number) => gx0 + ((Math.log10(ghz) - lo) / (hi - lo)) * (gx1 - gx0)
  const yMid = 240
  const pts: string[] = []
  for (let i = 0; i <= 160; i++) {
    const g = Math.pow(10, lo + (i / 160) * (hi - lo))
    const t = (Math.log10(g) - Math.log10(SZ_TRANSITION_GHZ)) / 0.45
    pts.push(`${xOf(g).toFixed(1)},${(yMid - 70 * Math.tanh(t * 1.6)).toFixed(1)}`)
  }
  return (
    <Frame height={400} label="Drawing 21: on the left, light from the oldest glow passing through a cloud of hot gas on its way to a telescope. On the right, a graph of how much brighter or fainter the glow looks at each frequency: below the middle line at low frequencies, crossing at 217 gigahertz and above the line at high frequencies.">
      <SvgLines x={20} y={26} lines={['Drawing 21. The Sunyaev-Zeldovich effect (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Hot gas in a cluster of galaxies slightly changes the oldest light that passes through it.']} fill={MUTED_COLOR} size={10} />
      <circle cx={170} cy={160} r={50} fill={PLANET} fillOpacity={0.2} stroke={PLANET} strokeWidth={2} strokeDasharray="5 4" />
      <SvgLines x={170} y={164} lines={['HOT GAS']} fill={PLANET} size={10.5} bold anchor="middle" />
      <SvgLines x={170} y={236} lines={['of a cluster of galaxies']} fill={PLANET} size={9.5} anchor="middle" />
      <line x1={30} y1={160} x2={116} y2={160} stroke={SOURCE} strokeWidth={2} />
      <line x1={224} y1={160} x2={366} y2={160} stroke={SOURCE} strokeWidth={2} strokeDasharray="4 3" />
      <SvgLines x={72} y={140} lines={['the oldest light,', 'coming in']} fill={SOURCE} size={9.5} anchor="middle" />
      <circle cx={380} cy={160} r={10} fill={OBSERVER} fillOpacity={0.6} stroke={OBSERVER} />
      <SvgLines x={380} y={192} lines={['PLANCK']} fill={OBSERVER} size={10} bold anchor="middle" />
      <SvgLines x={190} y={300} lines={['the light that comes out has been changed a little,', 'in a way that depends on its frequency']} fill={MUTED_COLOR} size={10} anchor="middle" />

      <line x1={gx0} y1={yMid} x2={gx1} y2={yMid} stroke={MUTED_COLOR} />
      <polyline points={pts.join(' ')} fill="none" stroke={SOURCE} strokeWidth={2.5} />
      <SvgLines x={gx0} y={100} lines={['how much the oldest light looks changed, by frequency']} fill={SOURCE} size={10.5} bold />
      <SvgLines x={gx0} y={yMid + 104} lines={['fainter at low frequencies']} fill={IMAGE} size={10} bold />
      <SvgLines x={gx0} y={yMid - 90} lines={['brighter at high frequencies']} fill={LIGHT} size={10} bold />
      <line x1={xOf(SZ_TRANSITION_GHZ)} y1={130} x2={xOf(SZ_TRANSITION_GHZ)} y2={330} stroke={STAR} strokeWidth={2} strokeDasharray="4 3" />
      <SvgLines x={xOf(SZ_TRANSITION_GHZ) + 6} y={346} lines={[`${SZ_TRANSITION_GHZ} GHz: no change`]} fill={STAR} size={10} bold />
      <SvgLines x={(gx0 + gx1) / 2} y={380} lines={['frequency (GHz), on a scale where equal distances mean equal multiples  →']} fill={MUTED_COLOR} size={10} anchor="middle" />
    </Frame>
  )
}

export function drawingSzCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the dashed orange circle, and the light going in and coming out.',
      means: 'a cluster of galaxies is full of very hot gas (Chandra’s Bullet Cluster page shows the hot gas of two clusters in X-rays). When the oldest light crosses it, ESA says that the interaction with the electrons in the gas “imprints a distinctive signature on the CMB signal at various frequencies”.',
      matters: 'the change is there only where a cluster lies in front of the glow, so it points out clusters.',
    },
    {
      look: 'the blue curve, and where it crosses the middle line.',
      means: `ESA says that “the CMB appears fainter at low frequencies and brighter at high frequencies, with the transition value corresponding to ${SZ_TRANSITION_GHZ} GHz”. The curve is a sketch of that rule, so the exact shape is only an illustration.`,
      matters: `because the change has this particular pattern across frequency, and dust and other glows do not, Planck’s nine channels can pick out a cluster from other things. ESA says that the effect can detect galaxy clusters “even at high redshift”.`,
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 21"
      intro="How hot gas in a cluster of galaxies leaves a mark on the oldest light, and how that mark depends on frequency. The Sunyaev-Zeldovich effect is the name for this mark. It is a sketch: the curve only shows the pattern, and it carries no guess."
      bullets={[
        <>
          <strong>The orange circle</strong> is the hot gas of a cluster. <strong>The blue line</strong> on the left is the oldest light. <strong>The green dot</strong> is Planck. <strong>The blue curve</strong> on the right is the change the gas makes at each frequency, and <strong>the yellow line</strong> is where it is zero.
        </>,
      ]}
      worked={
        <>
          Look through the warm air above a hot road: the scene behind it shimmers, and so you know the warm air is there without seeing it. In the same way a cluster’s hot gas shows up by what it does to the light behind it.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the shape of the curve and the drawing. <em>Stated by the agencies:</em> the 217 GHz crossing, the fainter and brighter rule, the “distinctive signature” and the claim about high redshift (ESA, “Hunting galaxy clusters with Planck: the SZ effect”). The page’s count of detections is not used. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 22: nested X-ray mirrors ----

export function DrawingNestedMirrors() {
  const axis = 190
  const pairs = [34, 56, 80, 106]
  const focus = { x: 780, y: axis }
  return (
    <Frame height={380} label="Drawing 22: a side view of four nested pairs of mirrors, one inside the other, with X-rays arriving from the left and skimming off the mirrors at a very shallow angle, then meeting at one point on the right.">
      <SvgLines x={20} y={26} lines={['Drawing 22. Nested X-ray mirrors (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['X-rays are reflected only if they just graze a mirror, so the mirrors are long and nearly flat, and nested like barrels.']} fill={MUTED_COLOR} size={10} />
      <line x1={60} y1={axis} x2={focus.x + 40} y2={axis} stroke={MUTED_COLOR} strokeOpacity={0.4} strokeDasharray="3 4" />
      {pairs.map((h, i) => (
        <g key={i}>
          {([1, -1] as const).map((side) => (
            <g key={side}>
              <line x1={300} y1={axis - side * h} x2={460} y2={axis - side * (h - 5)} stroke={STAR} strokeWidth={4} />
              <line x1={60} y1={axis - side * h} x2={300} y2={axis - side * h} stroke={LIGHT} strokeWidth={1.2} strokeOpacity={0.7} />
              <line x1={460} y1={axis - side * (h - 5)} x2={focus.x} y2={focus.y} stroke={LIGHT} strokeWidth={1.2} strokeOpacity={0.7} />
            </g>
          ))}
        </g>
      ))}
      <circle cx={focus.x} cy={focus.y} r={6} fill={OBSERVER} />
      <SvgLines x={focus.x} y={focus.y + 36} lines={['WHERE THE X-RAYS MEET', '(the detectors go here)']} fill={OBSERVER} size={10} bold anchor="middle" />
      <SvgLines x={380} y={axis - 130} lines={['THE MIRRORS: four pairs, one inside the next']} fill={STAR} size={10.5} bold anchor="middle" />
      <SvgLines x={150} y={axis + 130} lines={['X-RAYS ARRIVING,', 'side by side']} fill={LIGHT} size={10} bold anchor="middle" />
      <SvgLines x={20} y={360} lines={['The angle at which the rays meet the mirrors is drawn far larger than the real one, which is very small.']} fill={MUTED_COLOR} size={10} />
    </Frame>
  )
}

export function drawingNestedMirrorsCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the thick yellow strokes, and how the rays touch them.',
      means: 'each ray strikes a mirror at a very shallow angle and glances off it. Chandra’s page puts it this way: “just as bullets ricochet when they hit a wall at a grazing angle, so too will X-rays ricochet off mirrors”.',
      matters: 'this is why an X-ray mirror is a long, nearly flat tube and not a bowl.',
    },
    {
      look: 'the four layers, one inside the other.',
      means: 'Chandra’s page says that its telescope “consists of four pairs of mirrors”. NASA’s Imagine page says that X-ray telescopes use cylindrical mirrors and nest them one inside the other, “like an onion”.',
      matters: 'a single tube catches only the X-rays that hit a thin ring. Nesting many tubes catches many rings at once, and sends them all to the same point.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 22"
      intro="A side view of how Chandra’s mirrors catch and focus X-rays. It is a sketch of the idea, not a design drawing: the angles are much exaggerated and it carries no guess."
      bullets={[
        <>
          <strong>The thick yellow strokes</strong> are mirrors, in pairs above and below the axis. <strong>The thin yellow lines</strong> are X-rays. <strong>The green dot</strong> is where the X-rays meet.
        </>,
      ]}
      worked={
        <>
          Skim a flat stone low across a pond: if it comes in at a shallow angle it bounces, and if it comes in steeply it sinks. X-rays do the same on a mirror. The mirrors are therefore long, nearly flat strips set at a very shallow angle, and rolled into tubes.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch and its angles. <em>Stated by the agencies:</em> the four pairs and the ricochet (Chandra, “Telescope system”), and the nesting and the phrase “grazing incidence” (NASA, “Imagine the Universe: X-ray telescopes”). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 23: the Bullet Cluster ----

export function DrawingBullet() {
  const row = (y: number, title: string, after: boolean) => (
    <g>
      <SvgLines x={20} y={y - 72} lines={[title]} fill={TEXT_COLOR} size={11} bold />
      {/* left and right cluster */}
      {[0, 1].map((k) => {
        const cx = after ? (k === 0 ? 230 : 690) : k === 0 ? 360 : 560
        return (
          <g key={k}>
            <circle cx={cx} cy={y} r={58} fill={DARK} fillOpacity={0.16} stroke={DARK} strokeWidth={2} strokeDasharray="5 4" />
            {[[-20, -14], [14, 18], [-4, 22], [26, -10], [-26, 12]].map((d, i) => (
              <circle key={i} cx={cx + d[0]} cy={y + d[1]} r={4} fill={STAR} />
            ))}
          </g>
        )
      })}
      {after ? (
        <ellipse cx={460} cy={y} rx={78} ry={42} fill={IMAGE} fillOpacity={0.35} stroke={IMAGE} strokeWidth={2} />
      ) : (
        [0, 1].map((k) => <circle key={k} cx={k === 0 ? 360 : 560} cy={y} r={44} fill={IMAGE} fillOpacity={0.3} stroke={IMAGE} strokeWidth={2} />)
      )}
    </g>
  )
  return (
    <Frame height={470} label="Drawing 23: two rows. In the top row, two clusters each with a blue halo of dark matter, yellow galaxies and a pink cloud of hot gas, about to pass through each other. In the bottom row, the galaxies and blue halos have moved on to the left and right, while the pink gas lags behind in the middle.">
      <SvgLines x={20} y={26} lines={['Drawing 23. A collision of two clusters: the Bullet Cluster (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Two clusters pass through each other. The gas is slowed down; the galaxies and the dark matter are not.']} fill={MUTED_COLOR} size={10} />
      {row(160, 'BEFORE: each cluster has all three', false)}
      {row(350, 'AFTER: they have passed through', true)}
      <g transform="translate(640,92)">
        <circle cx={8} cy={8} r={6} fill={IMAGE} fillOpacity={0.5} stroke={IMAGE} />
        <SvgLines x={22} y={12} lines={['hot gas (seen by Chandra, in X-rays)']} fill={IMAGE} size={9.5} />
        <circle cx={8} cy={30} r={6} fill={STAR} />
        <SvgLines x={22} y={34} lines={['galaxies (seen by Webb, in infrared)']} fill={STAR} size={9.5} />
        <circle cx={8} cy={52} r={6} fill={DARK} fillOpacity={0.3} stroke={DARK} strokeDasharray="3 2" />
        <SvgLines x={22} y={56} lines={['dark matter (mapped with Webb’s imaging)']} fill={DARK} size={9.5} />
      </g>
      <SvgLines x={460} y={430} lines={['the gas is left in the middle']} fill={IMAGE} size={10.5} bold anchor="middle" />
    </Frame>
  )
}

export function drawingBulletCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the pink clouds in the top row and the pink cloud in the bottom row.',
      means: 'NASA’s Chandra page says that “the hot gas in each cluster was slowed by a drag force — similar to air resistance — during the collision”. So in the bottom row the gas is left behind, near the middle.',
      matters: 'gas is the main kind of ordinary matter in a cluster, so where the gas sits shows where most of the ordinary matter is.',
    },
    {
      look: 'the blue dashed halos and the yellow galaxies in the bottom row.',
      means: 'the page says that the galaxies and the dark matter “were observed to pass straight through each other”. The dark matter is mapped by how it warps the light of galaxies behind it (gravitational lensing), and Webb’s mass map shows it still lines up with the galaxies.',
      matters: 'the mass map follows the galaxies and not the gas. NASA’s page says that dark matter accounts for most of the total mass in the colliding clusters, and that most of the ordinary matter is the hot gas.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 23"
      intro="A sketch of what two colliding clusters of galaxies look like before and after, with the three layers that two telescopes separate. It is a sketch of the idea: the real image is on NASA’s page, this one is not to scale, and it carries no guess."
      bullets={[
        <>
          <strong>The pink clouds</strong> are hot gas. <strong>The yellow dots</strong> are galaxies. <strong>The blue dashed circles</strong> are dark matter. <strong>The top row</strong> is before the clusters pass through each other, and <strong>the bottom row</strong> is after.
        </>,
      ]}
      worked={
        <>
          Drive two vans, each carrying a cloud of feathers and a load of marbles, through each other. The marbles pass straight through, as they hardly touch anything. The feathers are slowed by the air and by each other, and are left behind in the middle. The galaxies and the dark matter are the marbles, and the gas is the feathers.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch. <em>Stated by the agencies:</em> the layers and who made them (Chandra, “New Image from NASA’s Webb and Chandra ‘Pierces’ Bullet Cluster”, 30 June 2025: Chandra for the X-ray gas and Webb for the infrared and the dark-matter map), the drag force and the passing through. <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}

// ---- Drawing 24: a deformable mirror ----

export function DrawingDeformable() {
  const wavy = (x0: number, x1: number, y: number, amp: number) => {
    const pts: string[] = []
    for (let i = 0; i <= 120; i++) {
      const t = i / 120
      pts.push(`${(x0 + t * (x1 - x0)).toFixed(1)},${(y + amp * (Math.sin(t * 9) + 0.5 * Math.sin(t * 17 + 1))).toFixed(1)}`)
    }
    return pts.join(' ')
  }
  const dots = Array.from({ length: 9 }).map((_, i) => 320 + i * 40)
  return (
    <Frame height={380} label="Drawing 24: on the left, a wobbly line of light arriving at a mirror. In the middle, the mirror with small pushers under it shaped to cancel the wobble. On the right, the line of light leaving flat.">
      <SvgLines x={20} y={26} lines={['Drawing 24. A deformable mirror (our own sketch, not to scale)']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={44} lines={['Tiny pushers bend a mirror by tiny amounts, to cancel small errors in the light.']} fill={MUTED_COLOR} size={10} />
      <SvgLines x={150} y={92} lines={['LIGHT WITH SMALL ERRORS']} fill={IMAGE} size={10.5} bold anchor="middle" />
      <polyline points={wavy(40, 260, 150, 12)} fill="none" stroke={IMAGE} strokeWidth={2.5} />
      <SvgLines x={150} y={200} lines={['the wave is uneven']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <path d={`M 320 250 Q 360 ${250 - 12} 400 250 T 480 250 T 560 250 T 640 250`} fill="none" stroke={STAR} strokeWidth={5} />
      {dots.map((x, i) => (
        <g key={i}>
          <line x1={x} y1={252} x2={x} y2={290} stroke={MUTED_COLOR} strokeWidth={2} />
          <rect x={x - 6} y={290} width={12} height={12} fill={OBSERVER} fillOpacity={0.5} stroke={OBSERVER} />
        </g>
      ))}
      <SvgLines x={480} y={330} lines={['THE MIRROR, with a pusher under each spot (an “actuator”)']} fill={STAR} size={10.5} bold anchor="middle" />
      <line x1={270} y1={150} x2={330} y2={215} stroke={LIGHT} strokeWidth={1.5} />
      <line x1={620} y1={215} x2={670} y2={150} stroke={LIGHT} strokeWidth={1.5} />
      <SvgLines x={790} y={92} lines={['LIGHT, CORRECTED']} fill={SOURCE} size={10.5} bold anchor="middle" />
      <line x1={670} y1={150} x2={900} y2={150} stroke={SOURCE} strokeWidth={2.5} />
      <SvgLines x={790} y={200} lines={['the wave is flat']} fill={MUTED_COLOR} size={10} anchor="middle" />
    </Frame>
  )
}

export function drawingDeformableCaption(): ReactNode {
  const lookFor: LookFor[] = [
    {
      look: 'the pink wobbly line on the left and the blue flat line on the right.',
      means: 'a perfect telescope gives a flat wave of light. Tiny flaws in the mirrors and the optics make it slightly uneven, and an uneven wave gives a blurred, speckled picture.',
      matters: 'for a coronagraph the leftover glow must be tiny, so even small errors would spoil the picture. NASA says that the deformable mirrors in Roman’s coronagraph “help counteract small imperfections that reduce image quality”.',
    },
    {
      look: 'the green pushers under the yellow mirror.',
      means: 'a deformable mirror is a thin mirror with many small pushers (actuators) beneath it. NASA says that Roman’s coronagraph has two such mirrors with thousands of actuators. The pushers bend the mirror by very small amounts, to the shape that cancels the unevenness.',
      matters: 'the mirror can be reshaped as often as needed, so it can correct errors that change.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing 24"
      intro="How a mirror that can change shape cleans up light. It is a sketch of the idea: the bends are drawn much larger than they are, and it carries no guess."
      bullets={[
        <>
          <strong>The pink line</strong> is a wave of light with small errors, <strong>the yellow curve</strong> is the mirror, <strong>the green blocks</strong> are the pushers and <strong>the blue line</strong> is the corrected wave.
        </>,
      ]}
      worked={
        <>
          A funhouse mirror bends your reflection out of shape. Now imagine bending a mirror on purpose in exactly the opposite way to a flaw, so that the flaw is cancelled and the reflection comes out right. That is what the pushers do, only by amounts much smaller than a hair’s width.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Imagined for this page:</em> the sketch. <em>Stated by the agencies:</em> that Roman’s Coronagraph Instrument has deformable mirrors that counteract small imperfections, and the “thousands of actuators” (NASA, “Roman: Coronagraph Instrument” and “Roman: direct imaging”; the second is a summary). <em>Measured:</em> nothing is measured here.
        </>
      }
    />
  )
}
