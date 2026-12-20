import type { ReactNode } from 'react'
import {
  bandSpanDecades,
  guessLines,
  MOSTLY_BLOCKED_SHARE,
  MOSTLY_REACHES_SHARE,
  OPACITY_BLOCK_THRESHOLD,
  resultRows,
  telescopeRows,
  VERDICT_LABELS,
  verdictMarginPoints,
  type Guesses,
  type LightBandId,
  type Verdict,
} from '../physics/whyGoToSpace'
import { bandRangeText, wavelengthText } from './WhyGoToSpacePictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 0: Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. The tables are the real numbers and never change with the learner's guesses or with the slider. The wording is
// Claude's DRAFT of 2026-12-20, for the owner's approval line by line (CLAUDE.md §28.1). WHY the air treats kinds of light differently, and what each result means for how telescopes are built, are left to the
// tutor (CLAUDE.md §12, §13). The guesses are shown as guesses only, never as matched or right.
// The check-up's reference is NASA's picture of the air, so its columns are the range, the share that gets through and the verdict the page's rule gives, with a plain reading. The page's rule is a
// reading aid made for this page, not a published scale, and the note says so.

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const
const pct = (x: number) => `${Math.round(x * 100)}%`
const steps = (x: number) => (Math.round(x * 100) / 100).toString()
const guessWord = (v: Verdict) => VERDICT_LABELS[v].replace(' the ground', '').toLowerCase()

