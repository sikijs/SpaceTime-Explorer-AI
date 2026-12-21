import type { ReactNode } from 'react'
import {
  ANGLE_CHOICES,
  bandRows,
  BAND_KEV,
  chandraNumbers,
  checkUp,
  CLUSTER_RANGE_K,
  coneCheckDeg,
  ENERGY_CHOICES,
  halfMileWidthMm,
  HARVARD_SHARPER_TIMES,
  NASA_SHARPER_TIMES,
  PART_TWO_DEFAULTS,
  SHELLS,
  shellReadout,
  trialComparison,
  visibleLightEnergyKeV,
  type AngleChoiceId,
  type BandRow,
  type CheckUpRow,
  type EnergyChoiceId,
} from '../physics/chandraChapter'
import { degreesText, keVText, lowerFirst, millionsText } from './ChandraChapterPictures'
import { kelvinText } from './ChandraChapterDrawings'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 2 (Chandra): Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. Table 1 is the real numbers and never changes with the learner's guesses or with Part 2's settings; Table 2 follows Part 2's
// trial values and says so (and reads "the same" while every setting is on its starting value). The wording is Claude's DRAFT of 2026-12-21, for the owner's approval line by line (CLAUDE.md §28.1). The guesses are shown
// as guesses only, never as matched or right (CLAUDE.md §12, §13). The check-up's readings are "inside", "below", "more", "less" or "the same", never a cut-off such as "close enough".

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')
/** A ratio in as few digits as read well: 2 becomes "2.00", 0.0398 "0.04", 0.0021 "0.0021", 250 "250". */
const ratioText = (r: number) => (r >= 100 ? withCommas(r) : r >= 0.1 ? r.toFixed(2) : String(Number(r.toPrecision(2))))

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

const placeWord = (place: BandRow['place']) => (place === 'inside' ? 'Inside' : place === 'below' ? 'Below' : 'Above')

