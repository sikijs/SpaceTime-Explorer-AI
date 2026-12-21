import type { ReactNode } from 'react'
import {
  checkUp,
  hubbleNumbers,
  LIGHT_CHOICES,
  mirrorTable,
  PUPIL_DARK_ADAPTED_M,
  SHARPNESS_CHOICES,
  TABLE_WAVELENGTH_M,
  widthAtDistanceMm,
  NASA_DIME_DISTANCE_KM,
  NASA_HUBBLE_RESOLUTION_ARCSEC,
  type CheckUpRow,
  type LightChoiceId,
  type SharpnessChoiceId,
} from '../physics/hubbleChapter'
import { wavelengthText, widthText, withCommas } from './HubbleChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 1 (Hubble): Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. The tables are the real numbers and never change with the learner's guesses or with Part 2's settings. The wording is
// Claude's DRAFT of 2026-12-21, for the owner's approval line by line (CLAUDE.md §28.1). The tables set out two places where NASA's own figures do not match arithmetic (the 40,000 and the coin comparison) and take no side
// on why; what is known and not known is left to the tutor (CLAUDE.md §12, §13). The guesses are shown as guesses only, never as matched or right. The check-up's references are NASA's stated numbers and the pupil used,
// so its readings are "more", "less" or "the same", never a cut-off such as "close enough".

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const arc = (v: number) => (v < 0.1 ? Number(v.toPrecision(3)) : Number(v.toFixed(2)))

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

