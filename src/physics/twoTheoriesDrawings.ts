// The numbers behind the four drawings of the Welcome page's "two-minute map" (docs/audit/welcome-page-draft-wording.md, Revision 4; wording approved by the owner on
// 2026-12-08, "all defaults"). The drawings are illustrations, not experiments: nothing is measured, and no relativistic effect is calculated. What is encoded here are
// two facts the guide already states, so the pictures cannot contradict it (CLAUDE.md §9):
//  * special relativity's second idea: light has the same speed for everyone, so a chaser who moves at half the speed of light still measures the beam at exactly c;
//  * the guide's own caveat about the rubber sheet: the dip is only a picture of curved space.

// The chaser of the guide's example ("if you chase a beam of light at half the speed of light").
export const CHASER_FRACTION_OF_C = 0.5

export interface ChaseArrows {
  lightAtRest: number // the beam from a lamp at rest, in units of c
  chaser: number // the chaser's own speed, in units of c
  lightAsChaserMeasures: number // the same beam, as measured by the chaser, in units of c
}

// Arrow lengths for the drawing "The chase", in units of c. The light arrow is the same for the chaser as for the lamp at rest: that is the whole point of the picture.
// The tempting wrong answer (1 minus the chaser's speed) is deliberately not computed here, so the drawing cannot show it.
export function chaseArrowsFor(chaserFraction: number = CHASER_FRACTION_OF_C): ChaseArrows {
  if (!Number.isFinite(chaserFraction) || chaserFraction < 0 || chaserFraction >= 1) {
    throw new RangeError('The chaser must move at less than the speed of light, and not backwards')
  }
  return { lightAtRest: 1, chaser: chaserFraction, lightAsChaserMeasures: 1 }
}

// The dip of the rubber sheet at a position x, as a fraction of its deepest point: 1 under the heavy ball (x = 0), falling smoothly towards 0 far away, the same on both
// sides. x is in half-widths of the sheet (the sheet runs from -1 to 1).
export const SHEET_DIP_WIDTH = 0.35

export function sheetDip(x: number): number {
  if (!Number.isFinite(x)) throw new RangeError('The position must be a number')
  return Math.exp(-((x / SHEET_DIP_WIDTH) ** 2))
}
