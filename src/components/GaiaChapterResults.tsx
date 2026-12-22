import type { ReactNode } from 'react'
import {
  arcsecToMicro,
  checkUp,
  ESA_BASELINE_KM,
  ESA_LIGHT_YEAR_KM,
  ESA_PARSEC_KM,
  gaiaNumbers,
  GUESS_STAR_PARSEC,
  LIGHT_YEAR_KM,
  LIGHT_YEARS_PER_PARSEC,
  orbitWidthKm,
  PART_TWO_DEFAULTS,
  parsecKm,
  precisionReadout,
  predictedErrorRows,
  realStarRows,
  REACH_CHOICES,
  reachParsec,
  SHIFT_CHOICES,
  trialComparison,
  type CheckUpRow,
  type ReachChoiceId,
  type ShiftChoiceId,
} from '../physics/gaiaChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { shiftText } from './GaiaChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 4 (Gaia): Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. Tables 1 and 2 are the real numbers and never change with the learner's guesses or with Part 2's settings; Table 3 follows
// Part 2's trial values and says so (and reads "the same" while every setting is on its starting value). The wording is Claude's DRAFT of 2026-12-22, for the owner's approval line by line (CLAUDE.md §28.1). The guesses
// are shown as guesses only, never as matched or right (CLAUDE.md §12, §13). The check-up's readings are "more", "less" or "the same", never a cut-off such as "close enough", and no cut-off is named for a good measurement.

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')
const sig = (x: number, digits = 3) => Number(x.toPrecision(digits)).toLocaleString('en-US')
const parsecNumber = (pc: number) => (pc >= 1000 ? withCommas(pc) : sig(pc))
const parsecText = (pc: number) => `${parsecNumber(pc)} parsec${pc === 1 ? '' : 's'}`
/** A percent in as few digits as read well. */
const percentText = (fraction: number) => {
  const p = fraction * 100
  return `${p >= 10 ? withCommas(p) : Number(p.toPrecision(2)).toString()} percent`
}
/** A ratio of two numbers close to 1 in enough digits to show the difference: 0.9973. */
const nearOne = (r: number) => r.toFixed(4)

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

function SwipeHint() {
  return <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
}

