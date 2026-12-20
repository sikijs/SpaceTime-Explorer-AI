import type { CSSProperties } from 'react'
import { SPEED_OF_LIGHT_M_PER_S } from '../physics/lightClockExperiment'
import { everydaySpeedExamples, lightExtraFractionOfC, THROW_SPEED, TRAIN_SPEED } from '../physics/invariantLightSpeedExperiment'
import { LookForList } from './WideBinariesExperiment'
import { ExternalLink } from './TidalEffectExperiment'
import { MUTED_COLOR, TEXT_COLOR, svgStyle } from './GravitationalWaveExperiment'

// Relativity of Time and Motion, Experiment 5, added detail (Gravity 7 standard), interface part A: the introduction's hook, our own
// "How speeds add in everyday life" drawing and one credited photograph. Wording approved by the owner on 2026-12-07 ("approved", all defaults):
// docs/audit/relativity-of-time-and-motion/05-enrichment-draft-wording.md, sections 2 and 3.
//
// CLAUDE.md §12, the rule for this page: nothing here says which rule gives the longer tick, that the everyday rule gives 1.000 s, that light's
// actual rule gives 1.155 s, or the 1.118c of the everyday rule. It is about the rules themselves, everyday speeds and the speed of light as a number.
//
// Picture (downloaded 2026-12-07 and viewed): einstein-patent-office.jpg, "Einstein patentoffice.jpg" on Wikimedia Commons, author Lucien Chavan
// (1868 to 1942), "1904 or 1905", Exif credit ETH-Bibliothek Zürich, Bildarchiv; tagged public domain (PD-old-80-expired, CC-PD-Mark). The file's
// embedded Exif says "Copyrighted", which contradicts the Commons tags; the reuse rests on the tags. Resized from 4360 x 5699 to 765 x 1000 px.
// Sources read on 2026-12-07 through a summarising fetch tool, so quotations are extracts: NIST "Meet the Constants" (updated 10 Sep 2026), Einstein
// Online "Elementary Tour, part 4: The speed of light". Our own words, not from a read page: the train drawing and its rows, and "nobody could tell
// the two rules apart at everyday speeds" (our reading of the sums).
// Every number comes from the physics module (CLAUDE.md §9). Nothing is white (white is the learner's guess) and nothing is amber or pink.

const BASE = import.meta.env.BASE_URL
const captionStyle: CSSProperties = { marginTop: '0.5rem', fontSize: '0.8125rem', lineHeight: 1.6 }
const IMAGINED_COLOR = '#a78bfa' // violet: imagined for the question, as on the clocks and bars
const COMMONS_EINSTEIN = 'https://commons.wikimedia.org/wiki/File:Einstein_patentoffice.jpg'
const fmt = (n: number) => n.toLocaleString('en-US')

export function LightSpeedHook() {
  return (
    <div
      data-testid="light-speed-hook"
      style={{ borderLeft: '5px solid #d97706', background: 'rgba(217, 119, 6, 0.07)', borderRadius: '0 8px 8px 0', padding: '0.9rem 1.1rem', marginBottom: '1.25rem', color: 'var(--text)' }}
    >
      <p style={{ margin: '0 0 0.5rem', fontSize: '1.125rem', fontWeight: 'bold' }}>A ball, a beam and a speed limit</p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>A ball and a beam.</strong> Throw a ball forward from a moving train, and to someone on the platform it goes faster than the same throw from a standing train: the
        train&rsquo;s speed is added. Light is different. NIST says &ldquo;the speed limit in the universe is the speed of light&rdquo;, and Einstein Online says that it is &ldquo;the only speed that is
        &hellip; independent of the observer&rdquo;. Nothing you do to a lamp makes its light any faster.
      </p>
      <p style={{ margin: '0 0 0.75rem', fontSize: '1rem', lineHeight: 1.6 }}>
        <strong>So why would a clock care?</strong> In the last chapter a moving light clock ticked more slowly, and we took light&rsquo;s rule on trust. This chapter asks what would happen if we did not:
        if a moving lamp <em>could</em> give its light an extra push, as the train gives the ball. Same clock, two rules, and you will guess how they differ.
      </p>
      <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>
        Where these facts come from: NIST&rsquo;s page on the speed of light and Einstein Online&rsquo;s page on it. As of December 2026.
      </p>
    </div>
  )
}

// ---- Our own drawing: the everyday rule at everyday speeds. Every number comes from the physics module. ----
const W = 720
const H = 345
const LEFT = 210
const SCALE = 5 // pixels for every metre a second
const ROW_Y = [70, 135, 200]
const TRAIN_COLOR = '#64748b'
const THROW_COLOR = '#cbd5e1'

const rowName: Record<string, string> = {
  standing: 'Ball thrown from a standing train',
  moving: 'The same throw from a moving train',
  backward: 'Thrown backward from the moving train',
}

