import type { ReactNode } from 'react'
import {
  checkUp,
  GREEN_NM,
  HUBBLE_RANGE,
  JADES_GRAPHIC_BREAK_UM,
  JADES_GS_Z14_0,
  landingTable,
  LANDING_GALAXIES,
  LYMAN_ALPHA_NM,
  MOM_Z14,
  MOM_Z14_PAPER,
  trialComparison,
  WAVELENGTH_CHOICES,
  WEBB_PART_TWO_DEFAULTS,
  WEBB_RANGE,
  WEBB_TECH,
  webbNumbers,
  type CheckUpRow,
  type Landing,
  type WavelengthChoiceId,
} from '../physics/webbChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { kindOfLight } from './WebbChapterDrawings'
import { micrometreText } from './WebbChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 6 (Webb): Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. Tables 1 and 2 are the real numbers and never change with the learner's guesses or with Part 2's settings; Table 3 follows
// Part 2's trial values and says so (and reads "the same" while both settings are on their starting values). The wording is Claude's DRAFT of 2026-12-23, for the owner's approval line by line (CLAUDE.md §28.1). The guesses
// are shown as guesses only, never as matched or right (CLAUDE.md §12, §13). The check-up's readings are "more", "less" or "the same", never a cut-off such as "close enough".

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const sig = (x: number, digits = 4) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })
const nearOne = (r: number) => r.toFixed(4)
const nmText = (x: number) => Math.round(x).toLocaleString('en-US')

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

const landingCell = (l: Landing) => `${micrometreText(l.observedUm)} (${l.instruments.length === 0 ? 'no instrument' : l.instruments.map((i) => i.name).join(', ')})`

