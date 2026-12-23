import type { ReactNode } from 'react'
import {
  areaRows,
  checkUp,
  ESA_MOONS,
  ESA_TIMES_HUBBLE,
  EUCLID_FIELD_ABOUT_DEG2,
  EUCLID_FIELD_ESA_DEG2,
  EUCLID_PART_TWO_DEFAULTS,
  euclidNumbers,
  FIRST_RELEASE,
  hubbleFieldDeg2,
  HUBBLE_CAMERAS,
  moonAreaDeg2,
  MOON_CHOICES,
  QUICK_RELEASE,
  SHARE_CHOICES,
  SKY_AREA_DEG2,
  SURVEY_AREA,
  trialComparison,
  type CheckUpRow,
  type HubbleCamera,
  type MoonChoiceId,
  type ShareChoiceId,
} from '../physics/euclidChapter'
import { lowerFirst } from './ChandraChapterPictures'
import { percentOfSkyText, squareDegreesText } from './EuclidChapterPictures'
import { ResultsTable } from './WideBinariesExperiment'

// Our Eyes in Space, Chapter 7 (Euclid): Part 3, the results (CLAUDE.md §14, "Reading the Results" and "Predictions and the Real Results").
// Every number is read from the physics module (CLAUDE.md §9); this file only sets it out. Tables 1 and 2 are the real numbers and never change with the learner's guesses or with Part 2's settings; Table 3 follows
// Part 2's trial values and says so (and reads "the same" while both settings are on their starting values). The wording is Claude's DRAFT of 2026-12-23, for the owner's approval line by line (CLAUDE.md §28.1). The
// guesses are shown as guesses only, never as matched or right (CLAUDE.md §12, §13). The check-up's readings are "more", "less" or "the same", never a cut-off such as "close enough".

const noteStyle = { fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '0.75rem', marginBottom: '1.5rem' } as const
const paragraph = { marginTop: 0, marginBottom: '0.75rem' } as const
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const sig = (x: number, digits = 4) => Number(x.toPrecision(digits)).toLocaleString('en-US', { maximumFractionDigits: 6 })
const nearOne = (r: number) => r.toFixed(4)
const count = (x: number) => (x >= 100 ? Math.round(x) : Number(x.toPrecision(3))).toLocaleString('en-US', { maximumFractionDigits: 3 })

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

