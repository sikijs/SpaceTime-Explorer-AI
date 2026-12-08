// The Welcome page's "journeys": the eight groups of experiments, each with how many experiments it has, the first one in it, and one teaser question.
// Wording approved by the owner on 2026-12-08 ("all defaults"): docs/audit/welcome-page-draft-wording.md, section 4. The counts and the first experiment are
// read from the chapter list, so the page cannot go out of date when an experiment is added (CLAUDE.md §9). Every teaser is a question taken from a real
// experiment title or an owner-approved group overview, and states no result (CLAUDE.md §12).

export interface JourneyChapter {
  title: string
  group: string
}

export interface Journey {
  group: string
  count: number // how many experiments the group has
  firstIndex: number // the index, in the chapter list, of the group's first experiment (what the "Start here" button opens)
  firstTitle: string
  teaser: string
}

export const JOURNEY_TEASERS: Record<string, string> = {
  'Relativity of Time and Motion': 'If one twin flies away and comes back, are they still the same age?',
  'Gravity and Curved Spacetime': 'Does gravity change time?',
  'Gravitational Waves': 'Can space itself ripple?',
  Cosmology: 'How old is the universe, and how do we know?',
  'Black Holes and Strong Gravity': 'What happens to time, light and a falling traveler near a black hole?',
  'Spacetime Geometry: What Is Real, What Is Seen': 'What does a fast-moving cube actually look like?',
  'Cosmic Horizons': 'What if two careful measurements of the same thing disagree?',
  'Evidence and Imagination: What Has Been Tested, What Has Not': 'What has been tested, and what has only been imagined?',
}

// The groups in `groupOrder` (the sidebar's order) that have at least one chapter, each with its count, its first chapter and its teaser. A chapter whose group
// is not in `groupOrder` is left out. A group with no teaser gets an empty one, which the page does not draw.
export function journeysFor(chapters: JourneyChapter[], groupOrder: string[]): Journey[] {
  const journeys: Journey[] = []
  for (const group of groupOrder) {
    const indexes = chapters.map((chapter, index) => ({ chapter, index })).filter(({ chapter }) => chapter.group === group)
    if (indexes.length === 0) continue
    journeys.push({
      group,
      count: indexes.length,
      firstIndex: indexes[0].index,
      firstTitle: indexes[0].chapter.title,
      teaser: JOURNEY_TEASERS[group] ?? '',
    })
  }
  return journeys
}

// "N experiments in M journeys", for the line under the cards.
export function journeyTotals(journeys: Journey[]): { experiments: number; journeys: number } {
  return { experiments: journeys.reduce((sum, j) => sum + j.count, 0), journeys: journeys.length }
}

// The three "case files" of the Welcome page's opening (docs/audit/welcome-page-draft-wording.md, Revision 3; approved by the owner on 2026-12-08, "all defaults").
// Each button opens the experiment that is its own story, found by the experiment's exact title: the star that vanished, the two expansion-rate measurements, and the
// quasar J0529-4351 (in "Why Do Quasars Outshine Galaxies?"). The wording lives in the page; this only says where each button goes. The titles are checked against
// App.tsx's chapter list by a test, so a renamed experiment cannot leave a button pointing nowhere unnoticed.
export const CASE_FILES = [
  { id: 'star', title: 'A star that vanished: can a star become a black hole without exploding? (M31-2014-DS1)' },
  { id: 'expansion', title: 'Two measurements of the expansion rate' },
  { id: 'quasar', title: 'Why Do Quasars Outshine Galaxies?' },
] as const

export type CaseFileId = (typeof CASE_FILES)[number]['id']

export interface CaseFileStart {
  id: CaseFileId
  index: number // the experiment's index in the chapter list (what the button opens)
  title: string
  group: string
}

// Where each case file's button goes. A case whose experiment is not in the list is left out, so a button never opens a different experiment.
export function caseFileStartsFor(chapters: JourneyChapter[]): CaseFileStart[] {
  const starts: CaseFileStart[] = []
  for (const file of CASE_FILES) {
    const index = chapters.findIndex((chapter) => chapter.title === file.title)
    if (index >= 0) starts.push({ id: file.id, index, title: file.title, group: chapters[index].group })
  }
  return starts
}