export function WebbChapterResults({
  greenGuess,
  ultravioletGuess,
  z,
  emittedNm,
}: {
  greenGuess: WavelengthChoiceId | null
  ultravioletGuess: WavelengthChoiceId | null
  z: number
  emittedNm: number
}) {
  const n = webbNumbers()
  const rows = checkUp()
  const row = (id: CheckUpRow['id']) => rows.find((r) => r.id === id)!
  const table = landingTable()
  const greenLabel = greenGuess !== null ? lowerFirst(WAVELENGTH_CHOICES.find((c) => c.id === greenGuess)!.label) : ''
  const uvLabel = ultravioletGuess !== null ? lowerFirst(WAVELENGTH_CHOICES.find((c) => c.id === ultravioletGuess)!.label) : ''
  const tagGreen = greenGuess !== null ? ` [your guess for Prediction 1: ${greenLabel}]` : ''
  const tagUv = ultravioletGuess !== null ? ` [your guess for Prediction 2: ${uvLabel}]` : ''
  const t = trialComparison(z, emittedNm)
  const l = t.landing
  const l0 = t.startLanding

  const trialParagraph = t.allStart ? (
    <>
      Both settings are on their starting values (green light of {WEBB_PART_TWO_DEFAULTS.emittedNm} nm and a redshift of {WEBB_PART_TWO_DEFAULTS.z}), so every row of Table 3 reads “the same”. Change a setting in Part 2 and the rows that depend on it will move.
    </>
  ) : (
    <>
      Your {kindOfLight(emittedNm)} light of {sig(emittedNm, 4)} nm from a galaxy of redshift {z.toFixed(2)} is stretched {l.stretch.toFixed(2)} times and arrives at {micrometreText(l.observedUm)}, which is {sig(t.observedUm.ratio, 3)} times the starting {micrometreText(l0.observedUm)}.{' '}
      {t.z.comparison !== 'the same' && (
        <>
          The redshift is {sig(t.z.ratio, 3)} times the starting {WEBB_PART_TWO_DEFAULTS.z}, so the stretch is {sig(t.stretch.ratio, 3)} times the starting {l0.stretch.toFixed(2)}: the stretch is the redshift plus 1, so it changes by less than the redshift does.{' '}
        </>
      )}
      {t.emittedNm.comparison !== 'the same' && (
        <>
          The colour starts at {sig(t.emittedNm.ratio, 3)} times the starting {WEBB_PART_TWO_DEFAULTS.emittedNm} nm, and, with the stretch the same, the arrival wavelength changes by exactly that factor.{' '}
        </>
      )}
      {l.insideHubble !== l0.insideHubble && <>It is now {l.insideHubble ? 'inside' : 'outside'} the range that NASA states for Hubble; the starting light was {l0.insideHubble ? 'inside' : 'outside'} it. </>}
      {l.insideWebb !== l0.insideWebb && <>It is now {l.insideWebb ? 'inside' : 'outside'} the range that NASA states for Webb. </>}
      {l.instruments.map((i) => i.id).join() !== l0.instruments.map((i) => i.id).join() && (
        <>It is now {l.instruments.length === 0 ? 'under none of the four instruments’ bars' : `under the bar for ${l.instruments.map((i) => i.name).join(', ')}`}; the starting light was under {l0.instruments.map((i) => i.name).join(', ')}. </>
      )}
      The check in Table 1 that the definition of redshift gives back the redshift does not depend on your settings and still holds.{' '}
    </>
  )

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }} data-testid="webb-results">
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in three tables, each with a short guide. Tables 1 and 2 are the real numbers, so they never change with your guesses or with the settings in Part 2. Table 3 follows the settings you chose in Part 2, and nothing else.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026).</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Measured or stated:</strong> the redshift of MoM-z14, {MOM_Z14.z} (NASA and ESA, 28 January 2026; the discovery paper), of JADES-GS-z14-0, {JADES_GS_Z14_0.zNasaEsa} (NASA and ESA, 30 May 2024) and {JADES_GS_Z14_0.zAlma} (two later papers); the ranges of Hubble, Webb and its instruments (NASA); the wavelength of the ultraviolet line, {LYMAN_ALPHA_NM} nm (NASA); and that the expansion of space stretches light (NASA, ESA).
          </li>
          <li>
            <strong>Worked out on this page, not stated by any official page:</strong> the rule that every wave arrives (1 + z) times longer; every arrival wavelength, including green light’s {micrometreText(n.green.observedUm)} and the ultraviolet line’s {micrometreText(n.ultraviolet.observedUm)}; every count of waves; and the area of a circle as wide as Webb’s mirror.
          </li>
          <li>
            <strong>Pages disagree or round:</strong> the earlier galaxy’s redshift (14.32 or 14.18, by two methods), the top of Webb’s range (28.5 or 28.8 micrometres), its mirror’s width (6.5 or 6.6 m), the instruments’ ranges, the cold side’s temperature and its expected life. NASA’s “about 1.9 microns” for the break is a rounded figure. This page shows the figures and takes no side.
          </li>
          <li>
            <strong>Not found on any page read:</strong> why Hubble did or did not find these galaxies, a plain official page on how the break gives the redshift, a newer record than MoM-z14, and anything on Webb’s funding. This page says nothing about them. The colour called green is this page’s own, 550 nm.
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
            <strong>Prediction 1</strong> (where green light from the galaxy arrives): you guessed <strong>{greenGuess !== null ? greenLabel : '…'}</strong>. The real number is in Table 2, in the row “Green”, in the column for MoM-z14.
          </li>
          <li>
            <strong>Prediction 2</strong> (where ultraviolet light arrives): you guessed <strong>{ultravioletGuess !== null ? uvLabel : '…'}</strong>. The real number is in Table 2, in the row “The ultraviolet line”, in the column for MoM-z14.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets numbers worked out on this page beside numbers that a page states, or beside the same number worked out a second way, and says in plain words how they compare, with “more”, “less” or “the same”. It does not say “close enough” or “good”, because there is no accepted range for how closely such numbers should agree.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the numbers worked out here beside the numbers the pages state</p>
      <ResultsTable
        minWidth={820}
        head={['What we compare', 'Worked out here', 'Set beside', 'How to read it']}
        rows={[
          [
            'The redshift, worked back from green light’s starting and arrival wavelengths by its definition (the change divided by the original)',
            `${sig(row('zFromWavelengths').value, 5)}`,
            `${MOM_Z14.z}, the redshift of MoM-z14 (NASA and ESA)`,
            `${cap(row('zFromWavelengths').comparison)}: the definition gives back the redshift that was put in, so the rule “arrives (1 + z) times longer” and the definition say one thing.`,
          ],
          [
            'The ultraviolet wave’s count in a window before the stretch, divided by its count after',
            `${sig(row('wavesRatio').value, 5)} times`,
            `1 + ${MOM_Z14.z} = ${sig(row('wavesRatio').reference, 5)}`,
            `${cap(row('wavesRatio').comparison)}: counting waves gives the same factor as the stretch.`,
          ],
          [
            `Where the ultraviolet line lands for ${JADES_GS_Z14_0.name} at z = ${JADES_GS_Z14_0.zNasaEsa}`,
            micrometreText(row('jadesGraphic').value),
            `NASA’s spectrum graphic marks the break “approximately ${JADES_GRAPHIC_BREAK_UM} microns” (30 May 2024)`,
            `${cap(row('jadesGraphic').comparison)}: ${nearOne(row('jadesGraphic').ratio)} times. NASA’s figure is rounded to one decimal, and it is a mark on a graph, not a measured wavelength.`,
          ],
          [
            `The redshift of ${JADES_GS_Z14_0.name}, from the break (NASA and ESA, 2024)`,
            `${JADES_GS_Z14_0.zNasaEsa} (+${JADES_GS_Z14_0.zUpper}, −${JADES_GS_Z14_0.zLower})`,
            `${JADES_GS_Z14_0.zAlma}, from a sharp line of oxygen seen later (two papers)`,
            `${cap(row('jadesTwoMethods').comparison)}: ${nearOne(row('jadesTwoMethods').ratio)} times. The same galaxy by two methods, which do not give the same number; the first method’s own uncertainty is wide (−${JADES_GS_Z14_0.zLower} to +${JADES_GS_Z14_0.zUpper}).`,
          ],
          [
            'MoM-z14’s redshift from the break alone',
            `${MOM_Z14_PAPER.fromBreak} (the discovery paper, Table 1)`,
            `${MOM_Z14_PAPER.fromLines}, from five ultraviolet emission lines (the same paper)`,
            `${cap(row('momBreakVsLines').comparison)}: ${nearOne(row('momBreakVsLines').ratio)} times. Two routes to one number inside the paper; the break alone has the wider uncertainty (−0.09, +0.10).`,
          ],
          [
            'Where green light lands, against the top of Hubble’s range',
            micrometreText(row('greenVsHubble').value),
            `${HUBBLE_RANGE.toUm} micrometres, the top of the range NASA states for Hubble`,
            `${cap(row('greenVsHubble').comparison)}: ${sig(row('greenVsHubble').ratio, 3)} times. Only a comparison with a stated range, not a statement about what Hubble could find.`,
          ],
          [
            'The area of a full circle as wide as Webb’s mirror (6.5 m)',
            `${sig(row('apertureCircle').value, 4)} square metres (this page’s own sum)`,
            `${WEBB_TECH.clearApertureM2} square metres, the area NASA states (its Telescope Overview says ${WEBB_TECH.clearApertureOverviewM2})`,
            `${cap(row('apertureCircle').comparison)}: ${sig(row('apertureCircle').ratio, 3)} times. The mirror is made of hexagonal segments and is not a full circle; no page read says what the rest of the difference is, so this page does not say.`,
          ],
        ]}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'seven numbers worked out on this page, each set beside a number that a page states, or beside the same number worked out a second way. The first column says what is being compared. “More”, “less” and “the same” say how the second column stands to the third. No row sets the page’s arrival wavelength beside a measured wavelength of a named galaxy, because no page read gives one as a number (NASA’s graphic gives “about 1.9” for the earlier galaxy).',
          },
          {
            label: 'What it means',
            text: (
              <>
                The rule that every wave arrives {n.stretch.toFixed(2)} times longer and the definition of redshift give one number, {sig(row('zFromWavelengths').value, 5)}. The ultraviolet line’s landing for the earlier galaxy, {micrometreText(row('jadesGraphic').value)}, is a little less than the “about 1.9” NASA marks. The two methods put the earlier galaxy at {JADES_GS_Z14_0.zNasaEsa} and {JADES_GS_Z14_0.zAlma}, a difference of {sig(JADES_GS_Z14_0.zNasaEsa - JADES_GS_Z14_0.zAlma, 2)} in redshift, which moves the landing of the ultraviolet line by about {sig(landingDifferenceUm(), 2)} micrometres.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the chapter’s sums rest on one rule, and these rows show that it agrees with itself and with the one place a page lets us check it. They also show that the redshift of a galaxy is not a single sharp number: the same galaxy, measured two ways, gives two. The lesson does not change: light from these galaxies lands far to the long-wave side of where it started.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the rule is this page’s own working from the definition, and no agency page states it. The redshifts are the pages’ own, each with its uncertainty. The two methods for the earlier galaxy are both published, and this page takes no side. The “about 1.9” is NASA’s rounded mark on a graph.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. Where four colours land for the three galaxy values, worked out here</p>
      <ResultsTable
        minWidth={940}
        head={['The colour', 'Starts at (nm)', ...LANDING_GALAXIES.map((g) => `${g.label}, z = ${g.z}`)]}
        rows={table.map((r) => [
          `${r.label}${r.id === 'green' ? tagGreen : r.id === 'ultraviolet' ? tagUv : ''}`,
          `${sig(r.emittedNm, 4)}`,
          ...r.landings.map(landingCell),
        ])}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: `where light of four colours arrives, for the redshift of MoM-z14 and for the two values given for JADES-GS-z14-0, with the Webb instruments whose own page’s range covers the wavelength. Only the redshifts, the ranges and the ultraviolet line are stated by the pages; every arrival wavelength is worked out here. The green is this page’s own ${GREEN_NM} nm, and the ends of visible light are as in Chapter 0.`,
          },
          {
            label: 'What it means',
            text: (
              <>
                For MoM-z14 every colour of visible light lands between {micrometreText(table.find((r) => r.id === 'violetEnd')!.landings[0].observedUm)} and {micrometreText(table.find((r) => r.id === 'redEnd')!.landings[0].observedUm)}, all in the part of the line that only the mid-infrared instrument covers. The ultraviolet line lands at {micrometreText(n.ultraviolet.observedUm)}, in the near-infrared. The three redshifts give landings that differ from one another by less than {Math.ceil((table[0].landings[0].observedUm / table[0].landings[2].observedUm - 1) * 100)} percent.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'it shows what the stretch does to a whole range of colours at once: they all move far to the right, by the same factor, so the whole rainbow of the galaxy ends up in the infrared. That is why a telescope built to see these galaxies has to be an infrared telescope, and why the ultraviolet line, which started furthest left, is the one that lands where the near-infrared instruments look.',
          },
          {
            label: 'How sure the numbers are',
            text: 'each landing is as sure as the redshift it uses, and the redshifts have uncertainties (MoM-z14, ±0.02; the earlier galaxy’s first value, +0.08 and −0.20). The instruments’ ranges differ a little between NASA’s pages, so a landing within a few tenths of 5 micrometres could be named under either instrument on another page.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 3. Your trial values beside the starting values (it follows the settings in Part 2)</p>
      <ResultsTable
        minWidth={820}
        head={['Your setting', 'Your number', 'The starting value (the pictures above)', 'How yours compares']}
        rows={[
          [
            'The galaxy’s redshift',
            z.toFixed(2),
            `${WEBB_PART_TWO_DEFAULTS.z}, MoM-z14`,
            `${cap(t.z.comparison)}${t.z.comparison === 'the same' ? '.' : `: ${sig(t.z.ratio, 3)} times.`}`,
          ],
          [
            'The colour of the light',
            `${sig(emittedNm, 4)} nm`,
            `${WEBB_PART_TWO_DEFAULTS.emittedNm} nm, the green of Picture 1`,
            `${cap(t.emittedNm.comparison)}${t.emittedNm.comparison === 'the same' ? '.' : `: ${sig(t.emittedNm.ratio, 3)} times.`}`,
          ],
          [
            'How many times longer every wave arrives',
            `${l.stretch.toFixed(2)} times`,
            `${l0.stretch.toFixed(2)} times`,
            `${cap(t.stretch.comparison)}${t.stretch.comparison === 'the same' ? '.' : `: ${sig(t.stretch.ratio, 3)} times.`}`,
          ],
          [
            'Where it arrives',
            `${micrometreText(l.observedUm)} (${nmText(l.observedNm)} nm)`,
            `${micrometreText(l0.observedUm)} (${nmText(l0.observedNm)} nm)`,
            `${cap(t.observedUm.comparison)}${t.observedUm.comparison === 'the same' ? '.' : `: ${sig(t.observedUm.ratio, 3)} times.`}`,
          ],
          [
            'Inside the stated ranges',
            `Hubble: ${l.insideHubble ? 'inside' : 'outside'}; Webb: ${l.insideWebb ? 'inside' : 'outside'} (${l.instruments.length === 0 ? 'no instrument' : l.instruments.map((i) => i.name).join(', ')})`,
            `Hubble: ${l0.insideHubble ? 'inside' : 'outside'}; Webb: ${l0.insideWebb ? 'inside' : 'outside'} (${l0.instruments.map((i) => i.name).join(', ')})`,
            l.insideHubble === l0.insideHubble && l.insideWebb === l0.insideWebb && l.instruments.map((i) => i.id).join() === l0.instruments.map((i) => i.id).join() ? 'The same.' : 'Different (see below).',
          ],
        ]}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: `your own trial values from Part 2, each set beside the starting value that the pictures above use. It follows your two settings and nothing else: not your guesses, and not Tables 1 and 2. While both settings are on their starting values, every row says “the same”, so change a setting to see it move. “Inside” and “outside” refer only to the ranges NASA states, from ${HUBBLE_RANGE.fromUm} to ${HUBBLE_RANGE.toUm} micrometres for Hubble and from ${WEBB_RANGE.fromUm} to ${WEBB_RANGE.toUm} for Webb.`,
          },
          {
            label: 'What your numbers show',
            text: (
              <>
                {trialParagraph}
                These are trial values: they do not say that any real galaxy is like this.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the table shows which quantity follows which. The stretch follows the redshift alone, and the colour does not change it; the arrival wavelength follows both, in a simple way: the starting wavelength times the stretch. So a bluer colour lands further left than a redder one from the same galaxy, and a galaxy with more stretch lands everything further right.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every number comes from the same rule as Tables 1 and 2. A redshift or a colour other than the ones the pages give is imagined for the question. The instruments’ ranges differ a little between NASA’s pages, so a landing very near 5 micrometres could be placed under either of two instruments.',
          },
        ]}
      />

      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        Tables 1 and 2 are the real numbers: they do not change with your guesses or with the settings in Part 2. Table 3 changes with the settings in Part 2 only.
      </p>
    </div>
  )
}

/** How much the ultraviolet line's landing moves between the two values for the earlier galaxy (micrometres): this page's own sum from the module's landings. */
function landingDifferenceUm(): number {
  const u = landingTable().find((r) => r.id === 'ultraviolet')!
  return u.landings[1].observedUm - u.landings[2].observedUm
}