export function ChandraChapterResults({ energyGuess, angleGuess, temperatureK, widthM }: { energyGuess: EnergyChoiceId | null; angleGuess: AngleChoiceId | null; temperatureK: number; widthM: number }) {
  const n = chandraNumbers()
  const bands = bandRows()
  const band = (id: BandRow['id']) => bands.find((b) => b.id === id)!
  const rows = checkUp()
  const row = (id: CheckUpRow['id']) => rows.find((r) => r.id === id)!
  const [coneLow, coneHigh] = coneCheckDeg(1)
  const energyLabel = energyGuess !== null ? lowerFirst(ENERGY_CHOICES.find((c) => c.id === energyGuess)!.label) : ''
  const angleLabel = angleGuess !== null ? lowerFirst(ANGLE_CHOICES.find((c) => c.id === angleGuess)!.label) : ''
  const tag1 = energyGuess !== null ? ` [your guess for Prediction 1: ${energyLabel} per photon]` : ''
  const tag2 = angleGuess !== null ? ` [your guess for Prediction 2: ${angleLabel}]` : ''
  const visible = visibleLightEnergyKeV()
  const trial = trialComparison(temperatureK, widthM)
  const sh = shellReadout(widthM)
  const cluster = band('cluster')
  const low = band('clusterLow')
  const high = band('clusterHigh')
  const corona = band('corona')

  const placeText = (p: BandRow['place']) => (p === 'inside' ? 'inside Chandra’s band' : p === 'below' ? 'below Chandra’s band' : 'above Chandra’s band')
  const trialParagraph = trial.allStart ? (
    <>
      Both settings are on their starting values (gas at {kelvinText(PART_TWO_DEFAULTS.temperatureK)} and a shell {PART_TWO_DEFAULTS.shellWidthM} m wide), so every row of Table 2 reads “the same”. Change a setting in Part 2 and the rows that depend on it will move.
    </>
  ) : (
    <>
      {trial.energy.comparison !== 'the same' && (
        <>
          Your gas, at {kelvinText(temperatureK)}, gives photons of {keVText(trial.energy.value)}, which is {ratioText(trial.energy.ratio)} times the starting {keVText(trial.energy.start)}. The energy goes in step with the temperature, so a gas twice as hot gives photons twice as energetic, and the wavelength goes the other way, in the
          same proportion ({ratioText(trial.wavelength.ratio)} times the starting wavelength). Your gas is now {placeText(trial.place)}; the starting gas is {placeText(trial.startPlace)}
          {trial.place === trial.startPlace ? ', so the check in Table 1 that the gas gives photons Chandra’s main camera records still holds for it' : ', so the check in Table 1 that the gas gives photons Chandra’s main camera records does not hold for it'}.{' '}
        </>
      )}
      {trial.angle.comparison !== 'the same' && (
        <>
          Your shell, {Number(widthM.toPrecision(3))} m wide{sh.realShellId === null ? ' (an imagined width)' : ` (the real shell ${sh.realShellId})`}, is met by X-rays at {degreesText(trial.angle.value)}, which is {ratioText(trial.angle.ratio)} times the outermost shell’s {degreesText(trial.angle.start)}. The angle goes in step
          with the width, so a shell half as wide is met at half the angle, and it is {Math.round(trial.headOnRatio.value)} times shallower than head-on.{' '}
        </>
      )}
    </>
  )

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }} data-testid="chandra-results">
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in two tables, each with a short guide. Table 1 is the real numbers, so it never changes with your guesses or with the settings in Part 2. Table 2 follows the settings you chose in Part 2, and nothing else.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026).</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Measured or stated:</strong> the gas temperatures (the Chandra X-ray Center), the mirror shells’ widths, the focal length and the cone angles (NASA’s Chandra Proposers’ Observatory Guide), and Chandra’s energy band and sharpness (the Center’s specifications page, revised 2008).
          </li>
          <li>
            <strong>Worked out on this page, not stated by any official page:</strong> the link between a gas’s temperature and the energy of its photons (E ≈ kT, a rule of thumb for one typical number), and the glancing angle of each shell (angle ≈ r ÷ 4f, an approximation). The cross-check divides the guide’s published
            cone angles by four, which is this page’s own inference.
          </li>
          <li>
            <strong>Two pages disagree:</strong> the Center’s pages say Chandra’s pictures are “twenty-five times sharper than the best previous X-ray telescope”, and NASA’s page says “eight-times greater resolution”. Neither says which telescope it compares with. This page shows both and takes no side.
          </li>
          <li>
            <strong>Not checked:</strong> the pages were read through a tool that summarises pages, so exact wording should be checked on the pages; parts of the guide’s chapters on the instruments reached the reader only as a summary, and one summary figure disagreed with the guide’s own tables and was not used.
          </li>
        </ul>
      </div>

      <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Your predictions, beside the results.</strong> These are your guesses, shown again so that you can find the real numbers for each. They are not marked here.
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Prediction 1</strong> (the energy of a typical X-ray photon from gas at 50 million degrees): you guessed <strong>{energyGuess !== null ? `${energyLabel} per photon` : '…'}</strong>. The real number is in Table 1, in the first row.
          </li>
          <li>
            <strong>Prediction 2</strong> (the angle at which X-rays meet the outermost mirror): you guessed <strong>{angleGuess !== null ? angleLabel : '…'}</strong>. The real number is in Table 1, in the row that begins “The glancing angle of the outermost mirror shell”.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets numbers worked out on this page beside numbers the pages state
        (Chandra’s energy band, the head-on angle, the published cone angles, green light) and says in plain words how they compare, with “inside”, “below”, “more”, “less” or “the same”. It does not say “close enough” or “good”, because there is no accepted range for how closely such numbers should agree.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the numbers worked out here beside the numbers the pages state</p>
      <ResultsTable
        minWidth={760}
        head={['What we compare', 'Worked out here', 'Set beside', 'How to read it']}
        rows={[
          [
            `Typical photon energy of gas at ${millionsText(cluster.kelvin)} degrees${tag1}`,
            `${keVText(cluster.energyKeV)} (E ≈ kT)`,
            `Chandra’s band: ${BAND_KEV.min} to ${BAND_KEV.max} keV (specifications page)`,
            `${placeWord(cluster.place)}: ${cluster.ratioToLow.toFixed(1)} times the lower edge and ${cluster.ratioToHigh.toFixed(2)} times the upper edge.`,
          ],
          [
            `The same for the two ends of the cluster-gas range, ${CLUSTER_RANGE_K.min / 1e6} and ${CLUSTER_RANGE_K.max / 1e6} million degrees`,
            `${keVText(low.energyKeV)} and ${keVText(high.energyKeV)}`,
            `Chandra’s band: ${BAND_KEV.min} to ${BAND_KEV.max} keV`,
            `${low.place === high.place ? `Both ${low.place}` : `${placeWord(low.place)} and ${high.place}`}: the lower end is ${low.ratioToLow.toFixed(1)} times the lower edge, the upper end ${high.ratioToHigh.toFixed(2)} times the upper edge.`,
          ],
          [
            `The Sun’s corona, ${millionsText(corona.kelvin)} degrees`,
            `${keVText(corona.energyKeV)}`,
            `Chandra’s band: ${BAND_KEV.min} to ${BAND_KEV.max} keV`,
            `${placeWord(corona.place)}: ${corona.ratioToLow.toFixed(2)} times the lower edge.`,
          ],
          [
            `A photon from the ${millionsText(cluster.kelvin)}-degree gas, beside a photon of green light`,
            `${keVText(cluster.energyKeV)}`,
            `green light (550 nm): ${keVText(visible)}`,
            `${cap(row('vsVisible').comparison)}: ${withCommas(row('vsVisible').ratio)} times as much energy.`,
          ],
          [
            `The glancing angle of the outermost mirror shell (${SHELLS[0].diameterM} m wide)${tag2}`,
            `${degreesText(n.outerShellAngleDeg)} (angle ≈ r ÷ 4f)`,
            'head-on: 90 degrees',
            `${cap(row('angleVsHeadOn').comparison)}: about ${Math.round(n.headOnRatio)} times shallower.`,
          ],
          [
            'The same angle, beside the cross-check',
            `${degreesText(n.outerShellAngleDeg)}`,
            `the guide’s published cone angles for this shell, divided by four (this page’s inference): ${coneLow.toFixed(3)} to ${coneHigh.toFixed(3)} degrees`,
            `${cap(row('angleVsConeLow').comparison)} than the lower end (${row('angleVsConeLow').ratio.toFixed(3)} times) and ${row('angleVsConeHigh').comparison} than the upper end (${row('angleVsConeHigh').ratio.toFixed(4)} times).`,
          ],
          [
            'What Chandra’s sharpness, 0.5 arcsecond, spans at half a mile',
            `${halfMileWidthMm().toFixed(2)} mm across`,
            'the Center’s comparison: “read the text of a newspaper from half a mile away”',
            'Not compared: the pages do not say how big the text is.',
          ],
          [
            'The two sharpness comparisons the pages give',
            `stated, not worked out: ${HARVARD_SHARPER_TIMES} times (the Center) and ${NASA_SHARPER_TIMES} times (NASA)`,
            'each other',
            `${cap(row('sharpComparisons').comparison)}: ${row('sharpComparisons').ratio.toFixed(1)} times. Neither page says what it compares with.`,
          ],
        ]}
      />
      <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the main numbers of this chapter, each set beside a number that a page states, or beside a reference such as head-on or green light. The first column says what is being compared. “Inside”, “below”, “more” and “less” say how the first number stands to the second.',
          },
          {
            label: 'What it means',
            text: (
              <>
                Gas at {millionsText(cluster.kelvin)} degrees gives about {keVText(cluster.energyKeV)} per photon, inside Chandra’s band: it is {cluster.ratioToLow.toFixed(1)} times the lower edge and {cluster.ratioToHigh.toFixed(2)} times the upper edge. Both ends of the cluster range, {keVText(low.energyKeV)} and {keVText(high.energyKeV)}, are inside it too. The Sun’s corona, at{' '}
                {millionsText(corona.kelvin)}, gives {keVText(corona.energyKeV)}, a little below the lower edge. A photon from the cluster gas carries about {withCommas(row('vsVisible').ratio)} times the energy of a photon of green light. For the mirrors, the outermost shell is met at {degreesText(n.outerShellAngleDeg)}, about{' '}
                {Math.round(n.headOnRatio)} times shallower than a head-on beam. That agrees with the cross-check: it is {row('angleVsConeLow').ratio.toFixed(3)} times the lower end and {row('angleVsConeHigh').ratio.toFixed(4)} times the upper end. Chandra’s 0.5 arcsecond spans {halfMileWidthMm().toFixed(2)} mm at half a mile; the page’s newspaper comparison does not say how large the print is, so this page
                does not compare them. Last, the Center’s “twenty-five times sharper” is {row('sharpComparisons').ratio.toFixed(1)} times NASA’s “eight times”; neither says what it compares with.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the table ties the chapter’s two ideas together: the hot gas that fills a cluster gives photons of a few keV, which fall inside the band Chandra’s main camera is built for, and the mirrors that catch such photons are met at under one degree. Where a number could be checked against another source, as the angle is, it was, and two of the pages’ own figures (the sharpness comparisons) were left standing side by side rather than reconciled.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the temperatures and the widths are the pages’ own. The link between temperature and photon energy is a rule of thumb that this page worked out, so each energy is a typical number, not a whole spectrum. The angle rule is an approximation, and its cross-check rests on this page’s own division by four. The band comes from a page revised in 2008. The two sharpness figures are stated, not worked out, and disagree.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. Your trial values beside the starting values (it follows the settings in Part 2)</p>
      <ResultsTable
        minWidth={760}
        head={['Your setting', 'Your number', 'The starting value (the pictures above)', 'How yours compares']}
        rows={[
          [
            `Photon energy of your gas, at ${kelvinText(temperatureK)}`,
            keVText(trial.energy.value),
            `${keVText(trial.energy.start)}, for gas at ${kelvinText(PART_TWO_DEFAULTS.temperatureK)}`,
            `${cap(trial.energy.comparison)}${trial.energy.comparison === 'the same' ? '.' : `: ${ratioText(trial.energy.ratio)} times.`} ${cap(placeText(trial.place))}${trial.place === trial.startPlace ? ', as the starting gas is' : `; the starting gas is ${placeText(trial.startPlace)}`}.`,
          ],
          [
            'Wavelength of that photon',
            `${Number(trial.wavelength.value.toPrecision(3))} nm`,
            `${Number(trial.wavelength.start.toPrecision(3))} nm`,
            `${cap(trial.wavelength.comparison)}${trial.wavelength.comparison === 'the same' ? '.' : `: ${ratioText(trial.wavelength.ratio)} times.`}`,
          ],
          [
            `Glancing angle of your shell, ${Number(widthM.toPrecision(3))} m wide${sh.realShellId === null ? ' (imagined)' : ` (the real shell ${sh.realShellId})`}`,
            degreesText(trial.angle.value),
            `${degreesText(trial.angle.start)}, for the outermost shell, ${PART_TWO_DEFAULTS.shellWidthM} m wide`,
            `${cap(trial.angle.comparison)}${trial.angle.comparison === 'the same' ? '.' : `: ${ratioText(trial.angle.ratio)} times.`}`,
          ],
          [
            'How many times shallower than head-on',
            `about ${Math.round(trial.headOnRatio.value)} times`,
            `about ${Math.round(trial.headOnRatio.start)} times`,
            `${cap(trial.headOnRatio.comparison)}${trial.headOnRatio.comparison === 'the same' ? '.' : `: ${ratioText(trial.headOnRatio.ratio)} times.`}`,
          ],
        ]}
      />
      <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
      <Note
        items={[
          {
            label: 'What it is',
            text: 'your own trial values from Part 2, each set beside the starting value that the pictures above use. It follows your two settings and nothing else: not your guesses, and not Table 1. While both settings are on their starting values, every row says “the same”, so change a setting to see it move.',
          },
          {
            label: 'What your numbers show',
            text: (
              <>
                {trialParagraph}
                These are trial values: they do not say that any real gas, or any real mirror, is like this.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the table shows which quantity follows which. The photon energy and the wavelength both follow the gas’s temperature, one up and the other down, and the angle follows the shell’s width. That is the whole of the two rules this chapter uses.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every number here comes from the same two rules as Table 1, with the same limits: E ≈ kT is a rule of thumb, and the angle rule is an approximation. A width other than the four real ones, or a temperature other than a real case, is imagined for the question.',
          },
        ]}
      />

      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        Table 1 is the real numbers: it does not change with your guesses or with the settings in Part 2. Table 2 changes with the settings in Part 2 only.
      </p>
    </div>
  )
}
