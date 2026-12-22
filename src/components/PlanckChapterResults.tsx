import type { ReactNode } from 'react'
import {
  AFTERGLOW_K,
  checkUp,
  DETECTOR_CHOICES,
  differsLessThan,
  ESA_AFTERGLOW_K,
  FIXSEN_K,
  fluctuationMicroK,
  HFI_COOLDOWN_MONTHS,
  HFI_DETECTOR_K,
  HFI_RANGE_MM,
  HFI_STAGE_PLA_K,
  PART_TWO_DEFAULTS,
  peakInHfi,
  planckNumbers,
  SKY_CHOICES,
  stageGlowRows,
  trialComparison,
  type CheckUpRow,
  type DetectorChoiceId,
  type SkyChoiceId,
} from '../physics/planckChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { placeText } from './PlanckChapterDrawings'
import { glowText, kelvinText, wavelengthText } from './PlanckChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 3 (Planck): Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. Table 1 is the real numbers and never changes with the learner's guesses or with Part 2's settings; Table 2 follows Part 2's
// trial values and says so (and reads "the same" while every setting is on its starting value). The wording is Claude's DRAFT of 2026-12-21, for the owner's approval line by line (CLAUDE.md §28.1). The guesses are shown
// as guesses only, never as matched or right (CLAUDE.md §12, §13). The check-up's readings are "inside", "more", "less" or "the same", never a cut-off such as "close enough".

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const withCommas = (x: number) => Math.round(x).toLocaleString('en-US')
/** A ratio in as few digits as read well: 2 becomes "2.00", 0.0398 "0.04", 250 "250", and a very small or very large one in powers of ten. */
function ratioText(r: number): string {
  if (r >= 1e6 || (r > 0 && r < 1e-3)) {
    const [m, e] = r.toExponential(1).split('e')
    const sup = String(Number(e)).split('').map((ch) => ({ '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' })[ch] ?? ch).join('')
    return `${m} × 10${sup}`
  }
  return r >= 100 ? withCommas(r) : r >= 0.1 ? r.toFixed(2) : String(Number(r.toPrecision(2)))
}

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