export function EuclidChapterResults({
  shareGuess,
  moonGuess,
  areaDeg2,
  camera,
}: {
  shareGuess: ShareChoiceId | null
  moonGuess: MoonChoiceId | null
  areaDeg2: number
  camera: HubbleCamera['id']
}) {
  const n = euclidNumbers()
  const rows = checkUp()
  const row = (id: CheckUpRow['id']) => rows.find((r) => r.id === id)!
  const areas = areaRows()
  const shareLabel = shareGuess !== null ? lowerFirst(SHARE_CHOICES.find((c) => c.id === shareGuess)!.label) : ''
  const moonLabel = moonGuess !== null ? lowerFirst(MOON_CHOICES.find((c) => c.id === moonGuess)!.label) : ''
  const tagSurvey = shareGuess !== null ? ` [your guess for Prediction 1: ${shareLabel} of the whole sky]` : ''
  const tagFirst = moonGuess !== null ? ` [your guess for Prediction 2: ${moonLabel}]` : ''
  const t = trialComparison(areaDeg2, camera)
  const startCam = HUBBLE_CAMERAS.find((c) => c.id === t.startCamera)!
  const cam = HUBBLE_CAMERAS.find((c) => c.id === camera)!
  const start = EUCLID_PART_TWO_DEFAULTS
  const sky = Math.round(SKY_AREA_DEG2).toLocaleString('en-US')

  const trialParagraph = t.allStart ? (
    <>
      Both settings are on their starting values (an area of {start.areaDeg2.toLocaleString('en-US')} square degrees and Hubble’s {startCam.name} camera), so every row of Table 3 reads “the same”. Change a setting in Part 2 and the rows that depend on it will move.
    </>
  ) : (
    <>
      {t.areaDeg2.comparison !== 'the same' && (
        <>
          Your area, {squareDegreesText(areaDeg2)}, is {sig(t.areaDeg2.ratio, 3)} times the starting {start.areaDeg2.toLocaleString('en-US')}, so its share of the sky ({percentOfSkyText(t.sharePercent.value)}), its Moons ({count(t.moons.value)}) and its Hubble pictures are each {sig(t.areaDeg2.ratio, 3)} times as many: they follow the area in a straight line. {t.sharePercent.value >= 100 - 1e-9 ? 'It is the whole sky, so the share cannot be more than 100 percent. ' : ''}
        </>
      )}
      {camera !== t.startCamera && (
        <>
          You chose Hubble’s {cam.name} camera instead of {startCam.name}. Its field is {sig(hubbleFieldDeg2(camera), 4)} square degrees against {sig(hubbleFieldDeg2(t.startCamera), 4)}, so the same area takes {sig(t.hubblePictures.ratio, 3)} times as many of its pictures, and Euclid’s picture is {sig(t.ratio.ratio, 3)} times as many times its field ({count(t.ratio.value)} against {count(t.ratio.start)}). The share of the sky and the Moons do not depend on the camera.{' '}
        </>
      )}
      The check in Table 1 that two routes give the same whole sky does not depend on your settings and still holds.{' '}
    </>
  )

  return (
    <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '6px solid #0f766e' }} data-testid="euclid-results">
      <h3 style={{ margin: '0 0 0.5rem', color: '#0f766e' }}>Part 3: The results</h3>
      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        <strong>What we are about to do.</strong> Here are the numbers behind the pictures, in three tables, each with a short guide. Tables 1 and 2 are the real numbers, so they never change with your guesses or with the settings in Part 2. Table 3 follows the settings you chose in Part 2, and nothing else.
      </p>

      <div className="exp-card" style={{ padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem' }}>
        <strong>Where this stands (as of December 2026).</strong>
        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
          <li>
            <strong>Measured or stated:</strong> the survey’s planned area, about {SURVEY_AREA.paper.toLocaleString('en-US')} square degrees (the overview paper; ESA’s older page says {SURVEY_AREA.esaPreLaunch.toLocaleString('en-US')}), and its six years (ESA); the first big release’s area, about {FIRST_RELEASE.areaDeg2.toLocaleString('en-US')} square degrees, and its “14%” of the target (ESA); Euclid’s field of {EUCLID_FIELD_ESA_DEG2} square degrees and ESA’s Moon counts ({ESA_MOONS.oneVisField} for one picture, “more than {ESA_MOONS.quickRelease}” for the quick release, {ESA_MOONS.firstRelease.toLocaleString('en-US')} for the first big release); the Moon’s width (NASA); Hubble’s cameras’ fields (STScI); and ESA’s “{ESA_TIMES_HUBBLE} times”.
          </li>
          <li>
            <strong>Worked out on this page, not stated by any official page:</strong> the whole sky’s area, {sky} square degrees; every share of the sky; the Moon’s area, {moonAreaDeg2().toFixed(3)} square degrees, and every count of Moons; every count of pictures; and every ratio of fields.
          </li>
          <li>
            <strong>Pages disagree or round:</strong> the survey’s area (14,000 or 15,000), “more than a third” (ESA) or “almost a third” (NASA, 23 May 2024), Euclid’s field (0.5, or 0.558 and 0.551 by the two cameras’ pages), the release’s area (1,900, 1,975 plus 77, or 2,100 of which 1,900 is validated), and the end of the mission. ESA’s Moon counts are rounded. This page shows the figures and takes no side.
          </li>
          <li>
            <strong>Not found on any page read:</strong> a page that names the Hubble camera behind ESA’s “{ESA_TIMES_HUBBLE} times”, a December 2026 figure for how much of the survey is done, the survey’s real footprint as numbers, and anything on Euclid’s funding. This page says nothing about them.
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
            <strong>Prediction 1</strong> (the share of the whole sky that the six-year survey covers): you guessed <strong>{shareGuess !== null ? shareLabel : '…'}</strong>. The real number is in Table 2, in the row “The planned survey (the overview paper)”.
          </li>
          <li>
            <strong>Prediction 2</strong> (how many full Moons the first big release would take): you guessed <strong>{moonGuess !== null ? moonLabel : '…'}</strong>. The real number is in Table 2, in the row “The first big release”.
          </li>
        </ul>
      </div>

      <p style={paragraph}>
        <strong>How to read these results.</strong> A table of numbers is like a blood test: it means little until someone says what each number is and what it is compared with. So each table has a note under it, called “What this table tells us”. Table 1 sets numbers worked out on this page beside numbers that a page states, or beside the same number worked out a second way, and says in plain words how they compare, with “more”, “less” or “the same”. It does not say “close enough” or “good”, because there is no accepted range for how closely such numbers should agree.
      </p>

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 1. Check-up: the numbers worked out here beside the numbers the pages state</p>
      <ResultsTable
        minWidth={860}
        head={['What we compare', 'Worked out here', 'Set beside', 'How to read it']}
        rows={[
          [
            'The whole sky’s area, from the sphere’s formula',
            `${Math.round(row('skyTwoWays').value).toLocaleString('en-US')} square degrees`,
            `the same area by adding up 100,000 bands of sky: ${Math.round(row('skyTwoWays').reference).toLocaleString('en-US')} square degrees`,
            `${cap(row('skyTwoWays').comparison)}: two routes, one number, so the sum that no official page states is at least consistent with itself.`,
          ],
          [
            'The survey’s share of the sky (14,000 square degrees)',
            percentOfSkyText(row('thirdOfSky').value),
            `one third, 33.3 percent (ESA says “more than a third of the sky”)`,
            `${cap(row('thirdOfSky').comparison)}: ${nearOne(row('thirdOfSky').ratio)} times. A little more than a third, as ESA says.`,
          ],
          [
            'The first big release in full Moons',
            `${Math.round(row('moonsFirst').value).toLocaleString('en-US')} full Moons`,
            `ESA: “${ESA_MOONS.firstRelease.toLocaleString('en-US')} full Moons”`,
            `${cap(row('moonsFirst').comparison)}: ${nearOne(row('moonsFirst').ratio)} times. ESA’s figure is rounded, and the Moon’s width is “about half a degree”.`,
          ],
          [
            `The quick release (${QUICK_RELEASE.areaDeg2} square degrees) in full Moons`,
            `${Math.round(row('moonsQuick').value).toLocaleString('en-US')} full Moons`,
            `ESA: “more than ${ESA_MOONS.quickRelease} times the full Moon”`,
            `${cap(row('moonsQuick').comparison)}: ${nearOne(row('moonsQuick').ratio)} times. ESA gives a lower limit, so this agrees with it.`,
          ],
          [
            'One Euclid picture (0.5 square degrees) in full Moons',
            `${sig(row('moonsPicture').value, 3)} full Moons`,
            `ESA: “${ESA_MOONS.oneVisField} full moons”`,
            `${cap(row('moonsPicture').comparison)}: ${nearOne(row('moonsPicture').ratio)} times. The same rounding as the row above.`,
          ],
          [
            'The first big release as a share of the survey’s target (1,900 ÷ 14,000)',
            `${sig(row('releasePercent').value, 3)} percent`,
            `ESA: “14%”`,
            `${cap(row('releasePercent').comparison)}: ${nearOne(row('releasePercent').ratio)} times. ESA’s 14 percent implies a target of about 13,600 square degrees, not 14,000; the pages do not say which.`,
          ],
          [
            `Euclid’s field over Hubble’s UVIS field, with ESA’s ${EUCLID_FIELD_ESA_DEG2} square degrees`,
            `${count(row('ratioEsaField').value)} times`,
            `ESA: “${ESA_TIMES_HUBBLE} times larger than Hubble’s field of view” (no camera named)`,
            `${cap(row('ratioEsaField').comparison)}: ${nearOne(row('ratioEsaField').ratio)} times.`,
          ],
          [
            `The same, with about ${EUCLID_FIELD_ABOUT_DEG2} square degrees (the two cameras’ pages)`,
            `${count(row('ratioAboutField').value)} times`,
            `ESA: “${ESA_TIMES_HUBBLE} times”`,
            `${cap(row('ratioAboutField').comparison)}: ${nearOne(row('ratioAboutField').ratio)} times. With the field a little larger than 0.5, the UVIS camera reproduces ESA’s number; no page says that this is the camera ESA used.`,
          ],
          [
            'The survey’s area in the overview paper (14,000 square degrees)',
            `${SURVEY_AREA.paper.toLocaleString('en-US')} square degrees`,
            `ESA’s older page: ${SURVEY_AREA.esaPreLaunch.toLocaleString('en-US')} square degrees`,
            `${cap(row('surveyTwoPages').comparison)}: ${nearOne(row('surveyTwoPages').ratio)} times. Two pages, two figures: this page uses the paper’s and takes no side.`,
          ],
        ]}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'nine numbers worked out on this page, each set beside a number that a page states, or beside the same number worked out a second way. The first column says what is being compared. “More”, “less” and “the same” say how the second column stands to the third. No row sets the page’s share of the sky beside a measured share, because no page read gives one as a number except “more than a third”.',
          },
          {
            label: 'What it means',
            text: (
              <>
                The two routes to the whole sky agree, {Math.round(row('skyTwoWays').value).toLocaleString('en-US')} square degrees. The survey is {percentOfSkyText(n.surveyPercent)} of the sky, a little over a third. ESA’s Moon counts are a little below this page’s, by about 2 percent, which is the rounding in ESA’s counts and in the Moon’s “about half a degree”. ESA’s “14%” is a little above this page’s 13.6 percent. ESA’s “{ESA_TIMES_HUBBLE} times” lies between this page’s two sums for the UVIS camera, {count(row('ratioEsaField').value)} and {count(row('ratioAboutField').value)}, depending on which size of Euclid’s field is used.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the chapter’s sums rest on two things: the sky’s area and the Moon’s. These rows show that the sky’s area agrees with itself, that the Moon counts agree with ESA’s to within a few percent, and that ESA’s “270” is reproduced by an ordinary Hubble camera. The lesson does not change: Euclid’s survey covers about a third of the sky, and one of its pictures covers several Moons’ worth.',
          },
          {
            label: 'How sure the numbers are',
            text: 'the sky’s area and the Moon’s are this page’s own sums. The survey’s area is the paper’s “about 14,000”, and ESA’s older page says 15,000. ESA’s Moon counts, “14%” and “270” are rounded figures from ESA’s pages. The ratio to Hubble’s field depends on which camera and which size of Euclid’s field is used, and the pages do not say.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 2. Six real areas of sky, with their share, their full Moons and their Euclid pictures, worked out here</p>
      <ResultsTable
        minWidth={900}
        head={['The area', 'Square degrees', 'Share of the whole sky', 'Full Moons', 'Euclid pictures (no overlap)', 'Where the area comes from']}
        rows={areas.map((a) => [
          `${a.label}${a.id === 'survey' ? tagSurvey : a.id === 'first' ? tagFirst : ''}`,
          a.areaDeg2 >= 100 ? Math.round(a.areaDeg2).toLocaleString('en-US') : sig(a.areaDeg2, 3),
          percentOfSkyText(a.sharePercent),
          count(a.moons),
          count(a.pictures),
          a.source,
        ])}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'six areas that the pages give or that follow from them, each counted three ways: as a share of the whole sky, in full Moons and in Euclid pictures of 0.5 square degrees laid side by side with no overlap. The areas are stated by ESA, the overview paper or this page’s own sum; every share and every count is worked out here. The first two guesses of this chapter are tagged on the rows that hold their real numbers.',
          },
          {
            label: 'What it means',
            text: (
              <>
                One Euclid picture is {count(areas[0].moons)} Moons; the quick release is {count(areas[1].moons)}; the first big release is {count(areas[2].moons)}, {percentOfSkyText(areas[2].sharePercent)} of the sky; the planned survey is {count(areas[3].moons)} Moons, {percentOfSkyText(areas[3].sharePercent)} of the sky and {count(areas[3].pictures)} pictures; and the whole sky is {count(areas[5].moons)} Moons. Each is about 4 and a half times the last but one, so the survey is about 7 times the first release.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'it puts the whole project on one scale: a single picture, what has been released, what is planned, and the sky itself. The planned survey is about 28,000 pictures if none overlapped, which is why the survey takes six years, and the first release is only a small part of it so far.',
          },
          {
            label: 'How sure the numbers are',
            text: 'each count is as sure as the area it starts from. The first release’s area has three figures on three pages (1,900, 1,975 plus 77, and 2,100 of which 1,900 is validated), which measure different things; this page uses 1,900. The picture counts leave out overlaps and repeated pictures, which the real survey has, so the real number of pictures is larger.',
          },
        ]}
      />

      <p style={{ marginTop: '1.5rem', marginBottom: '0.5rem', fontWeight: 'bold' }}>Table 3. Your trial values beside the starting values (it follows the settings in Part 2)</p>
      <ResultsTable
        minWidth={820}
        head={['Your setting', 'Your number', 'The starting value (the pictures above)', 'How yours compares']}
        rows={[
          [
            'The area of sky',
            squareDegreesText(areaDeg2),
            `${squareDegreesText(start.areaDeg2)}, the first big release`,
            `${cap(t.areaDeg2.comparison)}${t.areaDeg2.comparison === 'the same' ? '.' : `: ${sig(t.areaDeg2.ratio, 3)} times.`}`,
          ],
          [
            'Its share of the whole sky',
            percentOfSkyText(t.sharePercent.value),
            percentOfSkyText(t.sharePercent.start),
            `${cap(t.sharePercent.comparison)}${t.sharePercent.comparison === 'the same' ? '.' : `: ${sig(t.sharePercent.ratio, 3)} times.`}`,
          ],
          [
            'Its full Moons',
            count(t.moons.value),
            count(t.moons.start),
            `${cap(t.moons.comparison)}${t.moons.comparison === 'the same' ? '.' : `: ${sig(t.moons.ratio, 3)} times.`}`,
          ],
          [
            'The Hubble camera',
            `${cam.name} (${sig(hubbleFieldDeg2(camera), 4)} square degrees)`,
            `${startCam.name} (${sig(hubbleFieldDeg2(t.startCamera), 4)} square degrees)`,
            camera === t.startCamera ? 'The same.' : `Different: ${sig(hubbleFieldDeg2(camera) / hubbleFieldDeg2(t.startCamera), 3)} times the field.`,
          ],
          [
            'Hubble pictures to cover the area',
            count(t.hubblePictures.value),
            count(t.hubblePictures.start),
            `${cap(t.hubblePictures.comparison)}${t.hubblePictures.comparison === 'the same' ? '.' : `: ${sig(t.hubblePictures.ratio, 3)} times.`}`,
          ],
          [
            'Euclid’s field as a multiple of that camera’s (with 0.5 square degrees)',
            `${count(t.ratio.value)} times`,
            `${count(t.ratio.start)} times`,
            `${cap(t.ratio.comparison)}${t.ratio.comparison === 'the same' ? '.' : `: ${sig(t.ratio.ratio, 3)} times.`}`,
          ],
        ]}
      />
      <SwipeHint />
      <Note
        items={[
          {
            label: 'What it is',
            text: 'your own trial values from Part 2, each set beside the starting value that the pictures above use. It follows your two settings and nothing else: not your guesses, and not Tables 1 and 2. While both settings are on their starting values, every row says “the same”, so change a setting to see it move.',
          },
          {
            label: 'What your numbers show',
            text: (
              <>
                {trialParagraph}
                These are trial values: they do not say that any real survey is like this.
              </>
            ),
          },
          {
            label: 'Why it matters',
            text: 'the table shows which quantity follows which. The share, the Moons and the number of Hubble pictures all grow in a straight line with the area. The Moons and the share do not depend on the camera, and the number of Hubble pictures and the ratio of fields do. So a bigger area needs more pictures of any camera, and a camera with a bigger field needs fewer.',
          },
          {
            label: 'How sure the numbers are',
            text: 'every number comes from the same sums as Tables 1 and 2. An area or a camera other than the ones the pages give is imagined for the question, and the three cameras’ fields are STScI’s, in arcseconds. The picture counts ignore overlap.',
          },
        ]}
      />

      <p style={{ ...paragraph, fontSize: '0.875rem', color: 'var(--text-muted)' }}>
        Tables 1 and 2 are the real numbers: they do not change with your guesses or with the settings in Part 2. Table 3 changes with the settings in Part 2 only.
      </p>
    </div>
  )
}
