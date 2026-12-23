import type { ReactNode } from 'react'
import {
  checkUpRows,
  DATA,
  FIELD_CHOICES,
  fourTelescopes,
  HUBBLE_IR,
  hubbleCameraFieldDeg2,
  hubbleIrFieldDeg2,
  MIRROR,
  NASA_FIELD,
  PIXEL_CHOICES,
  romanNumbers,
  trialComparison,
  trialReadout,
  WFI,
  WIDE_SURVEY_INFOGRAPHIC,
  wideSurveyMoons,
  type FieldChoiceId,
  type PixelChoiceId,
  type RomanCheckUpRow,
  type TrialRomanValue,
} from '../physics/romanChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'
import type { RomanTrialState } from './RomanChapterPartTwo'

// Our Eyes in Space, Chapter 8 (Roman): Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. Tables 1 and 2 are the real numbers and never change with the learner's guesses or with Part 2's settings; Table 3 follows
// Part 2's trial values and says so (and reads "the same" while all three settings are on their starting values). The wording is Claude's DRAFT of 2026-12-23, for the owner's approval line by line (CLAUDE.md §28.1).
// The guesses are shown as guesses only, never as matched or right (CLAUDE.md §12, §13). The check-up's readings are "more", "less" or "the same", never a cut-off.

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const sig = (x: number, digits = 4) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })
const count = (x: number) => (x >= 100 ? Math.round(x) : Number(x.toPrecision(3))).toLocaleString('en-US', { maximumFractionDigits: 3 })
const times = (r: number) => `${sig(r, 4)} times`
const reading = (c: { comparison: string; ratio: number }) => `${cap(c.comparison)}${c.comparison === 'the same' ? '.' : `: ${times(c.ratio)}.`}`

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

