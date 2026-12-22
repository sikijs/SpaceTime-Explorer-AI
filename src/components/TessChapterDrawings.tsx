import type { ReactNode } from 'react'
import {
  dipDays,
  dipFractionOfScale,
  dipReadout,
  EARTH_RADIUS_KM,
  extremePhases,
  niceScalePercent,
  PERIOD_SLIDER_DAYS,
  periodReadout,
  SECTOR_DAYS,
  SUN_RADIUS_KM,
  TOI700_PLANETS,
  tessNumbers,
} from '../physics/tessChapter'
import { CaptionBlock } from './BlackHoleGrowthPictures'
import { CYAN, Diamond, MUTED_COLOR, svgStyle, SvgLines, TEXT_COLOR } from './ChandraChapterPictures'
import { PINK } from './ChandraChapterDrawings'
import { percentText, ppmText } from './TessChapterPictures'
import type { LookFor } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 5 (TESS), Part 2: Drawing A (a trial planet crossing a trial star, with the dip drawn on a scale that follows the dip) and Drawing B (the dips that fall in one sector for a trial orbit
// time, beside TOI-700's three planets), with their captions. Spec: docs/experiments/our-eyes-in-space/chapter-05-tess.md. All wording is Claude's DRAFT of 2026-12-22, for the owner's approval (CLAUDE.md §28.1).
// Every number is read from the physics module (CLAUDE.md §9). Colours: pink is the learner's own trial setting (CLAUDE.md §14), cyan is a real figure (NASA's), grey is a reference. No white: these drawings carry no guess.

const STAR_FILL = '#fde68a'
const PX_PER_SUN = 50 // Drawing A draws one Sun radius as 50 pixels, for the star and the planet alike

const kmText = (km: number) => `${Math.round(km).toLocaleString('en-US')} km`
/** A figure close to 100 with all the digits it needs: 99.98 stays 99.98. */
const near100 = (x: number) => Number(x.toPrecision(8)).toLocaleString('en-US', { maximumFractionDigits: 6 })
const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })

// ---- Drawing A: a trial planet crossing a trial star ----
const A_W = 920
const A_H = 560
const LC_X = 520
const LC_W = 360
const LC_TOP = 170
const LC_H = 200