export function HubbleChapterResults({ lightGuess, sharpGuess }: { lightGuess: LightChoiceId | null; sharpGuess: SharpnessChoiceId | null }) {
  const n = hubbleNumbers()
  const rows = checkUp()
  const row = (id: CheckUpRow['id']) => rows.find((r) => r.id === id)!
  const mirrors = mirrorTable()
  const lightLabel = lightGuess !== null ? LIGHT_CHOICES.find((c) => c.id === lightGuess)!.label.toLowerCase() : ''
  const sharpLabel = sharpGuess !== null ? SHARPNESS_CHOICES.find((c) => c.id === sharpGuess)!.label.toLowerCase() : ''
  const tag1 = lightGuess !== null ? ` [your guess for Prediction 1: ${lightLabel}]` : ''
  const tag2 = sharpGuess !== null ? ` [your guess for Prediction 2: ${sharpLabel}]` : ''
  const coinMm = widthAtDistanceMm(NASA_HUBBLE_RESOLUTION_ARCSEC, NASA_DIME_DISTANCE_KM)
  const hubble = mirrors.find((m) => m.id === 'hubble')!
  const webb = mirrors.find((m) => m.id === 'webb')!
  const euclid = mirrors.find((m) => m.id === 'euclid')!
  const tess = mirrors.find((m) => m.id === 'tess')!

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }}>
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in two tables, each with a short guide. These tables are the real numbers, so they never change with your guesses or with the settings in Part 2.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026).</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Stated, not worked out:</strong> NASA’s pages state the number 40,000 times an eye, the 0.05 arcsecond, the ACS camera’s 0.08 and the ground’s 0.8. The pages read for this chapter do not show how they were worked out.
          </li>
          <li>
            <strong>Two of NASA’s figures do not match simple arithmetic:</strong> the 40,000 (the area rule gives {withCommas(n.lightRatio)} with a 7 millimetre pupil) and a comparison of 0.05 arcsecond with a dime seen from 138 kilometres. This page does not know why. It shows both numbers and takes no side.
          </li>
          <li>
            <strong>Three weaker sources:</strong> the pupil’s width comes from a university lecture (no NIH or NEI page was found), the formula for the smallest detail comes from a university textbook (no NASA, ESA, NOIRLab or ESO page states it), and the ground’s 0.8 arcsecond is one telescope’s figure from one 2004
            NASA page.
          </li>
          <li>
            <strong>Not checked:</strong> the pages were read through a tool that summarises pages, so the exact wording should be checked on the pages, and the dime’s size is common knowledge, not read on a page.
          </li>
        </ul>
      </div>

      <div style={{ marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Your predictions, beside the results.</strong> These are your guesses, shown again so that you can find the real numbers for each. They are not marked here.
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Prediction 1</strong> (how many times more light Hubble’s mirror gathers than an eye): you guessed <strong>{lightGuess !== null ? lightLabel : '…'}</strong>. The real numbers are in Table 1, in the first row.
          </li>
          <li>
            <strong>Prediction 2</strong> (how much finer a detail Hubble can separate than the ground): you guessed <strong>{sharpGuess !== null ? sharpLabel : '…'}</strong>. The real numbers are in Table 1, in the three rows that begin “How much finer Hubble is than the ground”.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets numbers worked out on this page beside numbers
        NASA’s pages state, and says in plain words how they compare, with “the same”, “more” or “less”. It does not say “close enough” or “good”, because there is no accepted range for how closely such numbers should agree. Table 2 follows neither your guesses nor your settings.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the numbers worked out here beside the numbers NASA states</p>
      <ResultsTable
        minWidth={720}
        head={['What we compare', 'Worked out here', 'Set beside', 'How to read it']}
        rows={[
          [
            `Light gathered by Hubble’s mirror, compared with an eye${tag1}`,
            `${withCommas(row('light').value)} times an eye (the area rule)`,
            `NASA’s page: ${withCommas(row('light').reference)} times an eye`,
            `${cap(row('light').comparison)}: ${row('light').ratio.toFixed(1)} times NASA’s number.`,
          ],
          [
            'The pupil that NASA’s number would need, by the same area rule',
            `${(row('pupil').value * 1000).toFixed(0)} mm across`,
            `the pupil used: ${(PUPIL_DARK_ADAPTED_M * 1000).toFixed(0)} mm (a university lecture)`,
            `${cap(row('pupil').comparison)}: ${row('pupil').ratio.toFixed(1)} times as wide as the pupil used.`,
          ],
          [
            'Hubble’s sharpest detail, from the diffraction limit (550 nm light)',
            `${n.diffractionArcsec.toFixed(4)} arcsecond`,
            `NASA’s page: ${n.nasaResolutionArcsec} arcsecond, in visible light`,
            `${cap(row('sharpVsNasa').comparison)}: ${row('sharpVsNasa').ratio.toFixed(2)} times NASA’s number.`,
          ],
          [
            'The same calculation',
            `${n.diffractionArcsec.toFixed(4)} arcsecond`,
            `NASA’s 2004 page: ${n.acsArcsec} arcsecond for the ACS camera, in theory`,
            `${cap(row('sharpVsAcs').comparison)}: ${row('sharpVsAcs').ratio.toFixed(2)} times that number.`,
          ],
          [
            `How much finer Hubble is than the ground: using the calculation${tag2}`,
            `${row('groundVsCalculated').ratio.toFixed(1)} times (${n.groundArcsec} ÷ ${n.diffractionArcsec.toFixed(4)})`,
            `the ground’s ${n.groundArcsec} arcsecond (NASA, 2004: one telescope)`,
            `The ground’s blur is ${row('groundVsCalculated').ratio.toFixed(1)} times coarser.`,
          ],
          [
            'How much finer Hubble is than the ground: using NASA’s 0.05',
            `${row('groundVsNasa').ratio.toFixed(0)} times (${n.groundArcsec} ÷ ${n.nasaResolutionArcsec})`,
            `the ground’s ${n.groundArcsec} arcsecond`,
            `The ground’s blur is ${row('groundVsNasa').ratio.toFixed(0)} times coarser.`,
          ],
          [
            'How much finer Hubble is than the ground: using the ACS’s 0.08',
            `${row('groundVsAcs').ratio.toFixed(0)} times (${n.groundArcsec} ÷ ${n.acsArcsec})`,
            `the ground’s ${n.groundArcsec} arcsecond`,
            `The ground’s blur is ${row('groundVsAcs').ratio.toFixed(0)} times coarser.`,
          ],
          [
            `What ${n.nasaResolutionArcsec} arcsecond is at ${NASA_DIME_DISTANCE_KM} km, by arithmetic`,
            `${coinMm.toFixed(0)} mm across`,
            'NASA’s page compares it with a dime (not used here)',
            'Not compared: see the note under this table.',
          ],
        ]}
      />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'the main numbers of this chapter, each set beside a number that NASA’s pages state, or beside the pupil that was used. The first column says what is being compared. “More” and “less” say how the first number stands to the second.',
          },
          {
            label: 'What it means',
            text: (
              <>
                The area rule gives {withCommas(n.lightRatio)} times an eye, and NASA’s page says {withCommas(n.lightRatioNasa)}: ours is {row('light').ratio.toFixed(1)} times NASA’s. For NASA’s number to follow from the same rule, the pupil would have to be {(row('pupil').value * 1000).toFixed(0)} mm across; a{' '}
                6 mm pupil would give {withCommas(Math.pow(2400 / 6, 2))} times and an 8 mm pupil {withCommas(Math.pow(2400 / 8, 2))}. For sharpness, the calculation gives {n.diffractionArcsec.toFixed(3)} arcsecond, {row('sharpVsNasa').ratio.toFixed(2)} times NASA’s {n.nasaResolutionArcsec} and{' '}
                {row('sharpVsAcs').ratio.toFixed(2)} times the ACS’s {n.acsArcsec}. The ground’s {n.groundArcsec} is {row('groundVsCalculated').ratio.toFixed(1)}, {row('groundVsNasa').ratio.toFixed(0)} or {row('groundVsAcs').ratio.toFixed(0)} times coarser, depending on which Hubble number you use. Last,{' '}
                {n.nasaResolutionArcsec} arcsecond at {NASA_DIME_DISTANCE_KM} km works out to about {coinMm.toFixed(0)} mm across, which is wider than a US dime, the comparison NASA’s page makes. This page does not use that comparison and cannot say why the two differ.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'two of the figures on NASA’s own pages do not match a simple calculation from the same pages’ other numbers. That is not a reason to distrust the telescope, and it does not say that NASA is wrong: a figure can use another definition. It is a reason to check a number against arithmetic before repeating it, and to say which number you are using. The tutor comes back to this.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the calculated numbers are exact arithmetic on the inputs, but the inputs are not equally firm: the mirror’s 2.4 m is NASA’s; the 7 mm pupil is from a lecture; the formula is a textbook’s; the ground’s 0.8 arcsecond is one telescope’s, from 2004. “Better than” is therefore approximate, and the three ratios in the middle rows show how much it depends on which Hubble number is used.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. Six openings side by side (it follows no control)</p>
      <ResultsTable
        minWidth={720}
        head={['Opening', 'Width', 'Light gathered, compared with a 7 mm pupil', `Sharpest detail it could tell apart, for light of ${wavelengthText(TABLE_WAVELENGTH_M)}`, 'How to read it']}
        rows={mirrors.map((m) => [
          m.name,
          widthText(m.diameterM),
          m.id === 'eye' ? '1 (the starting point)' : `${withCommas(m.lightVsEye)} times`,
          `${arc(m.diffractionAt1MicronArcsec)} arcsecond${m.diffractionAt1MicronArcsec === 1 ? '' : 's'}`,
          m.id === 'eye' ? 'The comparison for every other row.' : `About ${withCommas(m.lightVsEye)} times the eye’s light, and a sharpest detail of ${arc(m.diffractionAt1MicronArcsec)} arcsecond at that colour.`,
        ])}
      />
      <Note
        items={[
          {
            label: 'What it is',
            text: `the same two calculations, light gathered and sharpest detail, for six openings whose widths come from the telescopes’ own pages (and the eye’s from a lecture), all for light of ${wavelengthText(TABLE_WAVELENGTH_M)} so that they can be compared fairly. It follows neither your guesses nor Part 2’s settings.`,
          },
          {
            label: 'What it means',
            text: (
              <>
                Hubble ({widthText(hubble.diameterM)}) gathers about {withCommas(hubble.lightVsEye)} times an eye’s light, and Roman, with the same width, gathers the same. Webb ({widthText(webb.diameterM)}) gathers about {withCommas(webb.lightVsEye)} times, Euclid ({widthText(euclid.diameterM)}) about {withCommas(euclid.lightVsEye)}, and one of
                TESS’s cameras ({widthText(tess.diameterM)}) about {withCommas(tess.lightVsEye)}. At {wavelengthText(TABLE_WAVELENGTH_M)}, a wider opening can tell apart a finer detail: {arc(webb.diffractionAt1MicronArcsec)} arcsecond for Webb against {arc(hubble.diffractionAt1MicronArcsec)} for Hubble and {arc(tess.diffractionAt1MicronArcsec)} for one of TESS’s cameras.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'width decides both numbers at once: the wider the opening, the more light it gathers and the finer a detail it can tell apart, for the same colour of light. That is why the telescopes in this group differ so much in what they can do, and the next chapters take them one at a time.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the widths are as the pages state them (Roman’s is stated as the same as Hubble’s), and every row uses the same perfect-mirror rule, so none of them includes a real mirror’s flaws, its camera or the air. Each telescope looks at its own colours, so one wavelength, chosen only for fairness, is not what each of them actually uses.',
          },
        ]}
      />

      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        These tables are the real numbers. They do not change with your guesses or with the settings in Part 2. Those settings only change Drawing A.
      </p>
    </div>
  )
}