export function PlanckChapterResults({ skyGuess, detectorGuess, glowK, detectorK }: { skyGuess: SkyChoiceId | null; detectorGuess: DetectorChoiceId | null; glowK: number; detectorK: number }) {
  const n = planckNumbers()
  const rows = checkUp()
  const row = (id: CheckUpRow['id']) => rows.find((r) => r.id === id)!
  const stages = stageGlowRows()
  const hfi = peakInHfi()
  const skyLabel = skyGuess !== null ? lowerFirst(SKY_CHOICES.find((c) => c.id === skyGuess)!.label) : ''
  const detectorLabel = detectorGuess !== null ? lowerFirst(DETECTOR_CHOICES.find((c) => c.id === detectorGuess)!.label) : ''
  const tag1 = skyGuess !== null ? ` [your guess for Prediction 1: ${skyLabel}]` : ''
  const tag2 = detectorGuess !== null ? ` [your guess for Prediction 2: ${detectorLabel}]` : ''
  const trial = trialComparison(glowK, detectorK)
  const withinFixsen = (a: number) => (differsLessThan(a, FIXSEN_K.value, FIXSEN_K.uncertainty) ? 'smaller than' : 'not smaller than')
  const diff = (a: number) => Math.abs(a - FIXSEN_K.value).toFixed(5)
  const warm = stages[0]
  const lfi = stages.find((s) => s.id === 'lfi')!
  const hfiStage = stages.find((s) => s.id === 'hfi')!
  const fourK = stages.find((s) => s.id === 'fourK')!

  const trialParagraph = trial.allStart ? (
    <>
      Both settings are on their starting values (a glow at {kelvinText(PART_TWO_DEFAULTS.glowK)} and a detector at {kelvinText(PART_TWO_DEFAULTS.detectorK)}), so every row of Table 2 reads “the same”. Change a setting in Part 2 and the rows that depend on it will move.
    </>
  ) : (
    <>
      {trial.glowK.comparison !== 'the same' && (
        <>
          Your glow, at {kelvinText(glowK)}, is brightest at {wavelengthText(trial.peakMm.value)}, which is {ratioText(trial.peakMm.ratio)} times the afterglow’s {wavelengthText(trial.peakMm.start)}. The temperature is {ratioText(trial.glowK.ratio)} times the afterglow’s, and the wavelength goes the other way in the same proportion: a glow twice as hot is brightest at half the wavelength.
          Your glow’s brightest wavelength is {placeText(trial.place)}; the afterglow’s is {placeText(trial.startPlace)}
          {trial.place === trial.startPlace ? ', so the check in Table 1 that the afterglow’s brightest wavelength is inside HFI’s range still holds for it' : ', so the check in Table 1 that the afterglow’s brightest wavelength is inside HFI’s range does not hold for it'}.{' '}
        </>
      )}
      {trial.detectorK.comparison !== 'the same' && (
        <>
          Your detector, at {kelvinText(detectorK)}, glows {glowText(trial.glow.value)} at the afterglow’s brightest wavelength, against the starting detector’s {glowText(trial.glow.start)}. It is {trial.colder.value >= 1 ? `${ratioText(trial.colder.value)} times colder than the sky` : `${ratioText(1 / trial.colder.value)} times hotter than the sky`}
          {trial.colder.value >= 1 ? ', so it is colder than the sky, as HFI’s detectors are (Table 1)' : ', so it is not colder than the sky, unlike HFI’s detectors (Table 1)'}.{' '}
        </>
      )}
    </>
  )

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }} data-testid="planck-results">
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in two tables, each with a short guide. Table 1 is the real numbers, so it never changes with your guesses or with the settings in Part 2. Table 2 follows the settings you chose in Part 2, and nothing else.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026).</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Measured or stated:</strong> the afterglow’s temperature (COBE’s FIRAS, Fixsen 2009, and ESA’s quote of it), the instruments’ wavelength ranges and the detectors’ temperature (ESA and the Planck Legacy Archive wiki), the glow’s temperature when it was set free (ESA) and its redshift (NASA LAMBDA), and the tiny differences in the sky (“1 part in 100,000”, ESA and LAMBDA).
          </li>
          <li>
            <strong>Worked out on this page, not stated by any official page:</strong> every brightest wavelength (Wien’s law with NIST’s constant; ESA says only “roughly 1 millimetre”), every comparison of one body’s glow with another’s (Planck’s law, a simplified illustration and not a model of Planck’s detectors), the stretching factor (3,000 K ÷ 2.725 K) and the 27 micro-kelvin (1 part in 100,000 of 2.725 K).
          </li>
          <li>
            <strong>Pages disagree or round:</strong> the afterglow’s temperature is 2.72548 ± 0.00057 K (Fixsen) or 2.726 K (ESA), and ESA Education says the glow was set free “just 400,000 years” after the Big Bang where ESA’s Planck pages say 380,000. HFI’s lower edge is 83 GHz (the fact sheet) or 84 GHz (the Instruments page). The passively cooled part is about 50 K (ESA), about −230 °C (another ESA page), or a mirror at 35.9 K and a baffle at 42.3 K (the Planck wiki). This page shows the figures and takes no side.
          </li>
          <li>
            <strong>Not checked:</strong> the pages were read through a tool that summarises pages, so exact wording should be checked on the pages. Planck measured the tiny differences across the sky, not the temperature itself; no page read gives the size of those differences in micro-kelvin.
          </li>
        </ul>
      </div>

      <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Your predictions, beside the results.</strong> These are your guesses, shown again so that you can find the real numbers for each. They are not marked here.
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Prediction 1</strong> (the temperature of the sky’s afterglow): you guessed <strong>{skyGuess !== null ? skyLabel : '…'}</strong>. The real number is in Table 1, in the first row.
          </li>
          <li>
            <strong>Prediction 2</strong> (the temperature of HFI’s detectors): you guessed <strong>{detectorGuess !== null ? detectorLabel : '…'}</strong>. The real number is in Table 1, in the row that begins “HFI’s detectors, 0.1 K, beside the sky’s 2.725 K”.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets numbers worked out on this page beside numbers the pages state (Fixsen’s temperature, ESA’s “roughly 1 millimetre”, HFI’s range, LAMBDA’s redshift, the Planck wiki’s stage) and says in
        plain words how they compare, with “inside”, “more”, “less” or “the same”. It does not say “close enough” or “good”, because there is no accepted range for how closely such numbers should agree. Where a source states an error bar, the table says whether a difference is smaller than it.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the numbers worked out here beside the numbers the pages state</p>
      <ResultsTable
        minWidth={820}
        head={['What we compare', 'Worked out here, or stated', 'Set beside', 'How to read it']}
        rows={[
          [
            `The temperature of the sky’s afterglow used on this page${tag1}`,
            `${kelvinText(AFTERGLOW_K)} (rounded)`,
            `Fixsen 2009, COBE’s FIRAS: ${FIXSEN_K.value} ± ${FIXSEN_K.uncertainty} K (measured)`,
            `${cap(row('usedVsFixsen').comparison)}: ${row('usedVsFixsen').ratio.toFixed(5)} times. The difference, ${diff(AFTERGLOW_K)} K, is ${withinFixsen(AFTERGLOW_K)} Fixsen’s quoted uncertainty, ${FIXSEN_K.uncertainty} K.`,
          ],
          [
            'ESA’s figure for the same temperature',
            `${kelvinText(ESA_AFTERGLOW_K)} (stated)`,
            `Fixsen: ${FIXSEN_K.value} ± ${FIXSEN_K.uncertainty} K`,
            `${cap(row('esaVsFixsen').comparison)}: ${row('esaVsFixsen').ratio.toFixed(5)} times. The difference, ${diff(ESA_AFTERGLOW_K)} K, is ${withinFixsen(ESA_AFTERGLOW_K)} Fixsen’s quoted uncertainty. Two figures are in use; this page uses ${kelvinText(AFTERGLOW_K)}.`,
          ],
          [
            `The wavelength at which a glow at ${kelvinText(AFTERGLOW_K)} is brightest`,
            `${wavelengthText(n.peakWavelengthMm)} (Wien’s law)`,
            'ESA: the waves are “roughly 1 millimetre”',
            `${cap(row('peakVsEsa').comparison)}: ${row('peakVsEsa').ratio.toFixed(2)} times. ESA’s figure is rounded, so this checks that both are about a millimetre; it is not a test.`,
          ],
          [
            'The same wavelength, beside the waves that HFI looks at',
            `${wavelengthText(n.peakWavelengthMm)}`,
            `HFI: ${HFI_RANGE_MM.max} to ${HFI_RANGE_MM.min} mm (ESA)`,
            `${cap(hfi.place === 'hfi' ? 'inside' : 'not inside')}: ${hfi.ratioToLongest.toFixed(2)} times the longest wavelength HFI looks at, and ${hfi.ratioToShortest.toFixed(1)} times the shortest.`,
          ],
          [
            `HFI’s detectors, ${kelvinText(HFI_DETECTOR_K)}, beside the sky’s ${kelvinText(AFTERGLOW_K)}${tag2}`,
            `${kelvinText(HFI_DETECTOR_K)} (ESA)`,
            `the sky’s afterglow: ${kelvinText(AFTERGLOW_K)}`,
            `${cap(row('detectorVsSky').comparison)}: ${n.detectorTimesColder.toFixed(1)} times colder than the sky (worked out here).`,
          ],
          [
            'HFI’s detectors, beside the Planck wiki’s figure for the stage',
            `${kelvinText(HFI_DETECTOR_K)} (ESA)`,
            `the Planck Legacy Archive wiki: close to 101 mK, which is ${kelvinText(HFI_STAGE_PLA_K)}`,
            `${cap(row('detectorVsPla').comparison)}: ${row('detectorVsPla').ratio.toFixed(2)} times. ESA’s ${kelvinText(HFI_DETECTOR_K)} is the rounded figure.`,
          ],
          [
            'How many times hotter the glow was when it was set free',
            `${withCommas(n.stretch)} times (${withCommas(3000)} K ÷ ${AFTERGLOW_K} K)`,
            'NASA LAMBDA: redshift z ~ 1100, so 1 + z = 1,101',
            `${cap(row('stretchVsLambda').comparison)}: ${row('stretchVsLambda').ratio.toFixed(4)} times. Both are rounded (ESA’s 3,000 K, LAMBDA’s “~1100”), so they agree to the figures given.`,
          ],
          [
            'The tiny differences from place to place in the sky, 1 part in 100,000',
            `${fluctuationMicroK().toFixed(0)} micro-kelvin (worked out here)`,
            'ESA: Planck could measure “temperature variations in the sky of millionths of a degree”',
            'Not compared: ESA gives no number for the sensitivity, only “millionths of a degree”.',
          ],
          [
            'How long HFI’s coolant lasted',
            `${HFI_COOLDOWN_MONTHS.actual} months (Planck wiki)`,
            `the nominal ${HFI_COOLDOWN_MONTHS.nominal} months (Planck wiki)`,
            `${cap(row('coolantLife').comparison)}: ${row('coolantLife').ratio.toFixed(1)} times as long.`,
          ],
          ...stages.map((s) => [
            `The glow of a body at ${kelvinText(s.kelvin)} (${s.id === 'lfi' ? 'the temperature of LFI, which is not a heat sensor: see the note' : s.short}), beside the sky’s, at ${wavelengthText(n.peakWavelengthMm)}`,
            glowText(s.times),
            'the sky’s own glow, which is 1',
            `${cap(s.times > 1 ? 'more' : s.times < 1 ? 'less' : 'the same')}: ${ratioText(s.times)} times.${s.id === 'hfi' ? ' So small that it is nothing at all in practice.' : ''}`,
          ]),
        ]}
      />
      <p style={{ margin: '0.25rem 0 0', fontSize: '0.75rem', color: 'var(--text-muted)' }}>On a narrow screen, slide the table sideways to see all its columns.</p>
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the main numbers of this chapter, each set beside a number that a page states, or beside a reference such as the sky’s own glow. The first column says what is being compared. “Inside”, “more” and “less” say how the first number stands to the second. The last five rows are a simplified illustration worked out on this page with Planck’s law, not a number that any page states.',
          },
          {
            label: 'What it means',
            text: (
              <>
                The sky’s afterglow is at {kelvinText(AFTERGLOW_K)}. Fixsen’s measurement is {FIXSEN_K.value} ± {FIXSEN_K.uncertainty} K and ESA’s quote is {kelvinText(ESA_AFTERGLOW_K)}; both differ from this page’s figure by less than the error bar. A glow that cold is brightest at {wavelengthText(n.peakWavelengthMm)}, inside the range of Planck’s High Frequency Instrument, where ESA says only “roughly 1 millimetre”. HFI’s detectors, at {kelvinText(HFI_DETECTOR_K)},
                are about {Math.round(n.detectorTimesColder)} times colder than the sky itself. The glow was about {withCommas(n.stretch)} times hotter when it was set free, which agrees with LAMBDA’s redshift. The tiny differences Planck measured are about {fluctuationMicroK().toFixed(0)} micro-kelvin, 1 part in 100,000 of the whole. In the illustration, a body at {kelvinText(warm.kelvin)} glows {withCommas(warm.times)} times as brightly as the sky at the afterglow’s
                brightest wavelength, a body at {kelvinText(lfi.kelvin)} {withCommas(lfi.times)} times, a body at {kelvinText(fourK.kelvin)} {fourK.times.toFixed(1)} times, and a body at {kelvinText(hfiStage.kelvin)} essentially nothing: {ratioText(hfiStage.times)} times.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the table ties the chapter’s two ideas together. A glow of a few kelvin gives off waves about a millimetre long, which is what Planck’s instruments were built to see, and a detector that senses heat has to be far colder than the sky’s glow, or its own glow would be brighter than the thing it is trying to measure. Where a number could be checked against another source, as the temperature and the redshift were, it was.',
          },
          {
            label: 'How sure the numbers are',
            text: `the temperature is a measurement, and two figures for it are in use that agree to within its error bar. The brightest wavelength is worked out from a standard law with an exact constant, so it is as sure as the temperature, and ESA’s “roughly 1 millimetre” agrees with it. The detector temperature is ESA’s own (the Planck wiki’s 101 mK is the same stage, more exactly). The glow comparisons are a simplified picture of why a detector must be colder than the sky; they say nothing about why exactly ${kelvinText(HFI_DETECTOR_K)} was needed, or about Planck’s real detector noise. The 27 micro-kelvin is this page’s own sum from ESA’s rounded “1 part in 100,000”. The glow comparison is for a detector that senses heat, like HFI’s bolometers. LFI ran at ${kelvinText(20)}, warmer than the sky, because its receivers are radio receivers that work differently; no page read says how they cope with their own glow, so this page does not say, and the 20 K row is only the temperature, not a claim about LFI.`,
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. Your trial values beside the starting values (it follows the settings in Part 2)</p>
      <ResultsTable
        minWidth={820}
        head={['Your setting', 'Your number', 'The starting value (the pictures above)', 'How yours compares']}
        rows={[
          [
            'The temperature of your glow',
            kelvinText(glowK),
            `${kelvinText(PART_TWO_DEFAULTS.glowK)}, the sky’s afterglow`,
            `${cap(trial.glowK.comparison)}${trial.glowK.comparison === 'the same' ? '.' : `: ${ratioText(trial.glowK.ratio)} times.`}`,
          ],
          [
            'The wavelength at which your glow is brightest',
            wavelengthText(trial.peakMm.value),
            wavelengthText(trial.peakMm.start),
            `${cap(trial.peakMm.comparison)}${trial.peakMm.comparison === 'the same' ? '.' : `: ${ratioText(trial.peakMm.ratio)} times.`}`,
          ],
          [
            'Where Planck’s instruments cover that wavelength',
            cap(placeText(trial.place)),
            cap(placeText(trial.startPlace)),
            trial.place === trial.startPlace ? 'The same.' : 'Not the same.',
          ],
          [
            'The temperature of your detector',
            kelvinText(detectorK),
            `${kelvinText(PART_TWO_DEFAULTS.detectorK)}, HFI’s detectors`,
            `${cap(trial.detectorK.comparison)}${trial.detectorK.comparison === 'the same' ? '.' : `: ${ratioText(trial.detectorK.ratio)} times.`}`,
          ],
          [
            `Its glow beside the sky’s, at ${wavelengthText(n.peakWavelengthMm)}`,
            glowText(trial.glow.value),
            glowText(trial.glow.start),
            `${cap(trial.glow.comparison)}${trial.glow.comparison === 'the same' ? '.' : `: ${ratioText(trial.glow.ratio)} times.`}`,
          ],
          [
            'How many times colder than the sky it is',
            trial.colder.value >= 1 ? `${ratioText(trial.colder.value)} times colder` : `${ratioText(1 / trial.colder.value)} times hotter`,
            `${ratioText(trial.colder.start)} times colder`,
            `${cap(trial.colder.comparison)}${trial.colder.comparison === 'the same' ? '.' : `: ${ratioText(trial.colder.ratio)} times.`}`,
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
                These are trial values: they do not say that any real glow, or any real detector, is like this.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the table shows which quantity follows which. The brightest wavelength goes down as the glow’s temperature goes up, in the same proportion. A detector’s own glow goes up steeply as its temperature goes up, and the number of times colder than the sky goes the other way. That is the whole of the two laws this chapter uses.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every number here comes from the same two laws as Table 1, with the same limits: Wien’s law is exact for a perfect glow, and the glow comparison is a simplified picture, not a model of Planck’s detectors. A temperature other than a real case is imagined for the question.',
          },
        ]}
      />

      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        Table 1 is the real numbers: it does not change with your guesses or with the settings in Part 2. Table 2 changes with the settings in Part 2 only.
      </p>
    </div>
  )
}