export function GaiaChapterResults({ shiftGuess, reachGuess, distancePc, errorMicro }: { shiftGuess: ShiftChoiceId | null; reachGuess: ReachChoiceId | null; distancePc: number; errorMicro: number }) {
  const n = gaiaNumbers()
  const rows = checkUp()
  const row = (id: CheckUpRow['id']) => rows.find((r) => r.id === id)!
  const stars = realStarRows()
  const shiftLabel = shiftGuess !== null ? lowerFirst(SHIFT_CHOICES.find((c) => c.id === shiftGuess)!.label) : ''
  const reachLabel = reachGuess !== null ? lowerFirst(REACH_CHOICES.find((c) => c.id === reachGuess)!.label) : ''
  const tag1 = shiftGuess !== null ? ` [your guess for Prediction 1: ${shiftLabel}]` : ''
  const tag2 = reachGuess !== null ? ` [your guess for Prediction 2: ${reachLabel}]` : ''
  const trial = trialComparison(distancePc, errorMicro)
  const p = precisionReadout(errorMicro, distancePc)
  const predicted = predictedErrorRows(distancePc)
  const edgePc = reachParsec(errorMicro)
  const starLabel: Record<string, string> = {
    proxima: 'Proxima Centauri, the nearest star',
    pc10: `The star of Picture 1${tag1}`,
    pc100: 'A star 100 parsecs away',
    pc1000: 'A star 1,000 parsecs away',
    reach: `A star whose shift is as small as Gaia’s ${n.factsheetErrorMicroArcsec} µas${tag2}`,
  }

  const trialParagraph = trial.allStart ? (
    <>
      Both settings are on their starting values (a star at {parsecText(PART_TWO_DEFAULTS.distanceParsec)} and an error of {PART_TWO_DEFAULTS.errorMicroArcsec} µas), so every row of Table 3 reads “the same”. Change a setting in Part 2 and the rows that depend on it will move.
    </>
  ) : (
    <>
      {trial.distanceParsec.comparison !== 'the same' && (
        <>
          Your star, at {parsecText(distancePc)}, is {sig(trial.distanceParsec.ratio)} times the starting distance, so its shift, {shiftText(distancePc > 0 ? 1 / distancePc : 0)}, is {sig(trial.shiftMicroArcsec.ratio)} times the starting shift: a star {sig(trial.distanceParsec.ratio)} times as far has a shift {sig(trial.shiftMicroArcsec.ratio)} times as big, which is the rule of Picture 1. {' '}
        </>
      )}
      {trial.errorMicroArcsec.comparison !== 'the same' && (
        <>
          Your error, {sig(errorMicro)} µas, is {sig(trial.errorMicroArcsec.ratio)} times the starting {PART_TWO_DEFAULTS.errorMicroArcsec} µas. The shift of the star is not changed by the error, only how it compares with it.{' '}
        </>
      )}
      The error is now {percentText(p.fraction)} of the shift (it was {percentText(trial.fraction.start)}), and the shift is {sig(p.shiftOverError, 2)} times the error (it was {withCommas(trial.shiftOverError.start)} times). At your error of {sig(errorMicro)} µas, a star’s shift would equal the error at {parsecText(edgePc)}; your star is {distancePc < edgePc ? 'nearer than that, so its shift is bigger than the error' : distancePc > edgePc ? 'farther than that, so its shift is smaller than the error' : 'exactly there, so its shift equals the error'}. The check in Table 1 that Proxima’s shift is below one arcsecond does not depend on your settings and still holds.{' '}
    </>
  )

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }} data-testid="gaia-results">
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in three tables, each with a short guide. Tables 1 and 2 are the real numbers, so they never change with your guesses or with the settings in Part 2. Table 3 follows the settings you chose in Part 2, and nothing else.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026).</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Measured or stated:</strong> Proxima Centauri’s distance of 4.24 light-years (Gaia, ESA’s Release 4 page), Gaia’s planned precision of 24 microarcseconds for faint stars (ESA’s factsheet), the width of Earth’s orbit as “some 300 million kilometres”, the parsec as 3.26 light-years and “nearly 31 trillion kilometres”, the light-year as “about 9.5 million million kilometres”, and the shift of the nearest stars as “less than one arcsecond” (all ESA, and NASA for the 3.26).
          </li>
          <li>
            <strong>Worked out on this page, not stated by any official page:</strong> every star’s shift (1 ÷ distance in parsecs, which follows from ESA’s definition of the parsec), Proxima’s shift (no official page gives it), the swing between the two views (twice the shift), the distance at which a shift equals a given error, and every error as a fraction of a shift. The Moon’s width of half a degree is common knowledge, not a page’s figure.
          </li>
          <li>
            <strong>Predictions, not measurements:</strong> ESA’s errors by brightness, in Table 3 and Picture 2, are predictions made before Release 4 and its page was last updated in 2022. No measured precision for Release 3 or 4 was found on a page read.
          </li>
          <li>
            <strong>Pages disagree or round:</strong> Release 4 is described with three counts (about 2.8 billion objects, “nearly two billion” stars in its map, parallaxes for “more than 2 billion”). The start of observing is 25 or 27 July 2014. The 3.26 light-years to the parsec is a rounded figure. This page shows the figures and takes no side.
          </li>
          <li>
            <strong>Not checked:</strong> the pages were read through a tool that summarises pages, so exact wording should be checked on the pages. No page read gives the Milky Way’s size, so the reach is not compared with it.
          </li>
        </ul>
      </div>

      <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Your predictions, beside the results.</strong> These are your guesses, shown again so that you can find the real numbers for each. They are not marked here.
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Prediction 1</strong> (the yearly shift of a star {GUESS_STAR_PARSEC} parsecs away): you guessed <strong>{shiftGuess !== null ? shiftLabel : '…'}</strong>. The real number is in Table 2, in the row “The star of Picture 1”.
          </li>
          <li>
            <strong>Prediction 2</strong> (how far away a star is whose shift is {n.factsheetErrorMicroArcsec} microarcseconds): you guessed <strong>{reachGuess !== null ? reachLabel : '…'}</strong>. The real number is in Table 2, in the last row.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets numbers worked out on this page beside numbers ESA and NASA state, or beside the same number worked out a second way, and says in plain words how they compare, with “more”, “less” or “the same”. It does not say “close enough” or “good”, because there is no accepted
        range for how closely such numbers should agree.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the numbers worked out here beside the numbers the pages state</p>
      <ResultsTable
        minWidth={820}
        head={['What we compare', 'Worked out here', 'Set beside', 'How to read it']}
        rows={[
          [
            `The yearly shift of a star ${GUESS_STAR_PARSEC} parsecs away, by the formula 1 ÷ distance`,
            `${row('formulaVsGeometry').value} arcsecond`,
            'the same shift worked out from the geometry (one astronomical unit seen from a star ten parsecs away)',
            `${cap(row('formulaVsGeometry').comparison)}: the two routes give the same number, so the formula is a fair way of writing ESA’s definition of the parsec.`,
          ],
          [
            'The yearly shift of Proxima Centauri, the nearest star',
            `${sig(row('proximaVsOne').value)} arcsecond (4.24 light-years ÷ 3.26 = ${sig(n.proximaParsec)} parsecs, then 1 ÷ that)`,
            'ESA: even for the nearest stars the shift is “less than one arcsecond”',
            `${cap(row('proximaVsOne').comparison)}: ${sig(row('proximaVsOne').ratio)} times one arcsecond. This agrees with what ESA says; ESA’s figure is a limit, not a measurement.`,
          ],
          [
            'The width of Earth’s orbit (twice the astronomical unit)',
            `${withCommas(orbitWidthKm() / 1e6)} million km`,
            `ESA: the eyes’ 6 cm “expanded to some ${withCommas(ESA_BASELINE_KM / 1e6)} million kilometres”`,
            `${cap(row('baselineVsEsa').comparison)}: ${nearOne(row('baselineVsEsa').ratio)} times. ESA’s “some 300 million” is a rounded figure.`,
          ],
          [
            'The parsec in kilometres (the astronomical unit divided by the tangent of one arcsecond)',
            `${sig(parsecKm() / 1e12)} trillion km`,
            `ESA: “nearly ${withCommas(ESA_PARSEC_KM / 1e12)} trillion kilometres”`,
            `${cap(row('parsecKmVsEsa').comparison)}: ${nearOne(row('parsecKmVsEsa').ratio)} times. “Nearly” is ESA’s word for a figure just below 31.`,
          ],
          [
            'The light-year in kilometres (the speed of light times a year of 365.25 days)',
            `${sig(LIGHT_YEAR_KM / 1e12)} million million km`,
            `ESA: “about ${sig(ESA_LIGHT_YEAR_KM / 1e12)} million million kilometres”`,
            `${cap(row('lightYearKmVsEsa').comparison)}: ${nearOne(row('lightYearKmVsEsa').ratio)} times. ESA’s figure is rounded.`,
          ],
          [
            'How many light-years are in a parsec, worked out from the two rows above',
            `${sig(row('parsecLyVsEsa').value, 5)} light-years`,
            `ESA and NASA: ${LIGHT_YEARS_PER_PARSEC} light-years`,
            `${cap(row('parsecLyVsEsa').comparison)}: ${nearOne(row('parsecLyVsEsa').ratio)} times. 3.26 is the rounded figure that this page uses for its sums.`,
          ],
        ]}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'six numbers worked out on this page, each set beside a number that ESA or NASA states, or beside the same number worked out a second way. The first column says what is being compared. “More”, “less” and “the same” say how the second column stands to the third. No row sets the page’s number beside a measurement of Gaia’s, because the parallax of a particular star is not on an official page we read; Proxima’s is calculated here.',
          },
          {
            label: 'What it means',
            text: (
              <>
                The formula that gives a star’s shift, 1 ÷ distance in parsecs, agrees with the geometry. The nearest star’s shift is {sig(n.proximaShiftArcsec)} arcsecond, below the one arcsecond that ESA gives as the limit for the nearest stars. The units agree with ESA’s: Earth’s orbit is {withCommas(orbitWidthKm() / 1e6)} million km across, a parsec is {sig(parsecKm() / 1e12)} trillion km, a light-year {sig(LIGHT_YEAR_KM / 1e12)} million million km, so a parsec is {sig(row('parsecLyVsEsa').value, 5)} light-years; ESA and NASA round that to {LIGHT_YEARS_PER_PARSEC}.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the chapter’s sums rest on the parsec, and the parsec is defined by a shift of one arcsecond. These rows show that the numbers used on this page (3.26, “nearly 31 trillion”) are the same quantities that the geometry gives, rounded as ESA rounds them, and that the formula for the shift does not hide any step.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the geometry is exact once the astronomical unit and the arcsecond are defined (ESA gives the unit as 149,597,870,700 m). The differences from ESA’s figures are only the rounding of ESA’s words (“some”, “nearly”, “about”). The one number here that is not stated by a page is Proxima’s shift, which follows from its distance (4.24 light-years, ESA) and the formula.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. The yearly shift of real and chosen stars, worked out here</p>
      <ResultsTable
        minWidth={820}
        head={['The star', 'Distance', 'Yearly shift', 'In small units', 'Jump between the two views']}
        rows={stars.map((s) => [
          starLabel[s.id],
          `${parsecNumber(s.parsec)} parsecs (${sig(s.lightYears)} light-years)`,
          shiftText(s.shiftArcsec),
          `${sig(s.shiftMilliArcsec)} mas = ${withCommas(s.shiftMicroArcsec) === '0' ? sig(s.shiftMicroArcsec) : withCommas(s.shiftMicroArcsec)} µas`,
          shiftText(s.swingArcsec),
        ])}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the shift that the formula of Picture 1 gives for five stars: the nearest, three at round distances, and a star whose shift is as small as the factsheet’s 24 µas. Only Proxima’s distance is a real star’s. The others are chosen distances, imagined for the question. “mas” is a milliarcsecond and “µas” a microarcsecond. The last column is the full jump between the two views six months apart, twice the shift.',
          },
          {
            label: 'What it means',
            text: (
              <>
                A star {GUESS_STAR_PARSEC} times farther than Proxima Centauri’s {sig(n.proximaParsec)} parsecs has a shift {GUESS_STAR_PARSEC} times smaller. Going from 10 to 100 to 1,000 parsecs cuts the shift from {shiftText(stars[1].shiftArcsec)} to {shiftText(stars[2].shiftArcsec)} to {shiftText(stars[3].shiftArcsec)}. A shift of {n.factsheetErrorMicroArcsec} µas belongs to a star about {withCommas(n.reachParsec)} parsecs away, which is {withCommas(Math.round(n.reachLightYears / 1000) * 1000)} light-years. At that distance the shift is exactly as small as the smallest Gaia can measure.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the shift falls in step with the distance: ten times farther, ten times smaller. So the whole method depends on how small a shift a telescope can measure. A shift of 100,000 µas is easy to measure; a shift of 24 µas is the edge of what the factsheet gives for faint stars. At the edge the shift is as small as the error, so the distance is not yet useful: Table 3 and the tutor take this up.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every number is worked out from the formula, so each is as sure as the distance it starts from. Proxima’s distance is Gaia’s own (4.24 light-years, Release 4). The others are chosen, not measured. The factsheet’s 24 µas is a planned figure for faint stars, and ESA does not say that every faint star reaches it.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 3. Your trial values beside the starting values (it follows the settings in Part 2)</p>
      <ResultsTable
        minWidth={820}
        head={['Your setting', 'Your number', 'The starting value (the pictures above)', 'How yours compares']}
        rows={[
          [
            'The distance of your star',
            parsecText(distancePc),
            `${parsecText(PART_TWO_DEFAULTS.distanceParsec)}, the star of Picture 1`,
            `${cap(trial.distanceParsec.comparison)}${trial.distanceParsec.comparison === 'the same' ? '.' : `: ${sig(trial.distanceParsec.ratio)} times.`}`,
          ],
          [
            'Its yearly shift',
            `${sig(trial.shiftMicroArcsec.value)} µas`,
            `${withCommas(trial.shiftMicroArcsec.start)} µas`,
            `${cap(trial.shiftMicroArcsec.comparison)}${trial.shiftMicroArcsec.comparison === 'the same' ? '.' : `: ${sig(trial.shiftMicroArcsec.ratio)} times.`}`,
          ],
          [
            'Your precision (the error)',
            `${sig(errorMicro)} µas`,
            `${PART_TWO_DEFAULTS.errorMicroArcsec} µas, Gaia’s smallest (ESA factsheet)`,
            `${cap(trial.errorMicroArcsec.comparison)}${trial.errorMicroArcsec.comparison === 'the same' ? '.' : `: ${sig(trial.errorMicroArcsec.ratio)} times.`}`,
          ],
          [
            'The error as a fraction of the shift',
            percentText(trial.fraction.value),
            percentText(trial.fraction.start),
            `${cap(trial.fraction.comparison)}${trial.fraction.comparison === 'the same' ? '.' : `: ${sig(trial.fraction.ratio)} times.`}`,
          ],
          [
            'How many times the shift is the error',
            `${sig(trial.shiftOverError.value, 3)} times`,
            `${withCommas(trial.shiftOverError.start)} times`,
            `${cap(trial.shiftOverError.comparison)}${trial.shiftOverError.comparison === 'the same' ? '.' : `: ${sig(trial.shiftOverError.ratio)} times.`}`,
          ],
        ]}
      />
      <SwipeHint />
      <p style={{ marginTop: '1rem', marginBottom: '0.5rem', fontWeight: 'bold', fontSize: '0.875rem' }}>
        ESA’s predicted errors beside your star’s shift ({sig(arcsecToMicro(1 / distancePc))} µas, a star {parsecText(distancePc)} away). Predictions made before Release 4, not measured values.
      </p>
      <ResultsTable
        minWidth={620}
        head={['Brightness of the star (a bigger number is a fainter star)', 'ESA’s predicted error, Release 4', 'As a fraction of your star’s shift', 'ESA’s predicted error, Release 5', 'As a fraction of your star’s shift']}
        rows={predicted.map((r) => [String(r.g), `${r.dr4} µas`, percentText(r.fractionDr4), `${r.dr5} µas`, percentText(r.fractionDr5)])}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'your own trial values from Part 2, each set beside the starting value that the pictures above use, and then ESA’s predicted errors, one for each brightness, set against your star’s shift. It follows your two settings and nothing else: not your guesses, and not Tables 1 and 2. While both settings are on their starting values, the first table says “the same” in every row, so change a setting to see it move.',
          },
          {
            label: 'What your numbers show',
            text: (
              <>
                {trialParagraph}
                These are trial values: they do not say that any real star, or any real measurement, is like this.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the table shows which quantity follows which. The shift goes down in step with the distance. In this page’s picture the error is the one you set, not something the distance changes, so the error as a fraction of the shift goes up in step with the distance: for a fixed precision there is a distance beyond which the shift is smaller than the error. ESA gives its predicted errors by brightness, not by distance, and a fainter star has a bigger one, so the same telescope reaches less far for it.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every number in the first table comes from the same formula as Tables 1 and 2. The second table is ESA’s predictions, last updated in 2022, set against a shift worked out here, so it is as sure as those predictions are, and ESA’s own wording is that they are predictions. A distance other than Proxima’s is imagined for the question.',
          },
        ]}
      />

      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        Tables 1 and 2 are the real numbers: they do not change with your guesses or with the settings in Part 2. Table 3 changes with the settings in Part 2 only.
      </p>
    </div>
  )
}