export function RomanChapterResults({ fieldGuess, pixelGuess, trial }: { fieldGuess: FieldChoiceId | null; pixelGuess: PixelChoiceId | null; trial: RomanTrialState }) {
  const n = romanNumbers()
  const rows = checkUpRows()
  const row = (id: RomanCheckUpRow['id']) => rows.find((r) => r.id === id)!
  const moons = wideSurveyMoons()
  const four = fourTelescopes()
  const f = (id: string) => four.find((x) => x.id === id)!
  const fieldLabel = fieldGuess !== null ? lowerFirst(FIELD_CHOICES.find((c) => c.id === fieldGuess)!.label) : ''
  const pixelLabel = pixelGuess !== null ? lowerFirst(PIXEL_CHOICES.find((c) => c.id === pixelGuess)!.label) : ''
  const tagField = fieldGuess !== null ? ` [your guess for Prediction 1: ${fieldLabel}]` : ''
  const tagPixels = pixelGuess !== null ? ` [your guess for Prediction 2: ${pixelLabel}]` : ''
  const c = trial.camera
  const t = trialComparison(c)
  const r = trialReadout(c)
  const start = trialReadout({ detectors: WFI.detectors, pixelsPerSide: WFI.pixelsPerSide, pixelScaleArcsec: WFI.pixelScaleArcsec })
  const hubbleIrDeg2 = hubbleIrFieldDeg2()

  const changed: string[] = []
  if (t.detectors.comparison !== 'the same') changed.push(`${c.detectors} detectors instead of ${WFI.detectors}, which is ${times(t.detectors.ratio)} as many`)
  if (t.pixelsPerSide.comparison !== 'the same') changed.push(`${c.pixelsPerSide.toLocaleString('en-US')} pixels along a side instead of ${WFI.pixelsPerSide.toLocaleString('en-US')}, which is ${times(t.pixelsPerSide.ratio)} as many`)
  if (t.pixelScaleArcsec.comparison !== 'the same') changed.push(`${sig(c.pixelScaleArcsec, 3)} arcsecond for one pixel instead of ${WFI.pixelScaleArcsec}, which is ${times(t.pixelScaleArcsec.ratio)} as much`)
  const trialParagraph = t.allStart ? (
    <>
      All three settings are on their starting values (Roman’s camera: {WFI.detectors} detectors of {WFI.pixelsPerSide.toLocaleString('en-US')} pixels along a side, {WFI.pixelScaleArcsec} arcsecond for one pixel), so every row of Table 3 reads “the same”. Change a setting in Part 2 and the rows that depend on it will move.
    </>
  ) : (
    <>
      You changed: {changed.join('; ')}. Your camera has {r.pixels.toLocaleString('en-US')} pixels, which is {times(t.pixels.ratio)} Roman’s. Its field is {sig(r.fieldDeg2, 4)} square degrees, which is {times(t.fieldDeg2.ratio)} Roman’s {sig(start.fieldDeg2, 4)}: the field follows the number of detectors, the square of the pixels along a side and the square of the pixel’s size, so {t.detectors.comparison === 'the same' ? '' : `the detectors count ${times(t.detectors.ratio)}, `}
      {t.pixelsPerSide.comparison === 'the same' ? '' : `the pixels along a side count ${times(t.pixelsPerSide.ratio)} twice over (${times(t.pixelsPerSide.ratio ** 2)}), `}
      {t.pixelScaleArcsec.comparison === 'the same' ? '' : `the pixel’s size counts ${times(t.pixelScaleArcsec.ratio)} twice over (${times(t.pixelScaleArcsec.ratio ** 2)}), `}
      and they multiply. It holds {count(r.hubblePictures)} Hubble infrared pictures against Roman’s {count(start.hubblePictures)}. The pixels do not depend on the pixel’s size, and the field does. Table 1 and Table 2 do not depend on your settings, so every check in them still holds.{' '}
    </>
  )

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }} data-testid="roman-results">
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in three tables, each with a short guide. Tables 1 and 2 are the real numbers, so they never change with your guesses or with the settings in Part 2. Table 3 follows the settings you chose in Part 2, and nothing else.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026).</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Measured or stated:</strong> Roman’s {WFI.detectors} detectors of {WFI.pixelsPerSide.toLocaleString('en-US')} × {WFI.pixelsPerSide.toLocaleString('en-US')} pixels, {WFI.pixelScaleArcsec} arcsecond for one pixel, and its field of {WFI.activeFieldDeg2} square degrees (NASA); Hubble’s infrared camera’s {HUBBLE_IR.widthArcsec}″ × {HUBBLE_IR.heightArcsec}″ field and 1,014 × 1,014 pixels (STScI); Webb’s NIRCam fields (NASA); Euclid’s picture (ESA); the mirrors’ sizes and masses (NASA); and NASA’s own statements of how the cameras compare.
          </li>
          <li>
            <strong>Worked out on this page, not stated by any official page in this form:</strong> every pixel count (the sum of detectors × pixels × pixels), every ratio of fields and of pixels, the area of Hubble’s camera from its pixels, and every count of Hubble pictures and full Moons.
          </li>
          <li>
            <strong>Pages disagree or round:</strong> the number of pixels (NASA says 300 megapixels, JPL and one FAQ 288), Hubble’s pixel size (0.13″ is rounded), NASA’s statements of the field comparison (“at least 100 times”, “≈200×”, “roughly 100 times” the area of two other cameras), the survey areas, and several of the telescopes’ ranges and heights. This page shows the figures and takes no side.
          </li>
          <li>
            <strong>Not found on any page read:</strong> the number of pixels of Webb’s NIRCam, an official current cost, and a NASA page that states the ratio of 218 in that form. This page says nothing about them beyond saying so.
          </li>
          <li>
            <strong>Not checked:</strong> the pages were read through a tool that summarises pages, so exact wording should be checked on the pages.
          </li>
        </ul>
      </div>

      <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Your predictions, beside the results.</strong> These are your guesses, shown again so that you can find the real numbers for each. They are not marked here.
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Prediction 1</strong> (how many of Hubble’s infrared pictures fit in one of Roman’s): you guessed <strong>{fieldGuess !== null ? fieldLabel : '…'}</strong>. The real number is in Table 1, in the first row, “How many times larger Roman’s field is than Hubble’s infrared field”.
          </li>
          <li>
            <strong>Prediction 2</strong> (how many times more pixels Roman’s camera has): you guessed <strong>{pixelGuess !== null ? pixelLabel : '…'}</strong>. The real number is in Table 1, in the row “Roman’s pixels”.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets numbers worked out on this page beside numbers that a page states, or beside the same number worked out a second way, and says in plain words how they compare, with “more”, “less” or “the same”. It does not say “good” or “enough”, because there is no accepted range for how far such numbers should agree.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the numbers worked out here beside the numbers the pages state</p>
      <ResultsTable
        minWidth={900}
        head={['What we compare', 'Worked out here', 'Set beside', 'How to read it']}
        rows={[
          [
            `How many times larger Roman’s field is than Hubble’s infrared field${tagField}`,
            `${sig(row('fieldVs200').value, 4)} times (${WFI.activeFieldDeg2} ÷ ${hubbleIrDeg2.toFixed(5)})`,
            <>
              NASA’s technical sheet: “≈{NASA_FIELD.technicalTimes}× larger than Hubble’s WFC3-IR camera”.
              <br />
              NASA, “Roman and Hubble”: pictures “at least {NASA_FIELD.headlineTimes} times larger”.
            </>,
            <>
              Against ≈{NASA_FIELD.technicalTimes}: {reading(row('fieldVs200'))} Against “at least {NASA_FIELD.headlineTimes}”: {reading(row('fieldVs100'))} “At least” is a lower limit, so a larger number is what it says.
            </>,
          ],
          [
            'The same number, by NASA’s count of pointings (432 for Hubble and 2 for Roman)',
            `${sig(row('fieldVsAndromeda').value, 4)} times`,
            `${NASA_FIELD.andromeda.hubblePointings} ÷ ${NASA_FIELD.andromeda.romanPointings} = ${row('fieldVsAndromeda').reference} Hubble pictures for one Roman picture (NASA, “Roman and Hubble”)`,
            `${reading(row('fieldVsAndromeda'))} A second route to the same idea. NASA’s counts are whole pointings, so they are rounded.`,
          ],
          [
            `Roman’s pixels${tagPixels}`,
            `${row('pixelsVsNasa').value.toLocaleString('en-US')} (${WFI.detectors} × ${WFI.pixelsPerSide.toLocaleString('en-US')} × ${WFI.pixelsPerSide.toLocaleString('en-US')})`,
            `NASA: “${WFI.megapixelsNasa} megapixels”; JPL and one NASA FAQ: “${WFI.megapixelsJpl}-megapixel”`,
            <>
              Against 300: {reading(row('pixelsVsNasa'))} Against 288: {reading(row('pixelsVsJpl'))} NASA’s and JPL’s are rounded figures.
            </>,
          ],
          [
            'Roman’s field, from its pixels and the size of one pixel',
            `${sig(row('fieldFromPixels').value, 5)} square degrees (${WFI.detectors} × ${WFI.pixelsPerSide.toLocaleString('en-US')}² × ${WFI.pixelScaleArcsec}² ÷ 12,960,000)`,
            `NASA: “${WFI.activeFieldDeg2} deg², excluding gaps”`,
            `${reading(row('fieldFromPixels'))} The pixel size 0.11″ is rounded, which is enough for the small difference.`,
          ],
          [
            'Hubble’s infrared field, from its pixels and the rounded size of one pixel (0.13″)',
            `${sig(row('hubbleFieldFromPixels').value, 5)} square arcseconds (1,014² × 0.13²)`,
            `STScI: ${HUBBLE_IR.widthArcsec}″ × ${HUBBLE_IR.heightArcsec}″ = ${(HUBBLE_IR.widthArcsec * HUBBLE_IR.heightArcsec).toLocaleString('en-US')} square arcseconds`,
            `${reading(row('hubbleFieldFromPixels'))} The pixel’s size is rounded to 0.13″, so the field worked out from it is a little larger. This is why the chapter uses the stated field for the ratio.`,
          ],
          [
            'Roman’s field over the two modules of Webb’s NIRCam together',
            `${sig(row('nircamVs100').value, 4)} times`,
            'STScI: “roughly 100 times the area covered by HST/ACS or JWST/NIRCam”',
            `${reading(row('nircamVs100'))} STScI’s “roughly” is a round number.`,
          ],
          [
            'Roman’s mirror’s mass as a fraction of Hubble’s mirror’s',
            `${sig(row('mirrorFraction').value, 4)} (${MIRROR.romanKg} kg ÷ ${MIRROR.hubbleKg} kg)`,
            'NASA: “less than one-fourth the weight” (0.25)',
            `${reading(row('mirrorFraction'))} NASA says “less than”, and it is.`,
          ],
          [
            'Roman’s data in a day, from the technical sheet’s 11 terabits',
            `${sig(row('dataBits').value, 4)} terabytes (${DATA.tbitPerDay} ÷ 8)`,
            `NASA’s launch release: “${DATA.nasaTbPerDay} terabytes of data every day”`,
            `${reading(row('dataBits'))} NASA’s 1.4 is a rounded figure.`,
          ],
          [
            `The wide survey’s area on NASA’s infographic (${WIDE_SURVEY_INFOGRAPHIC.areaDeg2.toLocaleString('en-US')} square degrees) as a share of the whole sky`,
            `${sig(row('surveyShare').value, 4)} percent; ${Math.round(moons.value).toLocaleString('en-US')} full Moons`,
            `NASA’s infographic: “${WIDE_SURVEY_INFOGRAPHIC.percentOfSky}% of sky” and “${WIDE_SURVEY_INFOGRAPHIC.moons.toLocaleString('en-US')} full Moons”`,
            `Share: ${reading(row('surveyShare'))} Moons: ${reading(moons)} NASA’s are rounded figures.`,
          ],
        ]}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'nine rows, each a number worked out on this page, set beside a number that a page states or beside the same number worked out a second way. The first column says what is compared. “More”, “less” and “the same” say how the second column stands to the third, with no cut-off. Two of the rows hold the numbers that your two guesses were about, and they carry your guess as a tag.',
          },
          {
            label: 'What it means',
            text: (
              <>
                Roman’s picture holds {sig(n.fieldRatio, 4)} Hubble infrared pictures by the stated fields, which is a little more than NASA’s “≈{NASA_FIELD.technicalTimes}” and well above NASA’s lower limit, “at least {NASA_FIELD.headlineTimes}”; NASA’s own count of pointings gives {row('fieldVsAndromeda').reference}. Roman has {n.romanPixels.toLocaleString('en-US')} pixels, a little more than the {WFI.megapixelsNasa} or {WFI.megapixelsJpl} megapixels that NASA and JPL round it to. Every “more” here is small beside the numbers themselves, and some come from rounding: the pages round to 300, 288, 200, 100 or 1.4, and this page does not.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the chapter’s sums rest on two cameras’ stated numbers. These rows show that the same fields and pixels, worked two ways, give numbers that agree to within the pages’ own rounding, so the ratios in Pictures 1 and 2 are not a quirk of one source. A daily-life comparison, this page’s own: two people measuring the same room with a tape and with their steps will not get exactly the same answer, and the check is that the two answers tell the same story.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the stated fields and pixel counts are the pages’. The ratios and sums are this page’s own. The weak link is Hubble’s side of the comparison: its field is STScI’s stated 136″ × 123″, but its pixel size 0.13″ is rounded, which is why the pixel count and the field give a slightly different area (row 5). NASA’s statements of the comparison are of three kinds (“≈200×”, “at least 100” and “roughly 100” for two other cameras) and they measure slightly different things; this page shows them all and takes no side.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. The four big space telescopes of this group: their mirrors, main cameras and fields</p>
      <ResultsTable
        minWidth={1000}
        head={['', 'Launched', 'Mirror', 'Light it sees', 'Orbit', 'Main camera’s field', 'Main camera’s pixels', 'Field as a multiple of Hubble’s infrared field']}
        rows={[
          [
            'Hubble',
            '24 April 1990 (NASA)',
            `${f('hubble').mirrorM} m`,
            'about 0.1 to 2.5 micrometres (NASA’s pages give 0.1–2.5, 0.1–2.4 and 0.2–1.7)',
            'about 483 km above Earth (NASA’s Webb page says 560 km)',
            `WFC3 infrared camera: ${HUBBLE_IR.widthArcsec}″ × ${HUBBLE_IR.heightArcsec}″ = ${sig(f('hubble').fieldDeg2, 4)} square degrees (STScI). Its other cameras see more: UVIS ${sig(hubbleCameraFieldDeg2('uvis'), 3)}, ACS ${sig(hubbleCameraFieldDeg2('acs'), 3)}.`,
            `${f('hubble').pixels!.toLocaleString('en-US')} (1,014 × 1,014; this page’s sum)`,
            'The starting point: 1.',
          ],
          [
            'Webb',
            '25 December 2021 (NASA)',
            `${f('webb').mirrorM} m`,
            '0.6 to 28.5 micrometres (NASA)',
            'L2',
            `NIRCam: two modules, each 2.2′ × 2.2′, together ${sig(f('webb').fieldDeg2, 4)} square degrees (NASA; this page’s sum)`,
            'not found on any page read',
            times(f('webb').fieldOverHubble),
          ],
          [
            'Euclid',
            '1 July 2023 (ESA)',
            `${f('euclid').mirrorM} m`,
            '0.55 to 2.0 micrometres (ESA)',
            'L2',
            `one picture: ${f('euclid').fieldDeg2} square degrees (ESA; ESA’s pages for the two cameras give about 0.55)`,
            `about ${Math.round(f('euclid').pixels! / 1e6).toLocaleString('en-US')} million (the visible camera’s about 600 million plus the infrared camera’s 16 × 2,040²; this page’s sum)`,
            times(f('euclid').fieldOverHubble),
          ],
          [
            'Roman',
            '30 August 2026 (NASA)',
            `${f('roman').mirrorM} m`,
            `${WFI.band.fromUm} to ${WFI.band.toUm} micrometres (NASA)`,
            'L2',
            `Wide Field Instrument: ${WFI.activeFieldDeg2} square degrees (NASA)`,
            `${f('roman').pixels!.toLocaleString('en-US')} (${WFI.detectors} × 4,096²; this page’s sum)`,
            times(f('roman').fieldOverHubble),
          ],
        ]}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the four large space telescopes of this group side by side: when each was launched, how wide its mirror is, what light it sees, where it flies, and its main camera’s field and pixels. The last column divides each camera’s field by Hubble’s infrared camera’s field, so that the four can be compared on one scale. “Main camera” means the camera that each chapter looked at, which for Webb is the near-infrared camera, NIRCam, and for Euclid the whole of one picture.',
          },
          {
            label: 'What it means',
            text: (
              <>
                Roman’s mirror, {f('roman').mirrorM} metres, is the same as Hubble’s and smaller than Webb’s {f('webb').mirrorM}. Its main camera’s field, {WFI.activeFieldDeg2} square degrees, is {sig(f('roman').fieldOverHubble, 4)} times Hubble’s infrared camera’s, {sig(f('roman').fieldOverHubble / f('webb').fieldOverHubble, 3)} times Webb’s two NIRCam modules together, and {sig(f('roman').fieldDeg2 / f('euclid').fieldDeg2, 2)} times Euclid’s {f('euclid').fieldDeg2}. In order of field, Euclid’s picture is the widest, then Roman’s, then Webb’s, then Hubble’s. In pixels, Roman’s camera has {sig(f('roman').pixels! / f('hubble').pixels!, 4)} times Hubble’s infrared camera’s.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'a telescope’s mirror and its camera are separate choices. The table shows the four choices made across the group: a big mirror with a small field (Webb), a medium mirror with a wide field (Roman, Euclid) and the first of them all (Hubble). It is a map of the group, and it is what the closing chapter of the group will build on.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every entry is a page’s figure except the pixel sums and the last column, which are this page’s own. The pages disagree in places: Hubble’s range of light and its height, and Euclid’s field (0.5, or about 0.55 by the two cameras’ pages). “Main camera’s field” compares four different cameras, so it is a comparison of choices and not of overall quality. No page read gives the number of NIRCam’s pixels.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 3. Your trial camera beside Roman’s camera (it follows the settings in Part 2)</p>
      <ResultsTable
        minWidth={820}
        head={['Your setting', 'Your number', 'The starting value (Roman’s camera)', 'How yours compares']}
        rows={(
          [
            ['Detectors', String(c.detectors), String(WFI.detectors), t.detectors],
            ['Pixels along one side of a detector', c.pixelsPerSide.toLocaleString('en-US'), WFI.pixelsPerSide.toLocaleString('en-US'), t.pixelsPerSide],
            ['Sky covered by one pixel', `${sig(c.pixelScaleArcsec, 3)} arcsecond`, `${WFI.pixelScaleArcsec} arcsecond`, t.pixelScaleArcsec],
            ['Pixels in all', r.pixels.toLocaleString('en-US'), start.pixels.toLocaleString('en-US'), t.pixels],
            ['Field of view (square degrees)', sig(r.fieldDeg2, 4), sig(start.fieldDeg2, 4), t.fieldDeg2],
            ['Hubble infrared pictures it holds', count(r.hubblePictures), count(start.hubblePictures), t.hubblePictures],
          ] as [string, string, string, TrialRomanValue][]
        ).map(([label, yours, startText, v]) => [label, yours, startText, reading(v)])}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'your own trial values from Part 2, each set beside the starting value that the pictures above use (Roman’s camera). It follows your three settings and nothing else: not your guesses, and not Tables 1 and 2. While all three settings are on their starting values, every row says “the same”, so change a setting to see it move.',
          },
          {
            label: 'What your numbers show',
            text: (
              <>
                {trialParagraph}
                These are trial values: they do not say that any real camera is like this.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the table shows which quantity follows which. The number of pixels follows the detectors and the pixels along a side, and does not depend on the size of one pixel. The field follows all three, and it grows with the square of the pixels along a side and with the square of the pixel’s size. So a camera can have the same pixels and a different field, if its pixels cover different amounts of sky.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every number comes from the same sums as Tables 1 and 2. A camera other than the ones the pages give is imagined for the question, and the sums assume that the detectors fit together without gaps; the real camera has small gaps, which NASA’s field leaves out.',
          },
        ]}
      />

      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        Tables 1 and 2 are the real numbers: they do not change with your guesses or with the settings in Part 2. Table 3 changes with the settings in Part 2 only.
      </p>
    </div>
  )
}