function Note({ items }: { items: { label: string; text: ReactNode }[] }) {
  return (
    <div style={noteStyle}>
      <p style={{ marginTop: 0, marginBottom: '0.5rem' }}>
        <strong>What this table tells us.</strong>
      </p>
      <ul style={{ margin: 0, paddingLeft: '1.25rem' }}>
        {items.map((item) => (
          <li key={item.label}>
            <strong>{item.label}:</strong> {item.text}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function WhyGoToSpaceResults({ guesses }: { guesses: Guesses }) {
  const rows = resultRows()
  const share = (id: LightBandId) => rows.find((r) => r.id === id)!.share!
  const guess = guessLines(guesses)
  const guessOf = (id: LightBandId) => guess.find((g) => g.id === id)!.guess
  const telescopes = telescopeRows()
  const share_ = (name: string) => telescopes.find((t) => t.name === name)!.share
  const irSpan = bandSpanDecades('infrared')!
  const irMargin = verdictMarginPoints('infrared')!
  const blockedLine = Math.round(MOSTLY_BLOCKED_SHARE * 100)
  const reachesLine = Math.round(MOSTLY_REACHES_SHARE * 100)

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in two tables, each with a short guide. These tables are the real numbers, so they never change with your guesses or with the slider in Part 2.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026).</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Well established:</strong> NASA and the Chandra X-ray Center both say that the air blocks X-rays and much ultraviolet light, which is why telescopes for those kinds of light fly. The pages were read on 20 December 2026.
          </li>
          <li>
            <strong>An illustration, not a data table:</strong> the numbers here are read from NASA’s picture of atmospheric opacity. No official table of values was found, so each number is approximate, and the picture is for one clear day at sea level.
          </li>
          <li>
            <strong>Not checked:</strong> the traced values were not compared with NASA’s original image, only with a vector copy of it, and the page reading was done through a tool that summarises pages.
          </li>
        </ul>
      </div>

      <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Your predictions, beside the results.</strong> These are your guesses for “how much of each kind of light gets through the air to the ground?”, shown again so that you can find the real result for each. They are not marked here.
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          {guess.map((g) => (
            <li key={g.id}>
              <strong>{g.name}:</strong> you guessed <strong>{g.guess !== null ? guessWord(g.guess) : '…'}</strong>. The real result is in Table 1, in the row “{g.name}”.
            </li>
          ))}
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets out, for each
        kind of light, how much of it gets through, and gives a verdict by a rule made for this page. It does not say “good” or “bad”, because nothing here has an accepted range. Table 2 does the same for the wavelengths each telescope looks at.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: how much of each kind of light gets through to the ground</p>
      <ResultsTable
        minWidth={820}
        head={['Kind of light', 'Range used', 'Share of the range that gets through', 'Verdict (the page’s rule)', 'How to read it']}
        rows={rows.map((r) => {
          const tag = r.guessed && guessOf(r.id as LightBandId) !== null ? ` [your guess: ${guessWord(guessOf(r.id as LightBandId)!)}]` : ''
          const range = r.id === 'farInfrared' ? `${wavelengthText(r.minM as number)} to ${wavelengthText(r.maxM)}` : bandRangeText(r.id)
          return [
            r.id === 'farInfrared' ? `${r.name} (not one of the seven guesses)` : r.name,
            range,
            r.share === null ? 'not on the chart' : pct(r.share),
            `${VERDICT_LABELS[r.verdict]}${tag}`,
            r.share === null
              ? 'Gamma rays are shorter than the picture goes, so this verdict is NASA’s statement that the atmosphere blocks them, not a number from the picture.'
              : `${pct(r.share)} of this range has less than half of its light blocked, so by the rule the verdict is “${VERDICT_LABELS[r.verdict].toLowerCase()}”.`,
          ]
        })}
      />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'for each kind of light, the part of its wavelengths where NASA’s picture shows less than half of the light blocked on the way to the ground, and the verdict that follows from it. “Share of the range” is measured on a scale where each step is a wavelength ten times longer, so that a wide range like radio does not drown out a narrow one like visible light.',
          },
          {
            label: 'What it means',
            text: (
              <>
                {pct(share('visible'))} of visible light’s range gets through, while {pct(share('xray'))} of the X-ray range and {pct(share('ultraviolet'))} of the ultraviolet range do. Infrared ({pct(share('infrared'))}), microwave ({pct(share('microwave'))}) and radio ({pct(share('radio'))}) get
                through only in stretches. A short worked calculation, for infrared: it runs from {wavelengthText(0.7e-6)} to {wavelengthText(100e-6)}, which is {steps(irSpan)} steps of ten. The parts of it where less than half is blocked add up to {pct(share('infrared'))} of that, which is{' '}
                {steps(irSpan * share('infrared'))} of a step. So {steps(irSpan * share('infrared'))} ÷ {steps(irSpan)} ≈ {pct(share('infrared'))}.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'a telescope on the ground can only use the wavelengths that get through. Where the share is 0%, as for X-rays, it gets none of that kind of light, and where it is a stretch, as for infrared, it can use only the gaps. The far-infrared stretch, which is not one of the seven, shows the same thing: almost none of it gets through.',
          },
          {
            label: 'How sure the numbers are',
            text: (
              <>
                the shares are read from NASA’s picture, which is an illustration for one clear day at sea level, so each is approximate. The verdict uses a rule made for this page, not a published scale: “mostly reaches” at {reachesLine}% or more, “mostly blocked” at {blockedLine}% or less,
                and “partly” in between, and “gets through” means less than {Math.round(OPACITY_BLOCK_THRESHOLD * 100)}% blocked. The verdict closest to a line is infrared, at {pct(share('infrared'))}, which is {Math.round(irMargin)} points above the {blockedLine}% line, so every verdict that comes from the picture is at least {Math.round(irMargin)} points
                from a line. The gamma-ray verdict is NASA’s statement, not a number.
              </>
            ),
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. The telescopes: how much of what each one looks at would get through to the ground</p>
      <ResultsTable
        minWidth={760}
        head={['Telescope', 'Wavelengths it sees', 'Share that would get through at the ground', 'How to read it']}
        rows={telescopes.map((t) => [
          t.name,
          `${wavelengthText(t.minM)} to ${wavelengthText(t.maxM)}`,
          pct(t.share),
          `About ${pct(t.share)} of what ${t.name} looks at would get through if it stood on the ground, and about ${pct(1 - t.share)} would be blocked. Above the air, all of it gets through.`,
        ])}
      />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'for each of the eight space telescopes of this group, the same share as in Table 1, worked out over the wavelengths that telescope looks at instead of over a kind of light.',
          },
          {
            label: 'What it means',
            text: (
              <>
                About {pct(share_('Chandra'))} of Chandra’s range and {pct(share_('Planck'))} of Planck’s would get through. Hubble ({pct(share_('Hubble'))}) and Webb ({pct(share_('Webb'))}) each have about half of their range getting through. Euclid ({pct(share_('Euclid'))}), Gaia (
                {pct(share_('Gaia'))}), Roman ({pct(share_('Roman'))}) and TESS ({pct(share_('TESS'))}) have most of their range, or all of it, getting through. The reverse is also true: about {pct(1 - share_('Hubble'))} of Hubble’s range and {pct(1 - share_('Webb'))} of Webb’s would be blocked.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'for Chandra and Planck almost none of what they look at gets through, so the air’s blocking makes a strong case for flying them. For Hubble and Webb about half is blocked. For TESS, Gaia, Euclid and Roman most of what they look at does get through, so the air’s blocking does not explain on its own why they fly. NASA’s page on Hubble names other reasons: blur from the air and light from cities. What each telescope was built to do is the question of its own chapter.',
          },
          {
            label: 'How sure the numbers are',
            text: 'they are as approximate as Table 1, because they use the same picture. The ranges come from each mission’s own pages (Chandra’s and Planck’s are converted here from energy and from frequency; Euclid’s is the visible camera’s 550 to 900 nm joined to the near-infrared instrument’s 900 to 2,000 nm). Roman’s share is close to the page’s 80% line, so it could move to either side of it if NASA’s picture were drawn a little differently.',
          },
        ]}
      />

      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        These tables are the real numbers. They do not change with your guesses or with the slider in Part 2. The slider only moves a marker on Picture 2.
      </p>
    </div>
  )
}