export function DrawingCrossing({ planetEarthRadii, starSunRadii }: { planetEarthRadii: number; starSunRadii: number }) {
  const r = dipReadout(planetEarthRadii, starSunRadii)
  const starPx = PX_PER_SUN * starSunRadii
  const planetKm = planetEarthRadii * EARTH_RADIUS_KM
  const planetPxTrue = (PX_PER_SUN * planetKm) / SUN_RADIUS_KM
  const planetPx = Math.max(planetPxTrue, 1.5)
  const tooSmall = planetPxTrue < 1.5
  const cx = 240
  const cy = 250
  const scale = niceScalePercent(r.percent)
  const frac = dipFractionOfScale(r.percent, scale)
  const yBottom = LC_TOP + frac * LC_H
  const jupiterPercent = tessNumbers().jupiterPercent
  const showJupiter = jupiterPercent < scale
  const a = LC_X + LC_W * 0.3
  const b = LC_X + LC_W * 0.38
  const c = LC_X + LC_W * 0.62
  const d = LC_X + LC_W * 0.7
  const path = `M ${LC_X} ${LC_TOP} L ${a} ${LC_TOP} L ${b} ${yBottom} L ${c} ${yBottom} L ${d} ${LC_TOP} L ${LC_X + LC_W} ${LC_TOP}`
  const ticks = [0, scale / 2, scale]
  return (
    <svg viewBox={`0 0 ${A_W} ${A_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing A: a trial planet crossing a trial star, both drawn on one scale, and beside them the star's brightness through the crossing, drawn on a vertical scale that follows the size of the dip">
      <SvgLines x={20} y={24} lines={['Drawing A. A planet crossing a star, and the dip it makes, for the sizes you chose.']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['Left: the star and the planet, drawn on one scale. Right: the star’s brightness while the planet crosses. The right-hand scale follows the size of the dip, so read its numbers.']} fill={MUTED_COLOR} size={10} />

      {/* left: the star and the planet */}
      <SvgLines x={20} y={74} lines={['Left: the star and the planet (one scale: 50 pixels is one Sun radius)']} fill={TEXT_COLOR} size={11} bold />
      <circle cx={cx} cy={cy} r={starPx} fill={STAR_FILL} stroke={PINK} strokeWidth={2.5} />
      <circle cx={cx + 0.35 * starPx} cy={cy - 0.15 * starPx} r={planetPx} fill="#0b1020" stroke={PINK} strokeWidth={tooSmall ? 1.5 : 2} />
      <SvgLines x={20} y={cy + 190} lines={[`Your trial star: ${sig(starSunRadii)} Sun radii (${kmText(starSunRadii * SUN_RADIUS_KM)})`]} fill={PINK} size={10.5} bold />
      <SvgLines x={20} y={cy + 208} lines={[`Your trial planet: ${sig(planetEarthRadii)} Earth radii (${kmText(planetKm)})`]} fill={PINK} size={10.5} bold />
      <SvgLines x={20} y={cy + 226} lines={[tooSmall ? 'The planet is smaller than a pixel here; it is drawn 1.5 pixels wide so that you can see it.' : 'The planet’s disc is drawn to the same scale as the star’s.']} fill={MUTED_COLOR} size={10} />
      <SvgLines x={20} y={cy + 244} lines={['The star is drawn with the same brightness all over, as in the chapter’s assumptions.']} fill={MUTED_COLOR} size={10} />

      {/* right: the light curve */}
      <line x1={470} y1={60} x2={470} y2={A_H - 20} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="2 4" />
      <SvgLines x={490} y={74} lines={['Right: the star’s light while the planet crosses']} fill={TEXT_COLOR} size={11} bold />
      <SvgLines x={LC_X} y={LC_TOP - 20} lines={['The star’s light, in percent of its full brightness']} fill={MUTED_COLOR} size={9.5} />
      {ticks.map((tk) => {
        const y = LC_TOP + (tk / scale) * LC_H
        return (
          <g key={tk}>
            <line x1={LC_X - 6} y1={y} x2={LC_X + LC_W} y2={y} stroke={MUTED_COLOR} strokeWidth={0.6} strokeOpacity={0.5} strokeDasharray="2 4" />
            <SvgLines x={LC_X - 10} y={y + 3} lines={[`${near100(100 - tk)}`]} fill={MUTED_COLOR} size={9.5} anchor="end" />
          </g>
        )
      })}
      {showJupiter && (
        <g>
          <line x1={LC_X} y1={LC_TOP + (jupiterPercent / scale) * LC_H} x2={LC_X + LC_W} y2={LC_TOP + (jupiterPercent / scale) * LC_H} stroke={CYAN} strokeWidth={1.2} strokeDasharray="6 4" />
          <SvgLines x={LC_X + LC_W} y={LC_TOP + (jupiterPercent / scale) * LC_H + 16} lines={[`a Jupiter-size dip in front of the Sun: ${percentText(jupiterPercent)}`]} fill={CYAN} size={9.5} bold anchor="end" />
        </g>
      )}
      <path d={path} fill="none" stroke={PINK} strokeWidth={3} />
      <SvgLines x={LC_X + LC_W / 2} y={LC_TOP + LC_H + 24} lines={['Time (not to scale; the shape and length of the dip are this page’s drawing)']} fill={MUTED_COLOR} size={10} anchor="middle" />
      <SvgLines x={LC_X} y={LC_TOP + LC_H + 56} lines={[`Your trial dip: ${percentText(r.percent)}`, `(${ppmText(r.ppm)}; calculated here)`]} fill={PINK} size={11} bold />
      <SvgLines x={LC_X} y={LC_TOP + LC_H + 92} lines={[`Vertical scale for this drawing: from 100 percent down to ${near100(100 - scale)} percent.`, 'It changes with your settings so that the dip stays in view.']} fill={MUTED_COLOR} size={10} />

      {/* legend */}
      <line x1={34} y1={A_H - 22} x2={58} y2={A_H - 22} stroke={PINK} strokeWidth={2.5} />
      <SvgLines x={66} y={A_H - 18} lines={['Your trial setting (the learner’s own, not a real planet)']} fill={TEXT_COLOR} size={10} />
      <line x1={420} y1={A_H - 22} x2={444} y2={A_H - 22} stroke={CYAN} strokeWidth={1.5} strokeDasharray="6 4" />
      <SvgLines x={452} y={A_H - 18} lines={['A real figure, for comparison']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingCrossingCaption(): ReactNode {
  const n = tessNumbers()
  const earth = dipReadout(1, 1)
  const half = dipReadout(1, 0.5)
  const lookFor: LookFor[] = [
    {
      look: 'the planet’s dark disc on the left as you slide its size, and the pink dip on the right.',
      means: `a bigger planet covers more of the star and the dip gets deeper: a planet twice as wide makes a dip four times as deep. At the starting values, a Jupiter-size planet in front of a Sun-size star, the dip is ${percentText(n.jupiterPercent)}.`,
      matters: 'the dip tells us about the planet’s size, as NASA says, through the area it covers. A planet that is ten times wider is a hundred times easier to see in the brightness.',
    },
    {
      look: 'the star’s disc as you slide its size, with the planet’s size kept the same.',
      means: `a smaller star is covered more by the same planet. An Earth-size planet in front of the Sun dips ${percentText(earth.percent)}; in front of a star half as wide, ${percentText(half.percent)}, which is four times as much.`,
      matters: 'a small planet is easiest to find in front of a small star, because the same planet covers a bigger share of it.',
    },
    {
      look: 'the numbers on the right-hand scale, and the cyan dashed line, when it appears.',
      means: 'the scale of the right-hand picture changes with your settings so that the dip always fills most of it: a tiny dip would not show otherwise. The cyan dashed line, when it is on the picture, marks the Jupiter-size dip of Picture 1 so that you can compare.',
      matters: 'two dips that look equally deep on this drawing can be very different in size. The numbers, not the picture, tell the dip.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing A"
      intro="A drawing that changes with the planet and star you choose. On the left, a star and a planet on one scale. On the right, the star’s brightness while the planet crosses it. There is no white in this drawing, because it carries no guess."
      bullets={[
        <>
          <strong>The yellow disc</strong> is your trial star and <strong>the dark disc with a pink ring</strong> is your trial planet, both drawn on the same scale (50 pixels for one Sun radius). A planet smaller than a pixel is drawn a pixel and a half wide so that you can see it, and the page says so.
        </>,
        <>
          <strong>The pink line on the right</strong> is the star’s light going up the page and time going to the right: flat at the star’s full brightness, down while the planet crosses, and back up. <strong>The numbers on its left</strong> are the star’s light in percent. The sides and floor of the dip are drawn straight, and the time is not to scale.
        </>,
        <>
          <strong>The cyan dashed line</strong> is the dip of a Jupiter-size planet in front of the Sun, from Picture 1, drawn when it fits on the scale, for comparison.
        </>,
      ]}
      worked={
        <>
          An Earth-size planet in front of a star half as wide as the Sun: the planet’s radius is {EARTH_RADIUS_KM} km and the star’s is {(SUN_RADIUS_KM / 2).toLocaleString('en-US')} km. {EARTH_RADIUS_KM} ÷ {(SUN_RADIUS_KM / 2).toLocaleString('en-US')} = {(EARTH_RADIUS_KM / (SUN_RADIUS_KM / 2)).toFixed(5)}, and squared that is {half.depth.toExponential(3).replace('e-4', ' × 10⁻⁴')}, which is {percentText(half.percent)}. In front of the Sun it was {percentText(earth.percent)}, so halving the star’s width made the dip four times deeper.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA:</em> the Sun’s, Jupiter’s and Earth’s radii (the planet fact sheets). <em>Stated by the NASA Exoplanet Archive and ESA:</em> the area rule. <em>Calculated here:</em> every number written on the drawing, and the height of the dip on its scale. <em>Imagined for the question:</em> the pink star and the pink planet, which are your own trial sizes, and the shape and length of the dip. They do not say that any real planet is like this.
        </>
      }
    />
  )
}

// ---- Drawing B: how many dips fall in one sector, for the orbit time you chose ----
const B_W = 920
const B_H = 660
const BAR_X = 90
const BAR_W = 740
const xOfDay = (day: number) => BAR_X + (day / SECTOR_DAYS) * BAR_W
const R_LOG_MIN = Math.log10(PERIOD_SLIDER_DAYS.min)
const R_LOG_MAX = Math.log10(PERIOD_SLIDER_DAYS.max)
const xOfPeriod = (days: number) => BAR_X + ((Math.log10(days) - R_LOG_MIN) / (R_LOG_MAX - R_LOG_MIN)) * BAR_W
const R_TICKS = [1, 3, 10, 30, 100, 300]
const countText = (n: number) => (n === 0 ? 'no dip' : n === 1 ? '1 dip' : `${n} dips`)

function SectorBar({ y, title, days, periodDays }: { y: number; title: string; days: number[]; periodDays: number }) {
  return (
    <g>
      <SvgLines x={BAR_X} y={y - 16} lines={[title]} fill={TEXT_COLOR} size={10.5} bold />
      <rect x={BAR_X} y={y} width={BAR_W} height={34} rx={3} fill="#1e293b" stroke={MUTED_COLOR} strokeWidth={1} />
      {[0, 5, 10, 15, 20, 25].map((d) => (
        <g key={d}>
          <line x1={xOfDay(d)} y1={y + 34} x2={xOfDay(d)} y2={y + 40} stroke={MUTED_COLOR} />
          <SvgLines x={xOfDay(d)} y={y + 53} lines={[`${d}`]} fill={MUTED_COLOR} size={9.5} anchor="middle" />
        </g>
      ))}
      <line x1={BAR_X + BAR_W} y1={y + 34} x2={BAR_X + BAR_W} y2={y + 40} stroke={MUTED_COLOR} />
      <SvgLines x={BAR_X + BAR_W} y={y + 53} lines={[`${SECTOR_DAYS} days`]} fill={MUTED_COLOR} size={9.5} anchor="end" />
      {days.map((d) => (
        <g key={d}>
          <line x1={xOfDay(d)} y1={y - 4} x2={xOfDay(d)} y2={y + 38} stroke={PINK} strokeWidth={3} />
          <polygon points={`${xOfDay(d)},${y - 12} ${xOfDay(d) + 6},${y - 4} ${xOfDay(d)},${y + 4} ${xOfDay(d) - 6},${y - 4}`} fill={PINK} stroke="#0b1020" strokeWidth={1} />
        </g>
      ))}
      <SvgLines x={BAR_X + BAR_W} y={y - 16} lines={[`${countText(days.length)}${days.length > 0 ? ', every ' + sig(periodDays) + ' days' : ''}`]} fill={PINK} size={10.5} bold anchor="end" />
    </g>
  )
}

export function DrawingSector({ periodDays }: { periodDays: number }) {
  const r = periodReadout(periodDays)
  const ph = extremePhases(periodDays)
  const most = dipDays(periodDays, ph.most)
  const fewest = dipDays(periodDays, ph.fewest)
  const R_Y = 525
  return (
    <svg viewBox={`0 0 ${B_W} ${B_H}`} width="100%" style={svgStyle} role="img" aria-label="Drawing B: one sector of 27.4 days drawn twice, with a pink mark for each dip of a planet whose orbit takes the time you chose, for the earliest and the latest start of its dips, and below, a ruler of orbit times with the sector's length, the three planets of TOI-700 and your trial orbit time">
      <SvgLines x={20} y={24} lines={['Drawing B. How many dips fall in one sector, for the orbit time you chose?']} fill={TEXT_COLOR} size={13} bold />
      <SvgLines x={20} y={42} lines={['One sector is about 27.4 days of staring (two of TESS’s orbits). A planet shows a dip each time it goes round, so a longer orbit gives fewer dips in a sector.']} fill={MUTED_COLOR} size={10} />

      <SectorBar y={100} title="If its first dip comes at the very start of the sector (the most you could see):" days={most} periodDays={periodDays} />
      <SectorBar y={220} title={`If its first dip comes late, at day ${sig(ph.fewest)} (the fewest you could see):`} days={fewest} periodDays={periodDays} />
      <SvgLines x={BAR_X} y={330} lines={[r.fewest === r.most ? `Whenever its dips start, this planet gives ${countText(r.most)} in one sector.` : `Whenever its dips start, it gives between ${r.fewest} and ${r.most} dips in one sector.`]} fill={PINK} size={11.5} bold />
      <SvgLines x={BAR_X} y={350} lines={[r.longerThanSector ? 'Its orbit takes longer than the sector, so one sector can hold at most one dip, and may hold none.' : 'Its orbit takes less than a sector, so one sector holds at least one dip.']} fill={MUTED_COLOR} size={10} />

      {/* the ruler of orbit times */}
      <line x1={20} y1={R_Y - 138} x2={B_W - 20} y2={R_Y - 138} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="2 4" />
      <SvgLines x={BAR_X} y={R_Y - 114} lines={['Orbit times on a log scale (each step is about three times more), with the sector’s length and the three planets of TOI-700']} fill={TEXT_COLOR} size={10.5} bold />
      <line x1={BAR_X} y1={R_Y} x2={BAR_X + BAR_W} y2={R_Y} stroke={MUTED_COLOR} strokeWidth={2} />
      {R_TICKS.map((d) => (
        <g key={d}>
          <line x1={xOfPeriod(d)} y1={R_Y - 6} x2={xOfPeriod(d)} y2={R_Y + 6} stroke={MUTED_COLOR} />
          <SvgLines x={xOfPeriod(d)} y={R_Y + 22} lines={[`${d}`]} fill={MUTED_COLOR} size={10} anchor="middle" />
        </g>
      ))}
      <SvgLines x={BAR_X + BAR_W} y={R_Y + 40} lines={['Orbit time, in days. Longer is to the right.']} fill={MUTED_COLOR} size={10} bold anchor="end" />
      {/* the sector's length (grey: this page's own sum, with NASA's "at least 27 days") */}
      <line x1={xOfPeriod(SECTOR_DAYS)} y1={R_Y - 40} x2={xOfPeriod(SECTOR_DAYS)} y2={R_Y + 8} stroke={MUTED_COLOR} strokeWidth={2} strokeDasharray="5 4" />
      <SvgLines x={xOfPeriod(SECTOR_DAYS) + 6} y={R_Y - 44} lines={[`one sector: ${SECTOR_DAYS} days`, '(this page’s own sum;', 'NASA: “at least 27 days”)']} fill={TEXT_COLOR} size={9.5} bold />
      {/* TOI-700's three planets (cyan: NASA's periods) */}
      {TOI700_PLANETS.map((p, i) => (
        <g key={p.id}>
          <Diamond x={xOfPeriod(p.periodDays)} y={R_Y} fill={CYAN} />
          <SvgLines x={xOfPeriod(p.periodDays)} y={R_Y + 62 + i * 14} lines={[`TOI-700 ${p.id}: ${p.periodDays} days`]} fill={CYAN} size={9.5} bold anchor="middle" />
        </g>
      ))}
      {/* the learner's trial orbit time (pink) */}
      <line x1={xOfPeriod(periodDays)} y1={R_Y - 9} x2={xOfPeriod(periodDays)} y2={R_Y - 62} stroke={PINK} strokeWidth={1.5} strokeDasharray="3 3" />
      <Diamond x={xOfPeriod(periodDays)} y={R_Y} fill={PINK} />
      <SvgLines x={xOfPeriod(periodDays)} y={R_Y - 68} lines={[`your trial: ${sig(periodDays)} days`]} fill={PINK} size={10} bold anchor={xOfPeriod(periodDays) > 700 ? 'end' : 'middle'} />

      {/* legend */}
      <Diamond x={34} y={B_H - 22} fill={PINK} />
      <SvgLines x={50} y={B_H - 18} lines={['Your trial setting (not a real planet)']} fill={TEXT_COLOR} size={10} />
      <Diamond x={310} y={B_H - 22} fill={CYAN} />
      <SvgLines x={326} y={B_H - 18} lines={['A real planet’s orbit time (NASA, 7 January 2020)']} fill={TEXT_COLOR} size={10} />
    </svg>
  )
}

export function drawingSectorCaption(): ReactNode {
  const toi = TOI700_PLANETS.map((p) => ({ id: p.id, days: p.periodDays, r: periodReadout(p.periodDays) }))
  const lookFor: LookFor[] = [
    {
      look: 'the pink marks on the two bars, and how many there are on each.',
      means: `each pink mark is one dip. The top bar starts the dips at the very beginning of the sector, which gives the most dips; the lower bar starts them as late as possible, which gives the fewest. A planet that goes round in 10 days gives ${toi[0].r.fewest} or ${toi[0].r.most}; one that takes 16 days, ${toi[1].r.fewest} or ${toi[1].r.most}.`,
      matters: 'how many dips TESS sees in a sector depends on how long the orbit takes, and a little on luck about when the first dip falls. A row of dips needs more than one.',
    },
    {
      look: 'the cyan diamond for TOI-700 d, and where it sits against the grey dashed line for the sector.',
      means: `TOI-700 d takes ${toi[2].days} days, longer than the sector’s ${SECTOR_DAYS}. One sector can hold ${toi[2].r.fewest} to ${toi[2].r.most} of its dips. NASA’s Goddard overview says the sectors overlap near the poles of the ecliptic “for sensitivity to smaller and longer period planets”.`,
      matters: 'a planet with a long orbit cannot show a row of dips in one sector. It needs more time looking at the same star, and the places where sectors overlap give that.',
    },
    {
      look: 'the pink diamond on the ruler as you slide the orbit time.',
      means: 'a shorter orbit puts the diamond to the left of the sector line, and the bars fill with marks; a longer one puts it to the right, and the marks thin out and then vanish.',
      matters: 'the drawing makes no claim about how many dips are enough to call a planet real: no page read says, so this page does not.',
    },
  ]
  return (
    <CaptionBlock
      title="Drawing B"
      intro="Two bars for one sector, and a ruler of orbit times. They change with the orbit time you choose. There is no white in this drawing, because it carries no guess."
      bullets={[
        <>
          <strong>Each bar</strong> is one sector of {SECTOR_DAYS} days, with the days marked below it. <strong>Each pink mark</strong> is a dip of your trial planet. The top bar shows the dips when the first one falls at the start of the sector, and the lower bar when it falls as late as it can. The count is on the right.
        </>,
        <>
          <strong>The ruler</strong> shows orbit times from 1 to 400 days on a log scale. <strong>The grey dashed line</strong> is the sector’s length. <strong>The cyan diamonds</strong> are the three planets of TOI-700, with the orbit times NASA gives (10, 16 and 37 days). <strong>The pink diamond</strong> is your trial orbit time.
        </>,
        <>
          <strong>Units.</strong> A day is 24 hours. A sector is two of TESS’s own orbits of 13.7 days; the {SECTOR_DAYS} days is this page’s own sum, and NASA says “at least 27 days”.
        </>,
      ]}
      worked={
        <>
          A planet that goes round every 10 days, in a sector of {SECTOR_DAYS} days: {SECTOR_DAYS} ÷ 10 = {SECTOR_DAYS / 10}. So the dips fall at days 0, 10 and 20 if the first is at the start (3 dips), and at days 9.99 and 19.99 if it is as late as it can be (2 dips): between {toi[0].r.fewest} and {toi[0].r.most}. For TOI-700 d, {SECTOR_DAYS} ÷ 37 = {(SECTOR_DAYS / 37).toFixed(2)}: less than one, so between {toi[2].r.fewest} and {toi[2].r.most}.
        </>
      }
      lookFor={lookFor}
      whereFrom={
        <>
          <em>Stated by NASA:</em> TOI-700’s three planets and their orbit times (NASA, 7 January 2020), and “at least 27 days” for a sector. <em>Calculated here:</em> the sector as two orbits of 13.7 days (27.4 days), and every count and day on the bars. <em>Imagined for the question:</em> the pink orbit time, which is your own trial value, and the assumption that the dips repeat exactly. It does not say that any real planet is like this.
        </>
      }
    />
  )
}