export function EverydaySpeedsDrawing() {
  const rows = everydaySpeedExamples()
  const light = rows[3]
  const extra = lightExtraFractionOfC(TRAIN_SPEED)
  const label = `The everyday rule at everyday speeds. ${rows
    .slice(0, 3)
    .map((r) => `${rowName[r.id]}: the train goes ${r.trainSpeed} metres every second, the ball ${r.throwSpeed} relative to the train, so someone on the platform sees ${r.seenOnPlatform} metres every second`)
    .join('. ')}. Imagined, in violet: a flash of light given the train's speed as well, ${fmt(light.seenOnPlatform)} metres every second, only about a ten-millionth more than the speed of light.`
  return (
    <figure style={{ margin: '1rem 0 1.5rem', padding: 0 }}>
      <svg className="narrow-scroll" width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={svgStyle} role="img" aria-label={label}>
        <text x={14} y={20} fill={TEXT_COLOR} fontSize="13" fontWeight="bold">
          How speeds add in everyday life (metres every second, seen from the platform)
        </text>
        {rows.slice(0, 3).map((r, i) => {
          const y = ROW_Y[i]
          const x0 = LEFT
          const x1 = x0 + r.trainSpeed * SCALE
          const x2 = x1 + r.throwSpeed * SCALE
          return (
            <g key={r.id}>
              <text x={14} y={y - 2} fill={TEXT_COLOR} fontSize="11" fontWeight="bold">
                {rowName[r.id].split(' ').slice(0, 4).join(' ')}
              </text>
              <text x={14} y={y + 11} fill={TEXT_COLOR} fontSize="11" fontWeight="bold">
                {rowName[r.id].split(' ').slice(4).join(' ')}
              </text>
              {r.trainSpeed > 0 && <line x1={x0} y1={y - 6} x2={x1} y2={y - 6} stroke={TRAIN_COLOR} strokeWidth={8} />}
              {r.trainSpeed > 0 && (
                <text x={r.throwSpeed < 0 ? x0 : (x0 + x1) / 2} y={y - 14} fill={MUTED_COLOR} fontSize="10" textAnchor={r.throwSpeed < 0 ? 'start' : 'middle'}>
                  train {r.trainSpeed}
                </text>
              )}
              <line x1={x1} y1={y - 6} x2={x2} y2={y - 6} stroke={THROW_COLOR} strokeWidth={8} />
              <text x={r.throwSpeed < 0 ? x1 + 8 : (x1 + x2) / 2} y={r.throwSpeed < 0 ? y - 2 : y - 14} fill={THROW_COLOR} fontSize="10" textAnchor={r.throwSpeed < 0 ? 'start' : 'middle'}>
                {r.throwSpeed < 0 ? `thrown back ${-r.throwSpeed}` : `thrown ${r.throwSpeed}`}
              </text>
              <line x1={x0} y1={y + 12} x2={x0 + r.seenOnPlatform * SCALE} y2={y + 12} stroke={TEXT_COLOR} strokeWidth={3} />
              <circle cx={x0 + r.seenOnPlatform * SCALE} cy={y + 12} r={5} fill={TEXT_COLOR} />
              <text x={x0 + r.seenOnPlatform * SCALE + 10} y={y + 16} fill={TEXT_COLOR} fontSize="11" fontWeight="bold">
                {r.trainSpeed === 0 ? `${r.seenOnPlatform}` : r.throwSpeed < 0 ? `${r.trainSpeed} − ${-r.throwSpeed} = ${r.seenOnPlatform}` : `${r.trainSpeed} + ${r.throwSpeed} = ${r.seenOnPlatform}`} on the platform
              </text>
            </g>
          )
        })}
        <line x1={LEFT} y1={238} x2={W - 20} y2={238} stroke={MUTED_COLOR} strokeWidth={1} strokeDasharray="3 3" />
        <text x={14} y={262} fill={IMAGINED_COLOR} fontSize="11" fontWeight="bold">
          IMAGINED: a flash of light
        </text>
        <text x={14} y={275} fill={IMAGINED_COLOR} fontSize="11" fontWeight="bold">
          given the train&rsquo;s speed too
        </text>
        <rect x={LEFT} y={252} width={W - LEFT - 20} height={30} rx={4} fill="none" stroke={IMAGINED_COLOR} strokeWidth={2} />
        <text x={LEFT + 8} y={265} fill={IMAGINED_COLOR} fontSize="11" fontWeight="bold">
          {fmt(SPEED_OF_LIGHT_M_PER_S)} + {light.trainSpeed} = {fmt(light.seenOnPlatform)} m/s
        </text>
        <text x={LEFT + 8} y={277} fill={IMAGINED_COLOR} fontSize="10">
          only {light.trainSpeed} more: about 1 part in {fmt(Math.round(1 / extra / 1e6))} million
        </text>
        <text x={14} y={H - 24} fill={MUTED_COLOR} fontSize="10">
          the three grey rows are drawn to one scale; the violet row is not:
        </text>
        <text x={14} y={H - 10} fill={MUTED_COLOR} fontSize="10">
          on that scale it would be about {Math.round(light.seenOnPlatform / rows[1].seenOnPlatform / 1e6)} million times longer than the longest grey row
        </text>
      </svg>
      <EverydaySpeedsCaption />
    </figure>
  )
}

function EverydaySpeedsCaption() {
  const [standing, moving, backward, light] = everydaySpeedExamples()
  return (
    <figcaption style={captionStyle}>
      <strong>How to read this drawing.</strong> It shows the everyday rule at everyday speeds: each row is a train, a ball thrown from it, and the speed someone standing on the platform sees.
      <br />
      &bull; <strong>The dark grey bar</strong> is the train&rsquo;s speed. <strong>The light grey bar</strong> is the ball&rsquo;s speed relative to the train, laid end to end after the train&rsquo;s. A bar that
      points back (the third row) is a ball thrown backward. <strong>The white line and dot underneath</strong> are the speed seen from the platform: the two simply add. One metre every second is about
      2.2 miles an hour.
      <br />
      &bull; <strong>The violet box</strong> is <em>imagined</em>: what the everyday rule would say about a flash of light sent from the same train. It is not drawn to scale.
      <br />
      <strong>A worked moment.</strong> The train goes {moving.trainSpeed} metres every second and the ball goes {moving.throwSpeed} metres every second relative to the train. On the platform the two add:{' '}
      {moving.trainSpeed} + {moving.throwSpeed} = {moving.seenOnPlatform} metres every second. Thrown backward, they work against each other: {backward.trainSpeed} − {-backward.throwSpeed} ={' '}
      {backward.seenOnPlatform}, so the ball still moves forward, just slowly.
      <br />
      <strong>What to look for:</strong>
      <LookForList
        items={[
          {
            look: 'the first two rows',
            means: `the train's speed is simply added: ${standing.seenOnPlatform} becomes ${moving.seenOnPlatform} metres every second.`,
            matters: 'this is the everyday rule that this experiment tries out on light.',
          },
          {
            look: 'the violet box',
            means: `a flash given the train's speed would go ${light.trainSpeed} metres every second faster, which is only about a ten-millionth more than the speed of light.`,
            matters: 'at everyday speeds nobody could tell the two rules apart; the question is what happens at speeds like half the speed of light, as in this experiment.',
          },
        ]}
      />
      <strong>Where the real picture comes from.</strong> The speeds ({TRAIN_SPEED} and {THROW_SPEED} metres every second) are our own examples and the sums are <em>calculated here</em>; nothing was measured. The violet
      box is <strong>imagined</strong> for the question. The speed of light, {fmt(SPEED_OF_LIGHT_M_PER_S)} metres every second, is exact (NIST, &ldquo;Meet the Constants&rdquo;).
    </figcaption>
  )
}

export function EinsteinFigure() {
  return (
    <figure style={{ margin: '1rem 0', padding: 0 }}>
      <img
        src={`${BASE}images/relativity-invariant-light/einstein-patent-office.jpg`}
        alt="A black-and-white portrait photograph of a young man with dark, wavy hair and a moustache, in a checked jacket and a striped shirt with a dark tie, looking off to one side."
        width={765}
        height={1000}
        loading="lazy"
        decoding="async"
        style={{ display: 'block', maxWidth: '100%', height: 'auto', borderRadius: '6px', width: 'min(100%, 280px)' }}
      />
      <figcaption style={captionStyle}>
        <strong>Albert Einstein, about 1904 or 1905, when he worked at the patent office in Bern.</strong>{' '}
        <em>
          Credit: Lucien Chavan (1868 to 1942), via <ExternalLink href={COMMONS_EINSTEIN}>Wikimedia Commons</ExternalLink> (public domain on the Commons page, which says the author died in 1942 and that the photograph
          was published before 1931; the file&rsquo;s own embedded data says &ldquo;Copyrighted&rdquo;, which conflicts with that). The picture is held by ETH-Bibliothek Zürich. A resized copy (1000 pixels
          tall), with no other change.
        </em>
        <br />
        That light goes at the same speed whatever its source is doing is one of the two postulates of his special theory of relativity.
        <br />
        &bull; <strong>Why it is here:</strong> the rule on this page, &ldquo;light always goes at c&rdquo;, is Einstein&rsquo;s postulate.
        <br />
        <strong>Where the real picture comes from.</strong> A <em>photograph</em> taken by a friend of Einstein. Nothing in it was calculated or imagined by us.
      </figcaption>
    </figure>
  )
}
